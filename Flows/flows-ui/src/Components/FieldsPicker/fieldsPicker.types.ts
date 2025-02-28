import { IField } from "../../Models/IField";

export interface IFieldsPickerProps {
    options: IField[];
    setFields: (fields: IField[]) => void;
    selectedOptions?: IField[];
};