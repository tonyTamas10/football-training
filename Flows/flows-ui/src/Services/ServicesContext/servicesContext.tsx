import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Context, createContext, useContext } from "react";
import { UNDEFINED_CONTEXT_ERROR_MESSAGE } from "../../Library/constants";
import { ProjectsService } from "../projectsService";
import { FieldsService } from "../fieldsService";
import { UsersService } from "../usersService";
import { IServices, IServicesProviderProps } from "./servicesContext.types";
import { StagesService } from "../stagesService";

const queryClient: QueryClient = new QueryClient();
const projectsService: ProjectsService = new ProjectsService();
const fieldsService: FieldsService = new FieldsService();
const usersService: UsersService = new UsersService();
const stagesService: StagesService = new StagesService();

const services: IServices = {
    fieldsService: fieldsService,
    projectsService: projectsService,
    usersService: usersService,
    stagesService: stagesService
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