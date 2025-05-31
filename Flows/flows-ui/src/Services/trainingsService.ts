import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ITraining } from "../Models/ITraining";
import { BaseService } from "./baseService";

export class TrainingsService extends BaseService {
    constructor() {
        super("api/Trainings");
    };

    public GetAll = (): UseQueryOptions<ITraining[], AxiosError<string, any>> => {
        return this.CreateGetQuery<ITraining[], AxiosError<string, any>>("");
    };

    public getById = (trainingUid: string): UseQueryOptions<ITraining, AxiosError<string, any>> => {
        return this.CreateGetQuery<ITraining, AxiosError<string, any>>(`${trainingUid}`);
    };
    
    public AddTraining = (): UseMutationOptions<string, unknown, ITraining> => {
        return this.CreatePostQuery<string, ITraining>("");
    };

    public UpdateTraining = (): UseMutationOptions<string, unknown, ITraining> => {
        return this.CreatePutQuery<string, ITraining>("");
    };

    public UpdateBulkTrainingOrder = (): UseMutationOptions<string, unknown, ITraining[]> => {
        return this.CreatePutQuery<string, ITraining[]>("UpdateTrainings");
    };

    public BulkDelete = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeleteTrainings");
    };
};