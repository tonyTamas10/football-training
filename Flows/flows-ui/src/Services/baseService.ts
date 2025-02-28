import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import { HttpVerb } from "../Library/Enums/HttpVerb";

export class BaseService {
    private _localhost: string = "https://localhost:44339";
    private _serviceUrl: string;

    constructor(serviceUrl: string) {
        this._serviceUrl = serviceUrl;
    };

    protected CreateGetQuery = <T, E = AxiosError<string, any>>(methodUrl: string): UseQueryOptions<T, E> => {
        const url: string = `${this._localhost}/${this._serviceUrl}/${methodUrl}`;

        return {
            queryKey: [this.createHashKey(url)],
            queryFn: (): Promise<T> => this.ExecuteRequest<T>(url, HttpVerb.GET)
        };
    };

    protected CreatePostQuery = <T, U>(methodUrl: string): UseMutationOptions<T, unknown, U> => {
        return this.CreateMutationQuery<T, U>(methodUrl, HttpVerb.POST);
    };

    protected CreatePutQuery = <T, U>(methodUrl: string): UseMutationOptions<T, unknown, U> => {
        return this.CreateMutationQuery<T, U>(methodUrl, HttpVerb.PUT);
    };

    protected CreateDeleteQuery = <T, U>(methodUrl: string): UseMutationOptions<T, unknown, U> => {
        const deleteEndpoint: string = methodUrl === "" ? methodUrl : `/${methodUrl}`;
        const url: string = `${this._localhost}/${this._serviceUrl}${deleteEndpoint}`;

        return {
            mutationFn: (data: U) => {
                return this.ExecuteRequest<T>(`${url}/${data}`, HttpVerb.DELETE, data);
            }
        };
    };

    protected CreateBulkDeleteQuery = <T, U>(methodUrl: string): UseMutationOptions<T, unknown, U> => {
        return this.CreateMutationQuery<T, U>(methodUrl, HttpVerb.POST);
    };

    protected CreateBulkUpdateQuery = <T, U>(methodUrl: string): UseMutationOptions<T, unknown, U> => {
        return this.CreateMutationQuery<T, U>(methodUrl, HttpVerb.POST);
    };

    private CreateMutationQuery = <T, U>(methodUrl: string, verb: HttpVerb): UseMutationOptions<T, unknown, U> => {
        const url: string = `${this._localhost}/${this._serviceUrl}/${methodUrl}`;

        return {
            mutationFn: (data: U) => {
                return this.ExecuteRequest(url, verb, data);
            }
        };
    };

    private createHashKey = (url: string, data?: any): string => {
        const dataString: string = data ? JSON.stringify(data) : '';
        const combinedString: string = `${url}:${dataString}`;
        const hash: number = this.hashStringToNumber(combinedString);

        return hash.toString();
    };

    private hashStringToNumber = (str: string): number => {
        let hash: number = 5381;
        for (let i = 0; i < str.length; i++) {
            hash = (hash * 33) ^ str.charCodeAt(i);
        }

        return hash >>> 0;
    };

    private ExecuteRequest = async <T>(url: string, httpVerb: HttpVerb, data?: any): Promise<T> => {
        const config: AxiosRequestConfig = {
            url: url,
            method: httpVerb,
            data: data,
            withCredentials: true,
            headers: {
                "Content-Type": "application/json"
            }
        };

        return new Promise<T>((resolve, reject) => {
            axios.request<T>(config)
                .then((response: AxiosResponse<T, any>) => {
                    return resolve(response?.data);
                })
                .catch((error: AxiosError) => {
                    return reject(error);
                });
        });
    };
};