import { InputOnChangeData, OptionOnSelectData, TagPickerOnOptionSelectData, TextareaOnChangeData } from "@fluentui/react-components";
import { CheckmarkCircle20Regular, DismissCircle20Regular, Drafts20Regular, SendClock20Regular } from "@fluentui/react-icons";
import { FC } from "react";
import { IUser } from "../../Models/IUser";

export type InputDataTypes = InputOnChangeData | Date | null | undefined | OptionOnSelectData | TextareaOnChangeData | string | TagPickerOnOptionSelectData | IUser;

export interface IPageState {
    isProjectDirty: boolean,
    areFieldsDirty: boolean,
    isFieldsError: boolean
};

export interface IFieldDisabledState {
    isProjectDetailsEditingDisabled: boolean;
    areFieldsDisabled: boolean;
    isCommentFieldDisabled: boolean;
};

export const statusIconsList: FC[] = [
    Drafts20Regular,
    SendClock20Regular,
    CheckmarkCircle20Regular,
    DismissCircle20Regular
];