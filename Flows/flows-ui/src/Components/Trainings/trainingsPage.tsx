import { TableRowId, Title2, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, MOVE_DOWN_BUTTON_LABEL, MOVE_UP_BUTTON_LABEL, SAVE_BUTTON_LABEL_TOOLBAR, TOAST_POSITION, TOAST_TIMEOUT_VALUE, TRAINING_ADD_SUCCESS_MESSAGE, TRAINING_UPDATE_SUCCESS_MESSAGE, TRAININGS_DELETE_DEFAULT_ERROR_MESSAGE, TRAININGS_LOAD_DEFAULT_ERROR_MESSAGE, TRAININGS_PAGE_TITLE, TRAININGS_PAGE_TOASTER_ID, TRAININGS_UPDATE_BULK_DEFAULT_ERROR_MESSAGE } from "../../Library/constants";
import { DialogState } from "../../Library/Enums/DialogState";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { ITraining } from "../../Models/ITraining";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { EditTrainingPopup } from "../EditTrainingPopup/editTrainingPopup";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ToolBar } from "../ToolBar/toolBar";
import { TrainingsList } from "../TrainingsList/trainingsList";
import { containerClassName, titleClassName } from "./trainingsPage.styles";

export const TrainingsPage = (): JSX.Element => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const [modifiedTrainings, setModifiedTrainings] = useState<ITraining[]>([]);
    const [selectedTrainings, setSelectedTrainings] = useState<Set<TableRowId>>(new Set<TableRowId>());
    const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);
    const [dialogState, setDialogState] = useState<DialogState>(DialogState.Close);
    const [trainings, setTrainings] = useState<ITraining[]>([]);

    const toasterId: string = useId(TRAININGS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const { data: trainingsResult, queryKey, isLoading, error } = useFetchQuery(context.trainingsService.GetAll());

    useEffect((): void => {
        if (trainingsResult) {
            setTrainings(trainingsResult);
        };

        if (error) {
            displayErrorMessage(error.response?.data ?? TRAININGS_LOAD_DEFAULT_ERROR_MESSAGE);
        };
    }, [trainingsResult, error]);

    const deleteMutation: UseMutationResult<void, AxiosError<string, any>, string[], unknown> = useMutation({
        ...context.trainingsService.BulkDelete(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: queryKey
            });
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            displayErrorMessage(errorMessage ?? TRAININGS_DELETE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const trainingsBulkUpdateOrderMutation: UseMutationResult<string, AxiosError<string, any>, ITraining[], unknown> = useMutation({
        ...context.trainingsService.UpdateBulkTrainingOrder(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({ queryKey: queryKey });
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: ERROR_TITLE,
                messages: [errorMessage ?? TRAININGS_UPDATE_BULK_DEFAULT_ERROR_MESSAGE],
                dispatchToast: dispatchToast
            });
        }
    });

    const onSaveSuccess = (): void => {
        notifyMessage({
            intent: ToastIntentValues.Success,
            title: dialogState === DialogState.Edit ? TRAINING_UPDATE_SUCCESS_MESSAGE : TRAINING_ADD_SUCCESS_MESSAGE,
            messages: [],
            dispatchToast: dispatchToast
        });
    };

    const onSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
        setSelectedTrainings(selectedItemsIds);
        setShouldClearSelection(false);
    };

    const onOpenAddPopup = (): void => {
        setDialogState(DialogState.Add);
    };

    const onOpenEditPopup = (): void => {
        setDialogState(DialogState.Edit);
    };

    const onClose = (): void => {
        setDialogState(DialogState.Close);
        setShouldClearSelection(true);
    };

    const onDelete = async (): Promise<void> => {
        const trainingUids: string[] = Array.from(selectedTrainings).map((trainingUid: TableRowId): string => trainingUid.toString());
        deleteMutation.mutate(trainingUids);
        setShouldClearSelection(true);
    };

    const displayErrorMessage = (errorMessage: string) => {
        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [errorMessage],
            dispatchToast: dispatchToast
        });
    };

    const isButtonDisabled = (buttonName: string): boolean => {
        switch (buttonName) {
            case ADD_BUTTON_LABEL:
                return false;
            case EDIT_BUTTON_LABEL:
                return (selectedTrainings.size !== 1 || modifiedTrainings.length > 0);
            case DELETE_BUTTON_LABEL:
                return selectedTrainings.size === 0;
            case MOVE_UP_BUTTON_LABEL:
                return selectedTrainings.size !== 1 || getTrainingIndex(getSelectedItemId()) === 0;
            case MOVE_DOWN_BUTTON_LABEL:
                return selectedTrainings.size !== 1 || getTrainingIndex(getSelectedItemId()) === trainings.length - 1;
            case SAVE_BUTTON_LABEL_TOOLBAR:
                return !(modifiedTrainings.length > 0 && selectedTrainings.size === 1);
            default:
                return true;
        };
    };

    const getSelectedItemId = (): string => {
        return Array.from(selectedTrainings)[0].toString();
    };

    const getTrainingIndex = (trainingUid: string): number => {
        return trainings.findIndex((training: ITraining) => training.TrainingUid === trainingUid);
    };

    const getCurrentTraining = (): ITraining | undefined => {
        return dialogState === DialogState.Edit ? trainings.filter((training: ITraining): boolean => training.TrainingUid === getSelectedItemId())[0] : undefined;
    };

    const toolbarButtons: JSX.Element[] = [
        <IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} onClick={onOpenAddPopup} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} />,
        <IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} onClick={onOpenEditPopup} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} />,
        <ConfirmationDialog
            content={DELETE_CONFIRMATION_MESSAGE}
            confirmButtonLabel={DELETE_BUTTON_LABEL}
            cancelButtonLabel={CANCEL_BUTTON_LABEL}
            onConfirm={onDelete}
            trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
        />
    ];

    return (
        <div className={containerClassName}>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            <Title2 className={titleClassName}>{TRAININGS_PAGE_TITLE}</Title2>
            <ToolBar items={toolbarButtons} />
            {dialogState !== DialogState.Close &&
                <EditTrainingPopup
                    onClose={onClose}
                    currentTraining={getCurrentTraining()}
                    queryKey={queryKey}
                    onSaveSuccess={onSaveSuccess}
                />}
            <TrainingsList
                shouldClearSelection={shouldClearSelection}
                trainings={trainings}
                isLoading={isLoading}
                onSelectionChange={onSelectionChange} />
        </div>
    );
};