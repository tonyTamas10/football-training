import { Role } from "../Library/Enums/Role";

export interface IUser{
    UserUid: string;
    Username: string;
    Name: string;
	Role: Role;
};