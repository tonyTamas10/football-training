import { IUser } from "../../Models/IUser";

export interface ICurrentUser {
    currentUser?: IUser;
    isLoading: boolean;
    isError: boolean;
}

export interface ICurrentUserProviderProps {
    children: JSX.Element;
}