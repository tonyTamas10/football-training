import { IPlayer } from "../../Models/IPlayer";
import { IStage } from "../../Models/IStage";

export interface IProjectStageInfoProps {
    project: IPlayer | undefined;
    stages: IStage[] | undefined;
    isLoading: boolean;
};