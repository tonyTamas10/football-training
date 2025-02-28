import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { IStage } from "../Models/IStage";
import { BaseService } from "./baseService";
import { AxiosError } from "axios";

export class StagesService extends BaseService {
    constructor() {
        super("api/Stages");
    };

    public GetAll = (): UseQueryOptions<IStage[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IStage[], AxiosError<string, any>>("");
    };
    
    public AddStage = (): UseMutationOptions<string, unknown, IStage> => {
        return this.CreatePostQuery<string, IStage>("");
    };

    public UpdateStage = (): UseMutationOptions<string, unknown, IStage> => {
        return this.CreatePutQuery<string, IStage>("");
    };

    public UpdateBulkStageOrder = (): UseMutationOptions<string, unknown, IStage[]> => {
        return this.CreatePutQuery<string, IStage[]>("UpdateStages");
    };

    public BulkDelete = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeleteStages");
    };
};