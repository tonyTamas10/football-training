import { IFieldsWithValue } from "./IFieldsWithValue";
import { IPlayer } from "./IPlayer";
import { IUser } from "./IUser";

export interface IEditPlayerData {
    Project: IPlayer;
    Members: IUser[];
    Owners: IUser[];
    StageFieldValues: IFieldsWithValue[];
};