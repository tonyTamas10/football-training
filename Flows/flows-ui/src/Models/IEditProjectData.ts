import { IFieldsWithValue } from "./IFieldsWithValue";
import { IProject } from "./IProject";
import { IStage } from "./IStage";
import { IUser } from "./IUser";

export interface IEditProjectData {
    Project: IProject;
    Members: IUser[];
    Owners: IUser[];
    Stages: IStage[];
    StageFieldValues: IFieldsWithValue[];
};