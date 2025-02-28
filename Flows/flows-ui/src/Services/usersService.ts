import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { IUser } from "../Models/IUser";
import { BaseService } from "./baseService";
import { IOwnersAndMembers } from "../Models/IOwnersAndMembers";
import { AxiosError } from "axios";
import { IDictionary } from "../Library/types";

export class UsersService extends BaseService {
    constructor() {
        super("api/Users");
    };

    public GetAll = (): UseQueryOptions<IUser[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IUser[], AxiosError<string, any>>("");
    };

    public GetCurrentUser = (): UseQueryOptions<IUser, AxiosError<string, any>> => {
        return this.CreateGetQuery<IUser, AxiosError<string, any>>("GetCurrentUser");
    };

    public GetUsersPerRole = (): UseQueryOptions<IDictionary<string, number>, AxiosError<string, any>> => {
        return this.CreateGetQuery<IDictionary<string, number>, AxiosError<string, any>>("GetUsersPerRole");
    };

    public GetOwnersAndMembers = (): UseQueryOptions<IOwnersAndMembers, AxiosError<string, any>> => {
        return this.CreateGetQuery<IOwnersAndMembers, AxiosError<string, any>>("OwnersAndMembers");
    };

    public AddUser = (): UseMutationOptions<string, unknown, IUser> => {
        return this.CreatePostQuery<string, IUser>("");
    };

    public UpdateUser = (): UseMutationOptions<string, unknown, IUser> => {
        return this.CreatePutQuery<string, IUser>("");
    };

    public DeleteUser = (): UseMutationOptions<string, unknown, string> => {
        return this.CreateDeleteQuery<string, string>("");
    };

    public DeleteBulkUsers = (): UseMutationOptions<string, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<string, string[]>("DeleteUsers");
    };
};