import { ProjectStatus } from "../Library/Enums/ProjectStatus";

export interface IProjectStatusShallow {
    ProjectUid: string;
    Status: ProjectStatus;
    Comments?: string;
};