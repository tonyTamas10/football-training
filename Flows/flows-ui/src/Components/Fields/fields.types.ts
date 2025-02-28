import { IField } from "../../Models/IField";

export interface IFieldProps<T> {
    field: IField;
    value: any;
    isDisabled: boolean;
    onInputChange?: (key: string, value: T) => void;
    onError?: (isError: boolean) => void;
};