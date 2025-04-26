
import { Button, Combobox, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, MessageBar, Option, OptionOnSelectData, Textarea, TextareaOnChangeData } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import React, { ChangeEvent, useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { popupContentContainerClassName } from "../../Library/classNameConstants";
import { ADD_TRAINING_TITLE, BUTTON_APPEARANCE_PRIMARY, CLOSE_BUTTON_TEXT, CONFIRMATION_CONTENT, DESCRIPTION_INPUT_ID, DESCRIPTION_LABEL, DIALOG_MODAL_TYPE, DISCARD_BUTTON_LABEL, EDIT_TRAINING_TITLE, ERROR_DURATION_MESSAGE, ERROR_LENGTH_MESSAGE_TRAINING_NAME, ERROR_MESSAGE_BAR_INTENT, LENGTH_ERROR_KEY, NAME_INPUT_ID, NAME_LABEL, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELDS_ERROR_KEY, SAVE_BUTTON_LABEL, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TRAININGS_ADD_DEFAULT_ERROR_MESSAGE, TRAININGS_UPDATE_DEFAULT_ERROR_MESSAGE } from "../../Library/constants";
import { Position } from "../../Library/Enums/Position";
import { TrainingType } from "../../Library/Enums/TrainingType";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorBoxClassName, errorContainerClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { ITraining } from "../../Models/ITraining";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { ITrainingPopupProps } from "./editTrainingPopup.types";
import { TrainingDurationSlider } from "../../Library/Utils/trainingDurationSlider";

export const EditTrainingPopup = (props: ITrainingPopupProps) => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();
    const [training, setTraining] = useState<ITraining>(props.currentTraining ??
    {
        TrainingUid: "",
        Name: "",
        Description: "",
        Duration: 0,
        TrainingType: TrainingType.Endurance,
        Position: Position.Goalkeeper
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [isTrainingModified, setIsTrainingModified] = useState<boolean>(false);
    const [mutationsErrorMessage, setMutationsErrorMessage] = useState<string | undefined>(undefined);
    const [duration, setDuration] = useState({ hours: 0, minutes: 0, seconds: 0 });
    const refTrainingDuration: React.MutableRefObject<any> = React.useRef<any>();

    const parseDuration = (totalSeconds: number) => {
        const hours = Math.floor(totalSeconds / 3600);
        const minutes = Math.floor((totalSeconds % 3600) / 60);
        const seconds = totalSeconds % 60;
        return { hours, minutes, seconds };
    };

    React.useEffect(() => {
        if (!props.currentTraining)
            return;

        setDuration(parseDuration(props.currentTraining.Duration));
    }, []);

    useEffect((): void => {
        setIsTrainingModified(isPopupDirty());
    }, [training]);

    const TrainingAddMutation: UseMutationResult<string, AxiosError<string, any>, ITraining, unknown> = useMutation({
        ...context.trainingsService.AddTraining(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? TRAININGS_ADD_DEFAULT_ERROR_MESSAGE);
        }
    });

    const TrainingUpdateMutation: UseMutationResult<string, AxiosError<string, any>, ITraining, unknown> = useMutation({
        ...context.trainingsService.UpdateTraining(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? TRAININGS_UPDATE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const isPopupDirty = (): boolean => {
        return props.currentTraining
            ? props.currentTraining.Name !== training.Name || props.currentTraining.Description !== training.Description || hasListChanged()
            : training.Name !== "" || training.Description !== "";
    };

    const hasListChanged = (): boolean => {
        if (!props.currentTraining || !training)
            return false;

        return false;
    };

    const onSaveButtonClick = (): void => {
        setMutationsErrorMessage(undefined);
        training.Duration = refTrainingDuration.current.getDuration();

        if (validateTraining(training)) {
            if (props.currentTraining) {
                TrainingUpdateMutation.mutate(training);
            } else {
                training.TrainingUid = uuidv4();
                TrainingAddMutation.mutate(training);
            }
        }
    };

    const onNameChange = (_: ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => {
        setTraining({ ...training, Name: data.value ?? "" });
    };

    const onDescriptionChange = (_: ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData): void => {
        setTraining({ ...training, Description: data.value });
    };

    const onTrainingTypeChange = (_: any, data: OptionOnSelectData): void => {
        if (!data.optionValue) {
            return;
        }

        setTraining(prev => ({
            ...prev,
            TrainingType: TrainingType[data.optionValue as keyof typeof TrainingType]
        }));
    };

    const onPositionChange = (_: any, data: OptionOnSelectData): void => {
        if (!data.optionValue) {
            return;
        }

        setTraining(prev => ({
            ...prev,
            Position: Position[data.optionValue as keyof typeof Position]
        }));
    };

    const validateTraining = (training: ITraining): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredFieldErrors: string[] = [];
        const lenghtErrors: string[] = [];

        if (training.Name === "") {
            requiredFieldErrors.push(NAME_LABEL);
        }

        if (training.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_TRAINING_NAME);
        }

        if (training.Duration <= 0) {
            requiredFieldErrors.push(ERROR_DURATION_MESSAGE);
        }

        if (requiredFieldErrors.length) {
            newErrors.set(REQUIRED_FIELDS_ERROR_KEY, requiredFieldErrors);
        }

        if (lenghtErrors.length) {
            newErrors.set(LENGTH_ERROR_KEY, lenghtErrors);
        }

        setErrors(newErrors);
        return newErrors.size === 0;
    };

    return (
        <Dialog modalType={DIALOG_MODAL_TYPE}
            open={true}
        >
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{props.currentTraining ? EDIT_TRAINING_TITLE : ADD_TRAINING_TITLE}</DialogTitle>
                    <DialogContent>
                        <div className={popupContentContainerClassName}>
                            {mutationsErrorMessage &&
                                (<MessageBar className={errorBoxClassName} intent={ERROR_MESSAGE_BAR_INTENT}>
                                    {mutationsErrorMessage}
                                </MessageBar>)
                            }
                            <div className={errorContainerClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_FIELDS_ERROR_KEY, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                {renderErrorMessageBar(errors, LENGTH_ERROR_KEY)}
                                <div className={errorContainerClassName}>
                                    <Label required htmlFor={NAME_INPUT_ID} >
                                        {NAME_LABEL}
                                    </Label>
                                    <Field
                                        validationMessage={training.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                    >
                                        <Input
                                            id={NAME_INPUT_ID}
                                            value={training.Name}
                                            onChange={onNameChange}
                                        />
                                    </Field>
                                </div>
                                <div className={errorContainerClassName}>
                                    <Label htmlFor={DESCRIPTION_INPUT_ID} >
                                        {DESCRIPTION_LABEL}
                                    </Label>
                                    <Textarea id={DESCRIPTION_INPUT_ID} onChange={onDescriptionChange} value={training.Description} />
                                </div>
                                <div className={errorContainerClassName}>
                                    <Label htmlFor="trainingTypeCombo">Training Type</Label>
                                    <Combobox
                                        id="trainingTypeCombo"
                                        value={TrainingType[training.TrainingType]}
                                        selectedOptions={[TrainingType[training.TrainingType] ?? TrainingType.Endurance]}
                                        onOptionSelect={onTrainingTypeChange}
                                    >
                                        {Object.keys(TrainingType).filter(key => isNaN(Number(key))).map(option => (
                                            <Option key={option}>
                                                {option}
                                            </Option>
                                        ))}
                                    </Combobox>
                                </div>
                                <div className={errorContainerClassName}>
                                    <Label htmlFor="positionCombo">Position</Label>
                                    <Combobox
                                        id="positionCombo"
                                        value={Position[training.Position]}
                                        selectedOptions={[Position[training.Position] ?? Position.Goalkeeper]}
                                        onOptionSelect={onPositionChange}
                                    >
                                        {Object.keys(Position).filter(key => isNaN(Number(key))).map(option => (
                                            <Option key={option}>
                                                {option}
                                            </Option>
                                        ))}
                                    </Combobox>
                                </div>
                                <TrainingDurationSlider shouldDisplaySeconds={false} ref={refTrainingDuration} hours={duration.hours} minutes={duration.minutes}/>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        {isTrainingModified &&
                            <DialogTrigger>
                                <ConfirmationDialog
                                    onConfirm={props.onClose}
                                    content={CONFIRMATION_CONTENT}
                                    cancelButtonLabel={CLOSE_BUTTON_TEXT}
                                    confirmButtonLabel={DISCARD_BUTTON_LABEL}
                                    trigger={<Button>{CLOSE_BUTTON_TEXT}</Button>}
                                />
                            </DialogTrigger>}
                        {!isTrainingModified &&
                            <DialogTrigger>
                                <Button onClick={props.onClose}>{CLOSE_BUTTON_TEXT}</Button>
                            </DialogTrigger>}
                        <DialogTrigger>
                            <Button appearance={BUTTON_APPEARANCE_PRIMARY} onClick={onSaveButtonClick}>{SAVE_BUTTON_LABEL}</Button>
                        </DialogTrigger>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog >
    );
};