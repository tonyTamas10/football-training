import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Context, createContext, useContext } from "react";
import { UNDEFINED_CONTEXT_ERROR_MESSAGE } from "../../Library/constants";
import { FieldsService } from "../fieldsService";
import { PlayersService } from "../playersService";
import { TrainingsService } from "../trainingsService";
import { UsersService } from "../usersService";
import { IServices, IServicesProviderProps } from "./servicesContext.types";
import { PlayerTrainingResultsService } from "../playerTrainingResultsService";

const queryClient: QueryClient = new QueryClient();
const playersService: PlayersService = new PlayersService();
const fieldsService: FieldsService = new FieldsService();
const usersService: UsersService = new UsersService();
const trainingsService: TrainingsService = new TrainingsService();
const playerTrainingResultsService: PlayerTrainingResultsService = new PlayerTrainingResultsService();

const services: IServices = {
    fieldsService: fieldsService,
    playersService: playersService,
    usersService: usersService,
    trainingsService: trainingsService,
    playerTrainingResultsService: playerTrainingResultsService,
};

const ServicesContext: Context<IServices | undefined> = createContext<IServices | undefined>(undefined);

export const ServicesProvider = (props: IServicesProviderProps): JSX.Element => {
    return (
        <ServicesContext.Provider value={services}>
            <QueryClientProvider client={queryClient}>
                {props.children}
            </QueryClientProvider>
        </ServicesContext.Provider>
    );
};

export const useServicesContext = (): IServices => {
    const context: IServices | undefined = useContext(ServicesContext);
    if (context === undefined) {
        throw new Error(UNDEFINED_CONTEXT_ERROR_MESSAGE);
    }

    return context;
};