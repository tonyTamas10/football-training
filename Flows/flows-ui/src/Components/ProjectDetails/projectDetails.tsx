import { Avatar, Combobox, Field, Input, InputOnChangeData, Label, Option, OptionOnSelectData, SelectionEvents, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOnOptionSelectData, TagPickerOption, Textarea, TextareaOnChangeData, Title3, Tooltip } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { ChangeEvent, Fragment, SyntheticEvent, useMemo } from "react";
import { optionsDropdownListClassName } from "../../Library/classNameConstants";
import { COMMENTS_HEADER, COMMENTS_INPUT_ID, DESCRIPTION_HEADER, DESCRIPTION_INPUT_ID, END_DATE_INPUT_ID, END_DATE_TABLE_HEADER, LOAD_PROJECT_DETAILS_MESSAGE, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_INPUT_ID, OWNER_TABLE_HEADER, PROJECT_ENDDATE_PROPERTY_NAME, PROJECT_INFO_TITLE, PROJECT_STARTDATE_PROPERTY_NAME, SELECT_MEMBERS_PLACEHOLDER, SELECT_OWNER_PLACEHOLDER, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_INPUT_ID, START_DATE_TABLE_HEADER, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP } from "../../Library/constants";
import { AVATAR_COLOR_PROP_COLORFUL, AVATAR_SHAPE_CIRCULAR, TAG_SHAPE_CIRCULAR } from "../../Library/styleConstants";
import { onFormatDate } from "../../Library/Utils/dateUtils";
import { IUser } from "../../Models/IUser";
import { FieldsCollection } from "../FieldsCollection/fieldsCollection";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { inputFieldsContainerClassName, labelInputContainerClassName, textareaClassName, titleClassName } from "./projectDetails.styles";
import { IProjectDetails } from "./projectDetails.types";

export const ProjectDetails = (props: IProjectDetails): JSX.Element => {
    const availableMembers: IUser[] = useMemo((): IUser[] => {
        return (props?.members ?? []).filter((user: IUser): boolean => !props.project?.Members.includes(user));
    }, [props.members, props.project?.Members]);

    return (
        <div className={inputFieldsContainerClassName}>
            <Title3 className={titleClassName}>{PROJECT_INFO_TITLE}</Title3>
            {props.isLoading
                ? < LoadingSpinner message={LOAD_PROJECT_DETAILS_MESSAGE} />
                : props.project &&
                <Fragment>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={NAME_INPUT_ID} required>
                            {NAME_HEADER}
                        </Label>
                        <Field
                            validationMessage={props.project.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                        >
                            <Input
                                id={NAME_INPUT_ID}
                                value={props.project!.Name}
                                onChange={(_: ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => {
                                    props.onFieldChange(data.value, NAME_HEADER);
                                }}
                                disabled={props.isEditingDisabled}
                            />
                        </Field>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={START_DATE_INPUT_ID} required>
                            {START_DATE_TABLE_HEADER}
                        </Label>
                        <DatePicker id={START_DATE_INPUT_ID}
                            value={new Date(props.project!.StartDate)}
                            onSelectDate={(date: Date | null | undefined): void => {
                                props.onFieldChange(date, PROJECT_STARTDATE_PROPERTY_NAME);
                            }}
                            disabled={props.isEditingDisabled}
                            formatDate={onFormatDate}
                        />
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={END_DATE_INPUT_ID} required>
                            {END_DATE_TABLE_HEADER}
                        </Label>
                        <DatePicker id={END_DATE_INPUT_ID}
                            value={new Date(props.project!.EndDate)}
                            onSelectDate={(date: Date | null | undefined): void => {
                                props.onFieldChange(date, PROJECT_ENDDATE_PROPERTY_NAME);
                            }}
                            disabled={props.isEditingDisabled}
                            formatDate={onFormatDate}
                        />
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label required>
                            {OWNER_TABLE_HEADER}
                        </Label>
                        <Combobox
                            onOptionSelect={(_: SelectionEvents, data: OptionOnSelectData): void => {
                                props.onFieldChange(data.optionValue, OWNER_TABLE_HEADER);
                            }}
                            placeholder={SELECT_OWNER_PLACEHOLDER}
                            value={props.project!.Owner?.Name}
                            listbox={{
                                className: optionsDropdownListClassName
                            }}
                            disabled={props.isOwnerDisabled}
                        >
                            {props.owners!.filter((owner: IUser): boolean => owner.UserUid !== props.project!.Owner?.UserUid).map((user: IUser): JSX.Element => (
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
                            ))}
                        </Combobox>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label>
                            {MEMBERS_TABLE_HEADER}
                        </Label>
                        <TagPicker
                            onOptionSelect={(_: Event | SyntheticEvent<Element, Event>, data: TagPickerOnOptionSelectData): void => {
                                props.onFieldChange(data, MEMBERS_TABLE_HEADER);
                            }}
                            selectedOptions={props.project!.Members.map((member: IUser): string => member.UserUid)}
                            disabled={props.isEditingDisabled}
                        >
                            <TagPickerControl>
                                <TagPickerGroup>
                                    {props.project!.Members.map((member: IUser): JSX.Element => (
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
                                            dismissible={!props.isEditingDisabled}
                                            disabled={props.isEditingDisabled}
                                        >
                                            {member.Name}
                                        </Tag>
                                    ))}
                                </TagPickerGroup>
                                <TagPickerInput placeholder={props.project!.Members.length === 0 ? SELECT_MEMBERS_PLACEHOLDER : ""} />
                            </TagPickerControl>
                            <TagPickerList className={optionsDropdownListClassName}>
                                {availableMembers.map((user: IUser): JSX.Element => (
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
                                ))}
                            </TagPickerList>
                        </TagPicker>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={DESCRIPTION_INPUT_ID}>
                            {DESCRIPTION_HEADER}
                        </Label>
                        <Textarea
                            id={DESCRIPTION_INPUT_ID}
                            value={props.project!.Description || ""}
                            onChange={(_: ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData): void => {
                                props.onFieldChange(data.value, DESCRIPTION_HEADER);
                            }}
                            disabled={props.isEditingDisabled}
                            className={textareaClassName}
                        />
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={COMMENTS_INPUT_ID}>
                            {COMMENTS_HEADER}
                        </Label>
                        <Textarea
                            id={COMMENTS_INPUT_ID}
                            value={props.project!.Comments || ""}
                            onChange={(_: ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData): void => {
                                props.onFieldChange(data.value, COMMENTS_HEADER);
                            }}
                            disabled={props.isCommentsFieldDisabled}
                            className={textareaClassName}
                        />
                    </div>
                    <div className={labelInputContainerClassName}>
                        <FieldsCollection
                            fields={props.stageFieldValues!}
                            onFieldChange={props.onFieldValueChange}
                            onError={props.onFieldError}
                            isDisabled={props.areFieldsDisabled} />
                    </div>
                </Fragment>
            }
        </div>
    );
};