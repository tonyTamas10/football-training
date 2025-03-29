import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IEditProjectData } from "../Models/IEditProjectData";
import { IUpdateProjectOrFieldValues } from "../Models/IUpdateProjectOrFieldValues";
import { BaseService } from "./baseService";
import { ProjectStatus } from "../Library/Enums/ProjectStatus";
import { IPlayer } from "../Models/IPlayer";

export class PlayersService extends BaseService {
    public constructor() {
        super("api/Projects");
    };

    public GetEditProject = (projectUid: string): UseQueryOptions<IEditProjectData, AxiosError<string, any>> => {
        return this.CreateGetQuery<IEditProjectData, AxiosError<string, any>>(`EditProject/${projectUid}`);
    };

    public GetAll = (): UseQueryOptions<IPlayer[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IPlayer[], AxiosError<string, any>>("");
    };

    public GetProjectStatusCount = (): UseQueryOptions<Map<ProjectStatus, number>, AxiosError<string, any>> => {
        return this.CreateGetQuery<Map<ProjectStatus, number>, AxiosError<string, any>>("GetProjectStatusCount");
    };

    public GetProjectsPerStage = (): UseQueryOptions<Map<string, number>,  AxiosError<string, any>> => {
        return this.CreateGetQuery<Map<string, number>, AxiosError<string, any>>("GetProjectsPerStage");
    };

    public AddProject = (): UseMutationOptions<string, AxiosError<string, any>, IPlayer> => {
        return this.CreatePostQuery<string, IPlayer>("");
    };

    public UpdateProject = (): UseMutationOptions<string, AxiosError<string, any>, IPlayer> => {
        return this.CreatePutQuery<string, IPlayer>("");
    };

    public UpdateProjectAndFieldValues = (): UseMutationOptions<string, AxiosError<string, any>, IUpdateProjectOrFieldValues> => {
        return this.CreatePutQuery<string, IUpdateProjectOrFieldValues>("UpdateProjectAndFieldValues");
    };

    public BulkDelete = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeleteProjects");
    };
};