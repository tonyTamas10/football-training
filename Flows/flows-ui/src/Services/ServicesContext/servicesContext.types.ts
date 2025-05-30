import { FieldsService } from "../fieldsService";
import { PlayersService } from "../playersService";
import { PlayerTrainingResultsService } from "../playerTrainingResultsService";
import { TrainingsService } from "../trainingsService";
import { UsersService } from "../usersService";

export interface IServices {
    fieldsService: FieldsService;
    usersService: UsersService;
    trainingsService: TrainingsService
    playersService: PlayersService;
    playerTrainingResultsService: PlayerTrainingResultsService;
};

export interface IServicesProviderProps {
    children: JSX.Element;
};