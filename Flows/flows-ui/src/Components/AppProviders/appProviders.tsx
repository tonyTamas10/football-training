import { FluentProvider, webLightTheme } from "@fluentui/react-components";
import { ServicesProvider } from "../../Services/ServicesContext/servicesContext";
import { IAppProvidersProps } from "./appProviders.types";
import { fluentProviderClassName } from "./appProviders.style";
import { CurrentUserProvider } from "../CurrentUserContext/currentUserContext";

export const AppProviders = (props: IAppProvidersProps): JSX.Element => {
    return (
        <ServicesProvider>
            <CurrentUserProvider>
                <FluentProvider className={fluentProviderClassName} theme={webLightTheme}>
                    {props.children}
                </FluentProvider>
            </CurrentUserProvider>
        </ServicesProvider>
    );
};