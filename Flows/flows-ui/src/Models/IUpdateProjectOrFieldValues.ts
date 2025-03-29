import { IFieldsWithValue } from "./IFieldsWithValue";
import { IPlayer } from "./IPlayer";

export interface IUpdateProjectOrFieldValues {
    Project?: IPlayer;
    FieldValues?: IFieldsWithValue[]; 
};