import { Avatar, Button, Combobox, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, MessageBar, MessageBarBody, Option, OptionOnSelectData, TagPickerOnOptionSelectData, Tooltip } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { optionsDropdownListClassName, popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ADD_PLAYER_POPUP_TITLE, ADD_PLAYER_POPUP_USERS_DEFAULT_ERROR_MESSAGE, CLOSE_BUTTON_TEXT, CONFIRMATION_DIALOG_CONTENT, DATES_ERROR_KEY, DEFAULT_SAVE_BUTTON_TEXT, DESCRIPTION_HEADER, DESCRIPTION_INPUT_ID, DIALOG_MODAL_TYPE_ALERT, DISCARD_BUTTON_LABEL, END_DATE_INPUT_ID, END_DATE_TABLE_HEADER, ERROR_LENGTH_MESSAGE_PLAYER_NAME, ERROR_MESSAGE_BAR_INTENT, LENGTH_ERROR_KEY, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_INPUT_ID, OWNER_TABLE_HEADER, PLAYER_AGE_KEY, PLAYER_NAME_KEY, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELD_NAME_MESSAGE, REQUIRED_FIELDS_ERROR_KEY, SELECT_OWNER_PLACEHOLDER, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_INPUT_ID, START_DATE_TABLE_HEADER, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP, UPDATE_ERROR_KEY } from "../../Library/constants";
import { BaseFoot } from "../../Library/Enums/BaseFoot";
import { Position } from "../../Library/Enums/Position";
import { Role } from "../../Library/Enums/Role";
import { AVATAR_COLOR_PROP_COLORFUL, PRIMARY_BUTTON_APPEARANCE, SECONDARY_BUTTON_APPEARANCE } from "../../Library/styleConstants";
import { getDate } from "../../Library/Utils/dateUtils";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorBoxClassName, errorContainerClassName, errorTextClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { IOwnersAndMembers } from "../../Models/IOwnersAndMembers";
import { IPlayer } from "../../Models/IPlayer";
import { IUser } from "../../Models/IUser";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { AddProjectInputValue, IAddProjectPopupProps } from "./addProjectPopup.types";

export const AddProjectPopup = (props: IAddProjectPopupProps): JSX.Element => {
    const context: IServices = useServicesContext();
    const queryClient: QueryClient = useQueryClient();

    const [projectToAdd, setProjectToAdd] = useState<IPlayer>({
        PlayerUid: uuidv4(),
        Name: "",
        Age: 21,
        Nationality: "British",
        Position: Position.Midfielder,
        BaseFoot: BaseFoot.RightFoot,
        Height: 180,
        Weight: 75,
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [isDirty, setIsDirty] = useState<boolean>(false);

    const { data: membersAndOwners, isLoading: areMembersAndOwnersLoading, error: membersAndOwnersError } = useFetchQuery<IOwnersAndMembers>(context.usersService.GetOwnersAndMembers());

    const playerAddMutation: UseMutationResult<string, AxiosError<string, any>, IPlayer> = useMutation({
        ...context.playersService.AddProject(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.loadQueryKey
            });

            props.onSuccess();
        },
        onError: (membersAndOwnersError: AxiosError<string>): void => {
            setErrors((prevErrors: Map<string, string[]>): Map<string, string[]> => {
                return prevErrors.set(UPDATE_ERROR_KEY, [membersAndOwnersError.response?.data ?? ADD_PLAYER_POPUP_USERS_DEFAULT_ERROR_MESSAGE])
            });
        }
    });

    useEffect((): void => {
        setIsDirty(isPopupDirty());
    }, [projectToAdd]);

    const isPopupDirty = (): boolean => {
        return projectToAdd.Name !== "";
    };

    const handleOnChange = (fieldName: keyof IPlayer, value: AddProjectInputValue): void => {
        switch (fieldName) {
            case PLAYER_AGE_KEY:
                let owner: IUser = {
                    UserUid: "",
                    Username: "",
                    Name: "",
                    Role: Role.Administrator
                };

                if ((value as OptionOnSelectData).optionValue) {
                    owner = membersAndOwners?.Owners.find((user: IUser): boolean => user.UserUid === (value as OptionOnSelectData).optionValue)!;
                }

                value = owner;
                break;
            case PLAYER_NAME_KEY:
                value = (value as TagPickerOnOptionSelectData).selectedOptions
                    .map((memberId: string): IUser => (membersAndOwners?.Members ?? [])
                        .find((user: IUser): boolean => user.UserUid === memberId)!);
                break;
        }

        setProjectToAdd({
            ...projectToAdd,
            [fieldName]: value
        });
    };

    const validateInputs = (): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredFieldErrors: string[] = [];
        const dateErrors: string[] = [];
        const lenghtErrors: string[] = [];

        const today: Date = getDate(new Date());

        if (projectToAdd.Name === "") {
            requiredFieldErrors.push(REQUIRED_FIELD_NAME_MESSAGE);
        }

        if (projectToAdd.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_PLAYER_NAME);
        }

        if (requiredFieldErrors.length) {
            newErrors.set(REQUIRED_FIELDS_ERROR_KEY, requiredFieldErrors);
        }

        if (dateErrors.length) {
            newErrors.set(DATES_ERROR_KEY, dateErrors);
        }

        if (lenghtErrors.length) {
            newErrors.set(LENGTH_ERROR_KEY, lenghtErrors);
        }

        setErrors(newErrors);
        return newErrors.size === 0;
    };

    const onSubmit = (): void => {
        if (!validateInputs()) {
            return;
        }

        playerAddMutation.mutate(projectToAdd);
    };

    return (
        <Dialog
            modalType={DIALOG_MODAL_TYPE_ALERT}
            open={true}
        >
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>
                        {ADD_PLAYER_POPUP_TITLE}
                    </DialogTitle>
                    <DialogContent >
                        <div className={popupContentContainerClassName}>
                            <div className={errorContainerClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_FIELDS_ERROR_KEY, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                {renderErrorMessageBar(errors, DATES_ERROR_KEY)}
                                {renderErrorMessageBar(errors, UPDATE_ERROR_KEY)}
                                {renderErrorMessageBar(errors, LENGTH_ERROR_KEY)}
                                {membersAndOwnersError &&
                                    <MessageBar intent={ERROR_MESSAGE_BAR_INTENT} className={errorBoxClassName}>
                                        <MessageBarBody className={errorTextClassName}>
                                            {membersAndOwnersError.response?.data}
                                        </MessageBarBody>
                                    </MessageBar>
                                }
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={NAME_INPUT_ID} required>
                                    {NAME_HEADER}
                                </Label>
                                <Field
                                    validationMessage={projectToAdd.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                >
                                    <Input
                                        id={NAME_INPUT_ID}
                                        value={projectToAdd.Name}
                                        onChange={(_: React.ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => handleOnChange(PLAYER_NAME_KEY, data.value ?? "")}
                                    />
                                </Field>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={START_DATE_INPUT_ID} required>
                                    {START_DATE_TABLE_HEADER}
                                </Label>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={END_DATE_INPUT_ID} required>
                                    {END_DATE_TABLE_HEADER}
                                </Label>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>
                                    {OWNER_TABLE_HEADER}
                                </Label>
                                <Combobox
                                    onOptionSelect={(_, data: OptionOnSelectData): void => handleOnChange(PLAYER_AGE_KEY, data)}
                                    placeholder={SELECT_OWNER_PLACEHOLDER}
                                    listbox={{
                                        className: optionsDropdownListClassName
                                    }}
                                >
                                    {areMembersAndOwnersLoading ?
                                        <LoadingSpinner />
                                        :
                                        (membersAndOwners?.Owners ?? []).map((user: IUser): JSX.Element => (
                                            <Tooltip key={user.UserUid} content={user.Username} relationship={TOOLTIP_RELATIONSHIP} positioning={TOOLTIP_POSITIONING}>
                                                <Option text={user.Name} key={user.UserUid} value={user.UserUid}>
                                                    <Avatar
                                                        aria-label={user.Name}
                                                        name={user.Name}
                                                        color={AVATAR_COLOR_PROP_COLORFUL}
                                                    />
                                                    {user.Name}
                                                </Option>
                                            </Tooltip>
                                        ))
                                    }
                                </Combobox>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label>
                                    {MEMBERS_TABLE_HEADER}
                                </Label>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={DESCRIPTION_INPUT_ID}>
                                    {DESCRIPTION_HEADER}
                                </Label>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        {isDirty ?
                            <DialogTrigger>
                                <ConfirmationDialog
                                    onConfirm={props.onClose}
                                    content={CONFIRMATION_DIALOG_CONTENT}
                                    cancelButtonLabel={CLOSE_BUTTON_TEXT}
                                    trigger={<Button appearance={SECONDARY_BUTTON_APPEARANCE}>{CLOSE_BUTTON_TEXT}</Button>}
                                    confirmButtonLabel={DISCARD_BUTTON_LABEL} />
                            </DialogTrigger>
                            :
                            <DialogTrigger>
                                <Button
                                    appearance={SECONDARY_BUTTON_APPEARANCE}
                                    onClick={props.onClose}
                                >
                                    {CLOSE_BUTTON_TEXT}
                                </Button>
                            </DialogTrigger>
                        }
                        <Button
                            appearance={PRIMARY_BUTTON_APPEARANCE}
                            onClick={onSubmit}
                        >
                            {DEFAULT_SAVE_BUTTON_TEXT}
                        </Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};