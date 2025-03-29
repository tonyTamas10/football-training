import { Avatar, Combobox, Field, Input, InputOnChangeData, Label, Option, OptionOnSelectData, SelectionEvents, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOnOptionSelectData, TagPickerOption, Textarea, TextareaOnChangeData, Title3, Tooltip } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { ChangeEvent, Fragment, SyntheticEvent, useMemo } from "react";
import { optionsDropdownListClassName } from "../../Library/classNameConstants";
import { COMMENTS_HEADER, COMMENTS_INPUT_ID, DESCRIPTION_HEADER, DESCRIPTION_INPUT_ID, END_DATE_INPUT_ID, END_DATE_TABLE_HEADER, LOAD_PLAYER_DETAILS_MESSAGE, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_INPUT_ID, OWNER_TABLE_HEADER, PLAYER_ENDDATE_PROPERTY_NAME, PLAYER_INFO_TITLE, PLAYER_STARTDATE_PROPERTY_NAME, SELECT_MEMBERS_PLACEHOLDER, SELECT_OWNER_PLACEHOLDER, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_INPUT_ID, START_DATE_TABLE_HEADER, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP } from "../../Library/constants";
import { AVATAR_COLOR_PROP_COLORFUL, AVATAR_SHAPE_CIRCULAR, TAG_SHAPE_CIRCULAR } from "../../Library/styleConstants";
import { onFormatDate } from "../../Library/Utils/dateUtils";
import { IUser } from "../../Models/IUser";
import { FieldsCollection } from "../FieldsCollection/fieldsCollection";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { inputFieldsContainerClassName, labelInputContainerClassName, textareaClassName, titleClassName } from "./projectDetails.styles";
import { IProjectDetails } from "./projectDetails.types";

export const ProjectDetails = (props: IProjectDetails): JSX.Element => {

    return (
        <div className={inputFieldsContainerClassName}>
            <Title3 className={titleClassName}>{PLAYER_INFO_TITLE}</Title3>
            {props.isLoading
                ? < LoadingSpinner message={LOAD_PLAYER_DETAILS_MESSAGE} />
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
                            value={new Date()}
                            onSelectDate={(date: Date | null | undefined): void => {
                                props.onFieldChange(date, PLAYER_STARTDATE_PROPERTY_NAME);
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
                            value={new Date()}
                            onSelectDate={(date: Date | null | undefined): void => {
                                props.onFieldChange(date, PLAYER_ENDDATE_PROPERTY_NAME);
                            }}
                            disabled={props.isEditingDisabled}
                            formatDate={onFormatDate}
                        />
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label required>
                            {OWNER_TABLE_HEADER}
                        </Label>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label>
                            {MEMBERS_TABLE_HEADER}
                        </Label>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={DESCRIPTION_INPUT_ID}>
                            {DESCRIPTION_HEADER}
                        </Label>
                    </div>
                    <div className={labelInputContainerClassName}>
                        <Label htmlFor={COMMENTS_INPUT_ID}>
                            {COMMENTS_HEADER}
                        </Label>
                        <Textarea
                            id={COMMENTS_INPUT_ID}
                            value={""}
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