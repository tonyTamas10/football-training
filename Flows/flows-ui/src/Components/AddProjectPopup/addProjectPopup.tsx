import { Avatar, Button, Combobox, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, MessageBar, MessageBarBody, Option, OptionOnSelectData, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOnOptionSelectData, TagPickerOption, Textarea, TextareaOnChangeData, Tooltip } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { optionsDropdownListClassName, popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ADD_PROJECT_POPUP_TITLE, ADD_PROJECT_POPUP_USERS_DEFAULT_ERROR_MESSAGE, CLOSE_BUTTON_TEXT, CONFIRMATION_DIALOG_CONTENT, DATES_ERROR_KEY, DEFAULT_SAVE_BUTTON_TEXT, DESCRIPTION_HEADER, DESCRIPTION_INPUT_ID, DIALOG_MODAL_TYPE_ALERT, DISCARD_BUTTON_LABEL, END_DATE_ERROR_MESSAGE, END_DATE_INPUT_ID, END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE, END_DATE_TABLE_HEADER, ERROR_LENGTH_MESSAGE_PROJECT_NAME, ERROR_MESSAGE_BAR_INTENT, LENGTH_ERROR_KEY, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_INPUT_ID, OWNER_TABLE_HEADER, PROJECT_DESCRIPTION_KEY, PROJECT_END_DATE_KEY, PROJECT_MEMBERS_KEY, PROJECT_NAME_KEY, PROJECT_OWNER_KEY, PROJECT_START_DATE_KEY, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELD_NAME_MESSAGE, REQUIRED_FIELD_OWNER_MESSAGE, REQUIRED_FIELDS_ERROR_KEY, SELECT_MEMBERS_PLACEHOLDER, SELECT_OWNER_PLACEHOLDER, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_ERROR_MESSAGE, START_DATE_INPUT_ID, START_DATE_TABLE_HEADER, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP, UPDATE_ERROR_KEY } from "../../Library/constants";
import { ProjectStatus } from "../../Library/Enums/ProjectStatus";
import { Role } from "../../Library/Enums/Role";
import { AVATAR_COLOR_PROP_COLORFUL, AVATAR_SHAPE_CIRCULAR, PRIMARY_BUTTON_APPEARANCE, SECONDARY_BUTTON_APPEARANCE, TAG_SHAPE_CIRCULAR } from "../../Library/styleConstants";
import { getDate } from "../../Library/Utils/dateUtils";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorBoxClassName, errorContainerClassName, errorTextClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { IOwnersAndMembers } from "../../Models/IOwnersAndMembers";
import { IProject } from "../../Models/IProject";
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

    const [projectToAdd, setProjectToAdd] = useState<IProject>({
        ProjectUid: uuidv4(),
        Name: "",
        StartDate: new Date(),
        EndDate: new Date(),
        Owner: {
            UserUid: "",
            Username: "",
            Name: "",
            Role: Role.ProjectOwner
        },
        CurrentStage: {
            StageUid: uuidv4(),
            Name: "",
            Order: 0,
            Fields: []
        },
        Members: [],
        Status: ProjectStatus.Draft
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [isDirty, setIsDirty] = useState<boolean>(false);

    const { data: membersAndOwners, isLoading: areMembersAndOwnersLoading, error: membersAndOwnersError } = useFetchQuery<IOwnersAndMembers>(context.usersService.GetOwnersAndMembers());

    const projectAddMutation: UseMutationResult<string, AxiosError<string, any>, IProject> = useMutation({
        ...context.projectsService.AddProject(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.loadQueryKey
            });

            props.onSuccess();
        },
        onError: (membersAndOwnersError: AxiosError<string>): void => {
            setErrors((prevErrors: Map<string, string[]>): Map<string, string[]> => {
                return prevErrors.set(UPDATE_ERROR_KEY, [membersAndOwnersError.response?.data ?? ADD_PROJECT_POPUP_USERS_DEFAULT_ERROR_MESSAGE])
            });
        }
    });

    useEffect((): void => {
        setIsDirty(isPopupDirty());
    }, [projectToAdd]);

    const members: IUser[] = useMemo((): IUser[] => {
        return (membersAndOwners?.Members ?? []).filter((user: IUser): boolean => !projectToAdd.Members.includes(user));
    }, [membersAndOwners, projectToAdd.Members]);

    const isPopupDirty = (): boolean => {
        return projectToAdd.Name !== ""
            || projectToAdd.Owner.UserUid !== ""
            || projectToAdd.Description !== undefined
            || projectToAdd.Members.length > 0;
    };

    const handleOnChange = (fieldName: keyof IProject, value: AddProjectInputValue): void => {
        switch (fieldName) {
            case PROJECT_OWNER_KEY:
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
            case PROJECT_MEMBERS_KEY:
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
        const startDate: Date = getDate(projectToAdd.StartDate);
        const endDate: Date = getDate(projectToAdd.EndDate);

        if (projectToAdd.Name === "") {
            requiredFieldErrors.push(REQUIRED_FIELD_NAME_MESSAGE);
        }

        if (projectToAdd.Owner.UserUid === "") {
            requiredFieldErrors.push(REQUIRED_FIELD_OWNER_MESSAGE);
        }

        if (startDate < today) {
            dateErrors.push(START_DATE_ERROR_MESSAGE);
        }

        if (endDate < today) {
            dateErrors.push(END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE);
        }

        if (endDate < startDate) {
            dateErrors.push(END_DATE_ERROR_MESSAGE);
        }

        if (projectToAdd.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_PROJECT_NAME);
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

        projectAddMutation.mutate(projectToAdd);
    };

    return (
        <Dialog
            modalType={DIALOG_MODAL_TYPE_ALERT}
            open={true}
        >
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>
                        {ADD_PROJECT_POPUP_TITLE}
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
                                        onChange={(_: React.ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => handleOnChange(PROJECT_NAME_KEY, data.value ?? "")}
                                    />
                                </Field>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={START_DATE_INPUT_ID} required>
                                    {START_DATE_TABLE_HEADER}
                                </Label>
                                <DatePicker id={START_DATE_INPUT_ID}
                                    value={projectToAdd.StartDate}
                                    onSelectDate={(date: Date | null | undefined): void => handleOnChange(PROJECT_START_DATE_KEY, date ?? new Date())}
                                />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={END_DATE_INPUT_ID} required>
                                    {END_DATE_TABLE_HEADER}
                                </Label>
                                <DatePicker id={END_DATE_INPUT_ID}
                                    value={projectToAdd.EndDate}
                                    onSelectDate={(date: Date | null | undefined): void => handleOnChange(PROJECT_END_DATE_KEY, date ?? new Date())}
                                />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>
                                    {OWNER_TABLE_HEADER}
                                </Label>
                                <Combobox
                                    onOptionSelect={(_, data: OptionOnSelectData): void => handleOnChange(PROJECT_OWNER_KEY, data)}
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
                                <TagPicker
                                    onOptionSelect={(_, data: TagPickerOnOptionSelectData): void => handleOnChange(PROJECT_MEMBERS_KEY, data)}
                                    selectedOptions={projectToAdd.Members.map((member: IUser): string => member.UserUid)}
                                >
                                    <TagPickerControl>
                                        <TagPickerGroup>
                                            {projectToAdd.Members.map((member: IUser): JSX.Element => (
                                                <Tag
                                                    key={member.UserUid}
                                                    shape={TAG_SHAPE_CIRCULAR}
                                                    media={
                                                        <Avatar
                                                            aria-label={member.Name}
                                                            name={member.Name}
                                                            shape={AVATAR_SHAPE_CIRCULAR}
                                                            color={AVATAR_COLOR_PROP_COLORFUL}
                                                        />
                                                    }
                                                    value={member.UserUid}
                                                >
                                                    {member.Name}
                                                </Tag>
                                            ))}
                                        </TagPickerGroup>
                                        <TagPickerInput placeholder={projectToAdd.Members.length === 0 ? SELECT_MEMBERS_PLACEHOLDER : ""} />
                                    </TagPickerControl>
                                    <TagPickerList className={optionsDropdownListClassName}>
                                        {areMembersAndOwnersLoading ?
                                            <LoadingSpinner />
                                            :
                                            members.map((user: IUser): JSX.Element => (
                                                <Tooltip key={user.UserUid} content={user.Username} relationship={TOOLTIP_RELATIONSHIP} positioning={TOOLTIP_POSITIONING}>
                                                    <TagPickerOption
                                                        media={
                                                            <Avatar
                                                                aria-label={user.Name}
                                                                name={user.Name}
                                                                color={AVATAR_COLOR_PROP_COLORFUL}
                                                            />
                                                        }
                                                        value={user.UserUid}
                                                        key={user.UserUid}
                                                    >
                                                        {user.Name}
                                                    </TagPickerOption>
                                                </Tooltip>
                                            ))
                                        }
                                    </TagPickerList>
                                </TagPicker>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={DESCRIPTION_INPUT_ID}>
                                    {DESCRIPTION_HEADER}
                                </Label>
                                <Textarea
                                    id={DESCRIPTION_INPUT_ID}
                                    value={projectToAdd.Description || ""}
                                    onChange={(_, data: TextareaOnChangeData): void => handleOnChange(PROJECT_DESCRIPTION_KEY, data.value)}
                                />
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