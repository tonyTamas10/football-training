import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Dropdown, Label, Option, OptionOnSelectData } from "@fluentui/react-components";
import React from "react";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { DIALOG_MODAL_TYPE, TRAINING_TYPE_HEADER } from "../../Library/constants";
import { TrainingType } from "../../Library/Enums/TrainingType";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { ITraining } from "../../Models/ITraining";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";

export interface ISendToTrainingPopupProps {
    playersUids: string[];
    loadQueryKey: unknown;
    onClose: () => void;
    onSuccess: () => void;
    onSendToTraining: {
        mutate: (data: { playerUids: string[]; trainingUid: string }) => void;
    };
}

export const SendToTrainingPopup = React.forwardRef((props: ISendToTrainingPopupProps, ref: React.ForwardedRef<any>): JSX.Element => {
    const trainingTypeKeys: string[] = Object.keys(TrainingType).filter((key: string): boolean => isNaN(Number(key)));
    const defaultType: string = trainingTypeKeys[0];

    const services: IServices = useServicesContext();

    const [errors, setErrors] = React.useState<Map<string, string[]>>(new Map());
    const [selectedTrainingId, setSelectedTrainingId] = React.useState<string>("");
    const [filteredTrainings, setFilteredTrainings] = React.useState<ITraining[]>([]);
    const [selectedTrainingType, setSelectedTrainingType] = React.useState<string>(defaultType);

    const { data: trainings, isLoading } = useFetchQuery(services.trainingsService.GetAll());

    React.useEffect((): void => {
        setSelectedTrainingId(filteredTrainings.length > 0 ? filteredTrainings[0].TrainingUid : "");
    }, [filteredTrainings]);

    React.useEffect((): void => {
        if (isLoading)
            return;

        setFilteredTrainings(trainings?.filter((training: ITraining): boolean => TrainingType[training.TrainingType] === selectedTrainingType) || []);
    }, [isLoading, selectedTrainingType, trainings]);

    React.useEffect((): void => {
        if (!selectedTrainingId)
            return;

        if (errors.has(REQUIRED_SELECT_ERROR_KEY)) {
            const updated = new Map(errors);
            updated.delete(REQUIRED_SELECT_ERROR_KEY);
            setErrors(updated);
        }
    }, [selectedTrainingId]);

    const validate = (): boolean => {
        if (!selectedTrainingId) {
            const newErrors: Map<string, string[]> = new Map();
            newErrors.set(REQUIRED_SELECT_ERROR_KEY, [REQUIRED_SELECT_MESSAGE]);
            setErrors(newErrors);
            return false;
        }

        return true;
    };

    const onSubmit = (): void => {
        if (!validate())
            return;

        props.onSendToTraining.mutate({ playerUids: props.playersUids, trainingUid: selectedTrainingId });
    };

    const getTrainingNameById = React.useCallback((id: string): string => {
        const training = trainings?.find((tempTraining: ITraining): boolean => tempTraining.TrainingUid === id);

        return training ? training.Name : "";
    }, [trainings]);

    return (
        <Dialog
            modalType={DIALOG_MODAL_TYPE}
            open={true}
        >
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{SEND_TO_TRAINING_TITLE}</DialogTitle>
                    <DialogContent>
                        <div className={popupContentContainerClassName}>
                            <div className={popupContentItemClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_SELECT_ERROR_KEY, true, REQUIRED_FIELDS_TITLE)}
                                {renderErrorMessageBar(errors, UPDATE_ERROR_KEY)}
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor="trainingTypeCombo">
                                    {TRAINING_TYPE_HEADER}
                                </Label>
                                <Dropdown
                                    id="trainingTypeCombo"
                                    value={selectedTrainingType}
                                    selectedOptions={[selectedTrainingType]}
                                    onOptionSelect={(_: any, data: OptionOnSelectData): void => setSelectedTrainingType(data.optionValue as string)}
                                >
                                    {trainingTypeKeys.map((typeKey: string): JSX.Element => (
                                        <Option key={typeKey}>{typeKey}</Option>
                                    ))}
                                </Dropdown>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor="trainingCombo">
                                    {TRAINING_LABEL}
                                </Label>
                                <Dropdown
                                    id="trainingCombo"
                                    onOptionSelect={(_: any, data: OptionOnSelectData): void => setSelectedTrainingId(data.optionValue as string)}
                                    value={getTrainingNameById(selectedTrainingId)}
                                    selectedOptions={[selectedTrainingId]}
                                >
                                    {filteredTrainings.map((training: ITraining): JSX.Element => (
                                        <Option key={training.TrainingUid} value={training.TrainingUid}>{training.Name}</Option>
                                    ))}
                                </Dropdown>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <DialogTrigger>
                            <Button
                                appearance="secondary"
                                onClick={props.onClose}
                            >
                                {CLOSE_BUTTON_TEXT}
                            </Button>
                        </DialogTrigger>
                        <Button appearance="primary" onClick={onSubmit}>
                            {ASSIGN_BUTTON_TEXT}
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
});

const SEND_TO_TRAINING_TITLE: string = "Choose a training";
const TRAINING_LABEL: string = "Training";
const ASSIGN_BUTTON_TEXT: string = "Assign";
const REQUIRED_FIELDS_TITLE: string = "Validation Errors";
const REQUIRED_SELECT_ERROR_KEY: string = "requiredSelect";
const REQUIRED_SELECT_MESSAGE: string = "Please select a training.";
const DEFAULT_ASSIGN_ERROR: string = "Failed to assign player to training.";
const UPDATE_ERROR_KEY: string = "updateError";
const CLOSE_BUTTON_TEXT: string = "Close";
