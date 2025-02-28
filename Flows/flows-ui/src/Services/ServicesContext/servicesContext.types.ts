import { FieldsService } from "../fieldsService";
import { ProjectsService } from "../projectsService";
import { StagesService } from "../stagesService";
import { UsersService } from "../usersService";

export interface IServices {
    fieldsService: FieldsService;
    usersService: UsersService;
    stagesService: StagesService
    projectsService: ProjectsService;
};

export interface IServicesProviderProps {
    children: JSX.Element;
};