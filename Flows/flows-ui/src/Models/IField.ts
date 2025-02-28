import { FieldType } from "../Library/Enums/FieldType";

export interface IField{
    FieldUid: string;
    Name: string;
    Type: FieldType;
    Description?: string;
};