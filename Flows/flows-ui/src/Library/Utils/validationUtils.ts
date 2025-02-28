import { FieldValue } from "../../Models/IFieldsWithValue";

export const isNullUndefinedOrEmpty = (value: FieldValue): boolean => { 
    return value === null || value === undefined || value === '';
};