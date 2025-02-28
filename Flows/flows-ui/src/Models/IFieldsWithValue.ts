import { IField } from "./IField";

export type FieldValue = number | string | Date | null;

export interface IFieldsWithValue extends IField {
    Value: FieldValue;
};