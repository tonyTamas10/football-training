import { TableRowId, Title2, Toast, ToastBody, Toaster, ToastTitle, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, TOAST_INTENT_ERROR, TOAST_POSITION, TOAST_TIMEOUT_VALUE, USER_ADD_SUCCESS_MESSAGE, USER_DELETE_DEFAULT_ERROR_MESSAGE, USER_UPDATE_SUCCESS_MESSAGE, USERS_LOAD_DEFAULT_ERROR_MESSAGE, USERS_PAGE_TITLE, USERS_PAGE_TOASTER_ID } from "../../Library/constants";
import { DialogMode } from "../../Library/Enums/DialogMode";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IUser } from "../../Models/IUser";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { UsersPopup } from "../AddEditUserPopUp/userPopup";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ToolBar } from "../ToolBar/toolBar";
import { UsersList } from "../UsersList/usersList";
import { pageContainerClassName } from "./usersPage.styles";

export const UsersPage = (): JSX.Element => {
    const [selectedUsers, setSelectedUsers] = useState<IUser[]>([]);
    const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);
    const [dialogMode, setDialogMode] = useState<DialogMode>(DialogMode.Closed);

    const currentUser: IUser = useOutletContext();
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const toasterId: string = useId(USERS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const { data: usersResult, queryKey, isLoading, error } = useFetchQuery(context.usersService.GetAll());

    useEffect((): void => {
        if (error)
            notifyError(error.response?.data ?? USERS_LOAD_DEFAULT_ERROR_MESSAGE);
    }, [error]);

    const userDeleteMutation: UseMutationResult<string, AxiosError<string, any>, string[], unknown> = useMutation({
        ...context.usersService.DeleteBulkUsers(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: queryKey
            });
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            notifyError(errorMessage ?? USER_DELETE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const notifyError = (errorMessage: string): void => {
        dispatchToast(
            <Toast>
                <ToastTitle>
                    {ERROR_TITLE}
                </ToastTitle>
                <ToastBody>
                    {errorMessage}
                </ToastBody>
            </Toast>,
            { intent: TOAST_INTENT_ERROR }
        );
    };

    const onOpenAddPopup = (): void => {
        setDialogMode(DialogMode.Add);
    };

    const onOpenEditPopup = (): void => {
        setDialogMode(DialogMode.Edit);
    };

    const onClosePopup = (): void => {
        setDialogMode(DialogMode.Closed);
        setShouldClearSelection(true);
    };

    const handleSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
        const selectedUsersFromList: IUser[] = (usersResult ?? []).filter((user: IUser): boolean => selectedItemsIds.has(user.UserUid));
        setSelectedUsers(selectedUsersFromList);
        setShouldClearSelection(false);
    };

    const onDelete = async (): Promise<void> => {
        userDeleteMutation.mutate(selectedUsers.map((user: IUser): string => user.UserUid));
        setShouldClearSelection(true);
    };

    const isButtonDisabled = (buttonName: string): boolean => {
        switch (buttonName) {
            case EDIT_BUTTON_LABEL:
                return selectedUsers.length !== 1;
            case DELETE_BUTTON_LABEL:
                return selectedUsers.length === 0 || (selectedUsers.find(user => user.UserUid === currentUser.UserUid) !== undefined);
            default:
                return false;
        }
    };

    const onSuccess = (): void => {
        onClosePopup();
        notifyMessage({
            intent: ToastIntentValues.Success,
            title: dialogMode === DialogMode.Add ? USER_ADD_SUCCESS_MESSAGE : USER_UPDATE_SUCCESS_MESSAGE,
            messages: [],
            dispatchToast: dispatchToast
        });
    };

    const toolBarButtons: JSX.Element[] = [
        <IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} onClick={onOpenAddPopup}></IconLabelButton>,
        <IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} onClick={onOpenEditPopup}></IconLabelButton>,
        <ConfirmationDialog
            content={DELETE_CONFIRMATION_MESSAGE}
            confirmButtonLabel={DELETE_BUTTON_LABEL}
            cancelButtonLabel={CANCEL_BUTTON_LABEL}
            onConfirm={onDelete}
            trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
        />];

    return (
        <div className={pageContainerClassName}>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            <Title2>{USERS_PAGE_TITLE}</Title2>
            <ToolBar items={toolBarButtons} />
            <UsersList users={usersResult ?? []} onSelectionChange={handleSelectionChange} shouldClearSelection={shouldClearSelection} isLoading={isLoading} />
            {dialogMode !== DialogMode.Closed &&
                <UsersPopup
                    onClose={onClosePopup}
                    user={dialogMode === DialogMode.Add ? undefined : selectedUsers[0]}
                    onSuccess={onSuccess}
                    loadQueryKey={queryKey}
                />
            }
        </div>
    );
};