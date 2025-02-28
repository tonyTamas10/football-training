import { ProjectStatus } from "../Library/Enums/ProjectStatus";
import { IStage } from "./IStage";
import { IUser } from "./IUser";

export interface IProject {
	ProjectUid: string;
	Name: string;
	Description?: string;
	StartDate: Date;
	EndDate: Date;
	Owner: IUser;
	CurrentStage: IStage;
	Members: IUser[];
	Status: ProjectStatus;
	Comments?: string;
};