import { FieldValue, IFieldsWithValue } from "../../Models/IFieldsWithValue";
import { IProject } from "../../Models/IProject";
import { IUser } from "../../Models/IUser";
import { InputDataTypes } from "../EditProjectPage/editProjectPage.types";

export interface IProjectDetails {
    project: IProject | undefined;
    owners: IUser[] | undefined;
    members: IUser[] | undefined;
    stageFieldValues: IFieldsWithValue[] | undefined;
    isCommentsFieldDisabled: boolean;
    isOwnerDisabled: boolean;
    isEditingDisabled: boolean;
    areFieldsDisabled: boolean;
    isLoading: boolean;
    onFieldChange: (value: InputDataTypes, fieldName: string) => void;
    onFieldValueChange: (fieldUid: string, value: FieldValue) => void;
    onFieldError?: (isError: boolean) => void;
};  