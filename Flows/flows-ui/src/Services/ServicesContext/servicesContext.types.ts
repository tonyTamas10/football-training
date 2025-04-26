import { FieldsService } from "../fieldsService";
import { PlayersService } from "../playersService";
import { TrainingsService } from "../trainingsService";
import { UsersService } from "../usersService";

export interface IServices {
    fieldsService: FieldsService;
    usersService: UsersService;
    trainingsService: TrainingsService
    playersService: PlayersService;
};

export interface IServicesProviderProps {
    children: JSX.Element;
};