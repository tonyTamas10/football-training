import { TableRowId, Title2, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, MOVE_DOWN_BUTTON_ICON, MOVE_DOWN_BUTTON_LABEL, MOVE_UP_BUTTON_ICON, MOVE_UP_BUTTON_LABEL, SAVE_BUTTON_LABEL_TOOLBAR, SAVE_PROJECT_BUTTON_ICON, STAGE_ADD_SUCCESS_MESSAGE, STAGE_UPDATE_SUCCESS_MESSAGE, STAGES_DELETE_DEFAULT_ERROR_MESSAGE, STAGES_LOAD_DEFAULT_ERROR_MESSAGE, STAGES_PAGE_TITLE, STAGES_PAGE_TOASTER_ID, STAGES_UPDATE_BULK_DEFAULT_ERROR_MESSAGE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { DialogState } from "../../Library/Enums/DialogState";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IStage } from "../../Models/IStage";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { EditStagePopup } from "../StagePopup/editStagePopup";
import { StagesList } from "../StagesList/stagesList";
import { ToolBar } from "../ToolBar/toolBar";
import { containerClassName, titleClassName } from "./stagesPage.styles";

export const StagesPage = (): JSX.Element => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const [modifiedStages, setModifiedStages] = useState<IStage[]>([]);
    const [selectedStages, setSelectedStages] = useState<Set<TableRowId>>(new Set<TableRowId>());
    const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);
    const [dialogState, setDialogState] = useState<DialogState>(DialogState.Close);
    const [stages, setStages] = useState<IStage[]>([]);

    const toasterId: string = useId(STAGES_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const { data: stagesResult, queryKey, isLoading, error } = useFetchQuery(context.stagesService.GetAll());

    useEffect((): void => {
        if (stagesResult) {
            setStages(stagesResult);
        };

        if (error) {
            displayErrorMessage(error.response?.data ?? STAGES_LOAD_DEFAULT_ERROR_MESSAGE);
        };
    }, [stagesResult, error]);

    const deleteMutation: UseMutationResult<void, AxiosError<string, any>, string[], unknown> = useMutation({
        ...context.stagesService.BulkDelete(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: queryKey
            });
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            displayErrorMessage(errorMessage ?? STAGES_DELETE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const stagesBulkUpdateOrderMutation: UseMutationResult<string, AxiosError<string, any>, IStage[], unknown> = useMutation({
        ...context.stagesService.UpdateBulkStageOrder(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({ queryKey: queryKey });
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: ERROR_TITLE,
                messages: [errorMessage ?? STAGES_UPDATE_BULK_DEFAULT_ERROR_MESSAGE],
                dispatchToast: dispatchToast
            });
        }
    });

    const onSaveSuccess = (): void => {
        notifyMessage({
            intent: ToastIntentValues.Success,
            title: dialogState === DialogState.Edit ? STAGE_UPDATE_SUCCESS_MESSAGE : STAGE_ADD_SUCCESS_MESSAGE,
            messages: [],
            dispatchToast: dispatchToast
        });
    };

    const onSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
        setSelectedStages(selectedItemsIds);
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

    const onSave = async (): Promise<void> => {
        const stagesArray: IStage[] = Array.from(modifiedStages);
        stagesBulkUpdateOrderMutation.mutate(stagesArray);
        setModifiedStages([]);
        setShouldClearSelection(true);
    };

    const onDelete = async (): Promise<void> => {
        const stageUids: string[] = Array.from(selectedStages).map((stageUid: TableRowId): string => stageUid.toString());
        deleteMutation.mutate(stageUids);
        setShouldClearSelection(true);
    };

    const onChangeSelectedStageOrderClick = (direction: number): void => {
        const currentIndex: number = getStageIndex(getSelectedItemId());
        const swapIndex: number = currentIndex + direction;

        if (swapIndex < 0 || swapIndex >= stages.length) {
            return;
        }

        const updatedStages: IStage[] = [...stages];
        updatedStages[currentIndex].Order += direction;
        updatedStages[swapIndex].Order -= direction;

        [updatedStages[currentIndex], updatedStages[swapIndex]] = [updatedStages[swapIndex], updatedStages[currentIndex]];
        updateModifiedStages([updatedStages[currentIndex], updatedStages[swapIndex]]);

        setStages(updatedStages);
    };

    const updateModifiedStages = (stages: IStage[]): void => {
        setModifiedStages(prev => {
            const newModifiedStages: IStage[] = [...prev];

            stages.forEach((stageToUpdate: IStage): void => {
                const index: number = newModifiedStages.findIndex((s: IStage): boolean => s.StageUid === stageToUpdate.StageUid);
                if (index === -1) {
                    newModifiedStages.push(stageToUpdate);
                }
            });

            return newModifiedStages;
        });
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
                return (selectedStages.size !== 1 || modifiedStages.length > 0);
            case DELETE_BUTTON_LABEL:
                return selectedStages.size === 0;
            case MOVE_UP_BUTTON_LABEL:
                return selectedStages.size !== 1 || getStageIndex(getSelectedItemId()) === 0;
            case MOVE_DOWN_BUTTON_LABEL:
                return selectedStages.size !== 1 || getStageIndex(getSelectedItemId()) === stages.length - 1;
            case SAVE_BUTTON_LABEL_TOOLBAR:
                return !(modifiedStages.length > 0 && selectedStages.size === 1);
            default:
                return true;
        };
    };

    const getSelectedItemId = (): string => {
        return Array.from(selectedStages)[0].toString();
    };

    const getStageIndex = (stageUid: string): number => {
        return stages.findIndex((stage: IStage) => stage.StageUid === stageUid);
    };

    const getCurrentStage = (): IStage | undefined => {
        return dialogState === DialogState.Edit ? stages.filter((stage: IStage): boolean => stage.StageUid === getSelectedItemId())[0] : undefined;
    };

    const toolbarButtons: JSX.Element[] = [
        <IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} onClick={onOpenAddPopup} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} />,
        <IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} onClick={onOpenEditPopup} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} />,
        <IconLabelButton label={""} iconName={MOVE_UP_BUTTON_ICON} onClick={(): void => onChangeSelectedStageOrderClick(-1)} isDisabled={isButtonDisabled(MOVE_UP_BUTTON_LABEL)} />,
        <IconLabelButton label={""} iconName={MOVE_DOWN_BUTTON_ICON} onClick={(): void => onChangeSelectedStageOrderClick(1)} isDisabled={isButtonDisabled(MOVE_DOWN_BUTTON_LABEL)} />,
        <IconLabelButton label={SAVE_BUTTON_LABEL_TOOLBAR} iconName={SAVE_PROJECT_BUTTON_ICON} onClick={onSave} isDisabled={isButtonDisabled(SAVE_BUTTON_LABEL_TOOLBAR)} />,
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
            <Title2 className={titleClassName}>{STAGES_PAGE_TITLE}</Title2>
            <ToolBar items={toolbarButtons} />
            {dialogState !== DialogState.Close &&
                <EditStagePopup
                    onClose={onClose}
                    currentStage={getCurrentStage()}
                    queryKey={queryKey}
                    onSaveSuccess={onSaveSuccess}
                />}
            <StagesList shouldClearSelection={shouldClearSelection}
                stages={stages}
                isLoading={isLoading}
                onSelectionChange={onSelectionChange} />
        </div>
    );
};