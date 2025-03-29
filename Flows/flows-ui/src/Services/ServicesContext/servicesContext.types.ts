import { FieldsService } from "../fieldsService";
import { PlayersService } from "../playersService";
import { StagesService } from "../stagesService";
import { UsersService } from "../usersService";

export interface IServices {
    fieldsService: FieldsService;
    usersService: UsersService;
    stagesService: StagesService
    playersService: PlayersService;
};

export interface IServicesProviderProps {
    children: JSX.Element;
};