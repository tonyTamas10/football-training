import { IProject } from "../../Models/IProject";
import { IStage } from "../../Models/IStage";

export interface IProjectStageInfoProps {
    project: IProject | undefined;
    stages: IStage[] | undefined;
    isLoading: boolean;
};