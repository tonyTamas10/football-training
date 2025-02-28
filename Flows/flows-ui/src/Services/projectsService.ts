import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IEditProjectData } from "../Models/IEditProjectData";
import { IProject } from "../Models/IProject";
import { IUpdateProjectOrFieldValues } from "../Models/IUpdateProjectOrFieldValues";
import { BaseService } from "./baseService";
import { IProjectStatusShallow } from "../Models/IProjectStatusShallow";
import { ProjectStatus } from "../Library/Enums/ProjectStatus";

export class ProjectsService extends BaseService {
    public constructor() {
        super("api/Projects");
    };

    public GetEditProject = (projectUid: string): UseQueryOptions<IEditProjectData, AxiosError<string, any>> => {
        return this.CreateGetQuery<IEditProjectData, AxiosError<string, any>>(`EditProject/${projectUid}`);
    };

    public GetAll = (): UseQueryOptions<IProject[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IProject[], AxiosError<string, any>>("");
    };

    public GetProjectStatusCount = (): UseQueryOptions<Map<ProjectStatus, number>, AxiosError<string, any>> => {
        return this.CreateGetQuery<Map<ProjectStatus, number>, AxiosError<string, any>>("GetProjectStatusCount");
    };

    public GetProjectsPerStage = (): UseQueryOptions<Map<string, number>,  AxiosError<string, any>> => {
        return this.CreateGetQuery<Map<string, number>, AxiosError<string, any>>("GetProjectsPerStage");
    };

    public AddProject = (): UseMutationOptions<string, AxiosError<string, any>, IProject> => {
        return this.CreatePostQuery<string, IProject>("");
    };

    public UpdateProjectStatus = (): UseMutationOptions<string, AxiosError<string, any>, IProjectStatusShallow> => {
        return this.CreatePostQuery<string, IProjectStatusShallow>("UpdateProjectStatus");
    };

    public UpdateProject = (): UseMutationOptions<string, AxiosError<string, any>, IProject> => {
        return this.CreatePutQuery<string, IProject>("");
    };

    public UpdateProjectAndFieldValues = (): UseMutationOptions<string, AxiosError<string, any>, IUpdateProjectOrFieldValues> => {
        return this.CreatePutQuery<string, IUpdateProjectOrFieldValues>("UpdateProjectAndFieldValues");
    };

    public BulkDelete = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeleteProjects");
    };
};