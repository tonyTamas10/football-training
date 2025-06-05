import { UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ITrainingResults } from "../Models/ITrainingResults";
import { ITrajectoryClusterResult } from "../Models/ITrajectoryClusterResult";
import { BaseService } from "./baseService";

export class PlayerTrainingResultsService extends BaseService {
    public constructor() {
        super("api/PlayerTrainingResults");
    }

    public GetTodayTrainings = (): UseQueryOptions<ITrainingResults[], AxiosError<string, any>> => {
        return this.CreateGetQuery<ITrainingResults[], AxiosError<string, any>>("");
    }

    public GetByTrainingUid = (trainingUid: string): UseQueryOptions<ITrainingResults[], AxiosError<string, any>> => {
        return this.CreateGetQuery<ITrainingResults[], AxiosError<string, any>>(`GetByTrainingUid/${trainingUid}`);
    }

    public GetByPlayerUid = (playerUid: string): UseQueryOptions<ITrainingResults[], AxiosError<string, any>> => {
        return this.CreateGetQuery<ITrainingResults[], AxiosError<string, any>>(`GetByPlayerUid/${playerUid}`);
    }

    public TrajectoryCluster = (playerUid: string): UseQueryOptions<ITrajectoryClusterResult, AxiosError<string, any>> => {
        return this.CreateGetQuery<ITrajectoryClusterResult, AxiosError<string, any>>(`TrajectoryCluster/${playerUid}`);
    }
}