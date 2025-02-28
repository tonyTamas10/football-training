import { Context, createContext, useContext } from "react";
import { UNDEFINED_CONTEXT_ERROR_MESSAGE } from "../../Library/constants";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { ICurrentUser, ICurrentUserProviderProps } from "./currentUserContext.types";

export const CurrentUserContext: Context<ICurrentUser> = createContext<ICurrentUser>({
    currentUser: undefined,
    isLoading: true,
    isError: false
});

export const CurrentUserProvider = (props: ICurrentUserProviderProps): JSX.Element => {
    const context = useServicesContext();
    const { data: currentUser, isLoading, isError } = useFetchQuery(context.usersService.GetCurrentUser());

    const currentUserInformation: ICurrentUser = {
        currentUser: currentUser,
        isLoading: isLoading,
        isError: isError
    };

    return (
        <CurrentUserContext.Provider value={currentUserInformation}>
            {props.children}
        </CurrentUserContext.Provider>
    );
};

export const useCurrentUserContext = (): ICurrentUser => {
    const context: ICurrentUser | undefined = useContext(CurrentUserContext);
    if (context === undefined) {
        throw new Error(UNDEFINED_CONTEXT_ERROR_MESSAGE);
    }

    return context;
};