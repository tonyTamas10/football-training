import { IFieldsWithValue } from "./IFieldsWithValue";
import { IProject } from "./IProject";

export interface IUpdateProjectOrFieldValues {
    Project?: IProject;
    FieldValues?: IFieldsWithValue[]; 
};