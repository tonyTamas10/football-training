import { Button, Card, CardHeader, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Dropdown, Label, Option, OptionOnSelectData, Text } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { TimePicker, TimeSelectionData, TimeSelectionEvents } from "@fluentui/react-timepicker-compat";
import { UseMutationResult, useMutation } from "@tanstack/react-query";
import { AxiosError } from "axios";
import React from "react";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ASSIGN_BUTTON_TEXT, CLOSE_BUTTON_TEXT, CURRENT_PROGRESS_TEXT, DIALOG_MODAL_TYPE, ERROR_TITLE, PLAYER_ALREADY_ASSIGNED_TO_TRAINING_ERROR_KEY, PLAYER_ALREADY_ASSIGNED_TO_TRAINING_ERROR_MESSAGE, PLAYER_INSIGHTS_BUTTON_TEXT, PLAYER_INSIGHTS_FLAT_PERFORMANCE_SUGGESTION, PLAYER_INSIGHTS_NO_DATA_SUGGESTION, PLAYER_INSIGHTS_REGRESSING_PERFORMANCE_SUGGESTION, PLAYER_INSIGHTS_TOP_PERFORMER_SUGGESTION, REQUIRED_FIELDS_TITLE, REQUIRED_SELECT_ERROR_KEY, REQUIRED_SELECT_MESSAGE, SEND_TO_TRAINING_TITLE, TRAINING_DATE_FIELD_LABEL, TRAINING_LABEL, TRAINING_TIME_FIELD_LABEL, TRAINING_TYPE_HEADER } from "../../Library/constants";
import { TrainingType } from "../../Library/Enums/TrainingType";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { ITraining } from "../../Models/ITraining";
import { ITrajectoryClusterResult } from "../../Models/ITrajectoryClusterResult";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { SkeletonCluster } from "../SkeletonCluster/skeletonCluster";
import { ISendToTrainingPopupProps } from "./sendToTrainingPopup.types";
import { PlayerInsightsCard } from "../PlayerInsightsCard/playerInsightsCard";

export const SendToTrainingPopup = React.forwardRef((props: ISendToTrainingPopupProps, ref: React.ForwardedRef<any>): JSX.Element => {
    const trainingTypeKeys: string[] = Object.keys(TrainingType).filter((key: string): boolean => isNaN(Number(key)));
    const defaultType: string = trainingTypeKeys[0];

    const services: IServices = useServicesContext();

    const [errors, setErrors] = React.useState<Map<string, string[]>>(new Map());
    const [selectedTrainingId, setSelectedTrainingId] = React.useState<string>("");
    const [filteredTrainings, setFilteredTrainings] = React.useState<ITraining[]>([]);
    const [selectedTrainingType, setSelectedTrainingType] = React.useState<string>(defaultType);
    const [selectedTrainingTime, setSelectedTrainingTime] = React.useState<Date>(new Date());
    const [shouldDisplayPlayerInsights, setShouldDisplayPlayerInsights] = React.useState<boolean>(false);

    const { data: trainings, isLoading } = useFetchQuery(services.trainingsService.GetAll());
    const { data: trainingClusterResult, isLoading: isTrainingClusterLoading } = useFetchQuery(services.playerTrainingResultsService.TrajectoryCluster(props.playersUids[0]));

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

    const sendToTrainingMutation: UseMutationResult<void, AxiosError<string>, { playerUids: string[]; trainingUid: string, startTime: Date }> = useMutation({
        ...services.playersService.AssignToTraining(),
        onSuccess: (): void => {
            props.onSendToTrainingSuccess();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;

            setErrors((prev: Map<string, string[]>): Map<string, string[]> => {
                prev.set(PLAYER_ALREADY_ASSIGNED_TO_TRAINING_ERROR_KEY, [PLAYER_ALREADY_ASSIGNED_TO_TRAINING_ERROR_MESSAGE]);
                return prev;
            });
        }
    });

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

        sendToTrainingMutation.mutate({ playerUids: props.playersUids, trainingUid: selectedTrainingId, startTime: selectedTrainingTime });
    };

    const getTrainingNameById = React.useCallback((id: string): string => {
        const training = trainings?.find((tempTraining: ITraining): boolean => tempTraining.TrainingUid === id);

        return training ? training.Name : "";
    }, [trainings]);

    const handleTrainingTimeChange = (_: TimeSelectionEvents, data: TimeSelectionData): void => {
        if (data.errorType)
            return;

        setSelectedTrainingTime(data.selectedTime!);
    };

    const onPlayerInsightsButtonClick = (): void => {
        setShouldDisplayPlayerInsights(!shouldDisplayPlayerInsights);
    };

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
                                {renderErrorMessageBar(errors, PLAYER_ALREADY_ASSIGNED_TO_TRAINING_ERROR_KEY, true, ERROR_TITLE)}
                            </div>
                            <div className={popupContentItemClassName}>
                                <Button onClick={onPlayerInsightsButtonClick} appearance="primary">{PLAYER_INSIGHTS_BUTTON_TEXT}</Button>
                                {shouldDisplayPlayerInsights && (
                                    <div>
                                        {isTrainingClusterLoading ? <SkeletonCluster /> : <PlayerInsightsCard trainingClusterResult={trainingClusterResult!} />}
                                    </div>
                                )}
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
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor="trainingDate">
                                    {TRAINING_DATE_FIELD_LABEL}
                                </Label>
                                <DatePicker
                                    id="trainingDate"
                                    value={new Date()}
                                />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor="trainingTime">
                                    {TRAINING_TIME_FIELD_LABEL}
                                </Label>
                                <TimePicker
                                    id="trainingTime"
                                    selectedTime={selectedTrainingTime}
                                    startHour={5}
                                    endHour={18}
                                    onTimeChange={handleTrainingTimeChange}
                                />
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