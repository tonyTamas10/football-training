import { UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IMetricClusterPoint } from "../Models/IMetricClusterPoint";
import { ITrainingResults } from "../Models/ITrainingResults";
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

    public GetMetricCluster = (metricKey: string): UseQueryOptions<IMetricClusterPoint[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IMetricClusterPoint[], AxiosError<string, any>>(`MetricClusters/${metricKey}`);
    }
}