import { IFieldsWithValue } from "./IFieldsWithValue";
import { IPlayer } from "./IPlayer";
import { IStage } from "./IStage";
import { IUser } from "./IUser";

export interface IEditProjectData {
    Project: IPlayer;
    Members: IUser[];
    Owners: IUser[];
    Stages: IStage[];
    StageFieldValues: IFieldsWithValue[];
};