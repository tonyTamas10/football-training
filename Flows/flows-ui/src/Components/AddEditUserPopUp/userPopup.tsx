import { Button, Combobox, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, Option, OptionOnSelectData, SelectionEvents } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { v4 as uuidv4 } from 'uuid';
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ADD_ERROR_KEY, BUTTON_APPEARANCE_SECONDARY, CLOSE_BUTTON_TEXT, CONFIRMATION_DIALOG_CONTENT, DEFAULT_SAVE_BUTTON_TEXT, DISCARD_BUTTON_LABEL, ERROR_LENGTH_MESSAGE_USER, LENGTH_ERROR_KEY, POPUP_MODAL_TYPE, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELDS_ERROR_KEY, roleMap, roleOptions, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, UPDATE_ERROR_KEY, USER_ADD_DEFAULT_ERROR_MESSAGE, USER_POPUP_NAME_LABEL, USER_POPUP_NAME_LABEL_ID, USER_POPUP_ROLE_LABEL, USER_POPUP_USERNAME_LABEL, USER_POPUP_USERNAME_LABEL_ID, USER_UPDATE_DEFAULT_ERROR_MESSAGE, USERS_POPUP_TITLE_ADD_USER, USERS_POPUP_TITLE_EDIT_USER } from "../../Library/constants";
import { Role } from "../../Library/Enums/Role";
import { PRIMARY_BUTTON_APPEARANCE } from "../../Library/styleConstants";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorContainerClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { roleToString } from "../../Library/Utils/listColumnUtils";
import { IUser } from "../../Models/IUser";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IUserPopupProps } from "./userPopup.types";

export const UsersPopup = (props: IUserPopupProps): JSX.Element => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const currentUser: IUser = useOutletContext();
    const [user, setUser] = useState<IUser>(props.user ?? {
        UserUid: uuidv4(),
        Name: "",
        Username: "",
        Role: Role.ProjectMember
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [hasChanges, setHasChanges] = useState<boolean>(false);

    const addMutation: UseMutationResult<string, AxiosError<string, any>, IUser, unknown> = useMutation({
        ...context.usersService.AddUser(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.loadQueryKey
            });
            props.onSuccess();
        },
        onError: (error: AxiosError<string>): void => {
            setErrors((prevErrors: Map<string, string[]>): Map<string, string[]> => {
                return prevErrors.set(ADD_ERROR_KEY, [error.response?.data ?? USER_ADD_DEFAULT_ERROR_MESSAGE]);
            });
        }
    });

    const updateMutation: UseMutationResult<string, AxiosError<string, any>, IUser, unknown> = useMutation({
        ...context.usersService.UpdateUser(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.loadQueryKey
            });
            props.onSuccess();
        },
        onError: (error: AxiosError<string>): void => {
            setErrors((prevErrors: Map<string, string[]>): Map<string, string[]> => {
                return prevErrors.set(UPDATE_ERROR_KEY, [error.response?.data ?? USER_UPDATE_DEFAULT_ERROR_MESSAGE]);
            });
        }
    });

    const isInputValid = (): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredFieldErrors: string[] = [];
        const lenghtErrors: string[] = [];

        if (!user.Name) {
            requiredFieldErrors.push(USER_POPUP_NAME_LABEL);
        }

        if (!user.Username) {
            requiredFieldErrors.push(USER_POPUP_USERNAME_LABEL);
        }

        if (user.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(USER_POPUP_NAME_LABEL);
        }

        if (user.Username.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(USER_POPUP_USERNAME_LABEL);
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

    const handleSave = (): void => {
        if (!isInputValid()) {
            return;
        }

        if (props.user) {
            updateMutation.mutate(user);
            return;
        }

        addMutation.mutate(user);
    };

    const handleUsernameOrNameChange = (event: React.ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => { 
        if(!event || !event.currentTarget)
            return;

        const target: (EventTarget & (HTMLInputElement | HTMLTextAreaElement)) | (EventTarget & HTMLElement) = event.currentTarget;
        
        setUser((prevUser: IUser): IUser => ({
            ...prevUser,
            [target.id]: data.value
        }));

        if (!hasChanges) {
            setHasChanges(true);
        }
    }

    const handleRoleChange = (_: SelectionEvents, data: OptionOnSelectData): void => {
        const selectedRole: Role = roleMap[data.optionText as string];
        setUser({ ...user, Role: selectedRole });

        if (!hasChanges) {
            setHasChanges(true);
        }
    };

    const isEditingCurrentUser = (): boolean => {
        return user.UserUid === currentUser.UserUid;
    };

    return (
        <Dialog modalType={POPUP_MODAL_TYPE} open={true}>
            <DialogSurface>
                <form>
                    <DialogBody>
                        <DialogTitle>{props.user ? USERS_POPUP_TITLE_EDIT_USER : USERS_POPUP_TITLE_ADD_USER}</DialogTitle>
                        <DialogContent>
                            <div className={popupContentContainerClassName}>
                                <div className={errorContainerClassName}>
                                    {renderErrorMessageBar(errors, REQUIRED_FIELDS_ERROR_KEY, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                    {renderErrorMessageBar(errors, LENGTH_ERROR_KEY, false, ERROR_LENGTH_MESSAGE_USER, true)}
                                    {renderErrorMessageBar(errors, props.user ? UPDATE_ERROR_KEY : ADD_ERROR_KEY)}
                                </div>
                                <div className={popupContentItemClassName}>
                                    <Label required htmlFor={USER_POPUP_NAME_LABEL_ID} >
                                        {USER_POPUP_NAME_LABEL}
                                    </Label>
                                    <Field
                                        validationMessage={user.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                    >
                                        <Input
                                            id={USER_POPUP_NAME_LABEL_ID}
                                            value={user.Name}
                                            onChange={handleUsernameOrNameChange}
                                        />
                                    </Field>
                                </div>
                                <div className={popupContentItemClassName}>
                                    <Label required htmlFor={USER_POPUP_USERNAME_LABEL_ID} >
                                        {USER_POPUP_USERNAME_LABEL}
                                    </Label>
                                    <Field
                                        validationMessage={user.Username.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                    >
                                        <Input
                                            id={USER_POPUP_USERNAME_LABEL_ID}
                                            value={user.Username}
                                            onChange={handleUsernameOrNameChange}
                                            disabled={isEditingCurrentUser()}
                                        />
                                    </Field>
                                </div>
                                <div className={popupContentItemClassName}>
                                    <Label>{USER_POPUP_ROLE_LABEL}</Label>
                                    <Combobox
                                        disabled={props.user !== undefined}
                                        onOptionSelect={handleRoleChange}
                                        value={roleToString(user.Role)}
                                    >
                                        {roleOptions.map((option: string): JSX.Element => (
                                            <Option key={option}>{option}</Option>
                                        ))}
                                    </Combobox>
                                </div>
                            </div>
                        </DialogContent>
                        <DialogActions>
                            {!hasChanges &&
                                <DialogTrigger disableButtonEnhancement>
                                    <Button appearance={BUTTON_APPEARANCE_SECONDARY} onClick={props.onClose}>{CLOSE_BUTTON_TEXT}</Button>
                                </DialogTrigger>
                            }
                            {hasChanges &&
                                <DialogTrigger disableButtonEnhancement>
                                    <ConfirmationDialog
                                        onConfirm={props.onClose}
                                        content={CONFIRMATION_DIALOG_CONTENT}
                                        cancelButtonLabel={CLOSE_BUTTON_TEXT}
                                        confirmButtonLabel={DISCARD_BUTTON_LABEL}
                                        trigger={<Button appearance={BUTTON_APPEARANCE_SECONDARY}>{CLOSE_BUTTON_TEXT}</Button>}
                                    />
                                </DialogTrigger>
                            }
                            <Button appearance={PRIMARY_BUTTON_APPEARANCE} onClick={handleSave}>{DEFAULT_SAVE_BUTTON_TEXT}</Button>
                        </DialogActions>
                    </DialogBody>
                </form>
            </DialogSurface>
        </Dialog>
    );
};