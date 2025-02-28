import { QueryKey } from "@tanstack/react-query";
import { IUser } from "../../Models/IUser";

export interface IUserPopupProps {
    onClose: () => void,
    onSuccess: () => void,
    user?: IUser,
    loadQueryKey?: QueryKey
};