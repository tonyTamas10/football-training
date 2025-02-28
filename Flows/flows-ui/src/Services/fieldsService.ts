import { UseMutationOptions, UseQueryOptions } from "@tanstack/react-query";
import { BaseService } from "./baseService";
import { IField } from "../Models/IField";
import { AxiosError } from "axios";

export class FieldsService extends BaseService {
    constructor() {
        super("api/Fields");
    };

    public GetAll = (): UseQueryOptions<IField[], AxiosError<string, any>> => {
        return this.CreateGetQuery<IField[], AxiosError<string, any>>("");
    };

    public AddField = (): UseMutationOptions<string, unknown, IField> => {
        return this.CreatePostQuery<string, IField>("");
    };

    public UpdateField = (): UseMutationOptions<string, unknown, IField> => {
        return this.CreatePutQuery<string, IField>("");
    };

    public DeleteField = (): UseMutationOptions<string, unknown, IField> => {
        return this.CreateDeleteQuery<string, IField>("");
    };
    
    public DeleteBulkFields = (): UseMutationOptions<void, unknown, string[]> => {
        return this.CreateBulkDeleteQuery<void, string[]>("DeleteFields");
    };
};