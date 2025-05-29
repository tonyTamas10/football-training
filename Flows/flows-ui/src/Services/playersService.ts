import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { IEditPlayerData } from "../Models/IEditProjectData";
import { IPlayer } from "../Models/IPlayer";
import { BaseService } from "./baseService";

export class PlayersService extends BaseService {
    public constructor() {
        super("api/Players");
    };

    public GetEditPlayer = (playerUid: string): UseQueryOptions<IEditPlayerData, AxiosError<string, any>> => {
        return this.CreateGetQuery<IEditPlayerData, AxiosError<string, any>>(`EditPlayer/${playerUid}`);
    };

    public GetAll = (): UseQueryOptions<IPlayer[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IPlayer[], AxiosError<string, any>>("");
    };

    public GetPlayersPerTraining = (): UseQueryOptions<Map<string, number>,  AxiosError<string, any>> => {
        return this.CreateGetQuery<Map<string, number>, AxiosError<string, any>>("GetPlayersPerTraining");
    };

    public AddPlayer = (): UseMutationOptions<string, AxiosError<string, any>, IPlayer> => {
        return this.CreatePostQuery<string, IPlayer>("");
    };

    public UpdatePlayer = (): UseMutationOptions<string, AxiosError<string, any>, IPlayer> => {
        return this.CreatePutQuery<string, IPlayer>("");
    };

    public BulkDelete = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeletePlayers");
    };

    public AssignToTraining = (): UseMutationOptions<void, AxiosError<string, any>, { playerUids: string[]; trainingUid: string, startTime: Date }> => {
        return this.CreatePostQuery<void, { playerUids: string[]; trainingUid: string, startTime: Date }>("AssignToTraining");
    };
};