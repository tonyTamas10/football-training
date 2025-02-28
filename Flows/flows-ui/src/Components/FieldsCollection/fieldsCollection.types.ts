import { FieldValue, IFieldsWithValue } from "../../Models/IFieldsWithValue";

export interface IFieldsCollectionProps {
    fields: IFieldsWithValue[];
    isDisabled: boolean;
    onFieldChange?: (fieldUid: string, value: FieldValue) => void;
    onError?: (isError: boolean) => void;
};