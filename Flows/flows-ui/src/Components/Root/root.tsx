import { FluentProvider } from "@fluentui/react-components";
import { Outlet } from "react-router-dom";
import { TEAM_NAME } from "../../Library/constants";
import { useCurrentUserContext } from "../CurrentUserContext/currentUserContext";
import { ICurrentUser } from "../CurrentUserContext/currentUserContext.types";
import { NavBar } from "../NavBar/navBar";
import { TopBar } from "../TopBar/topBar";
import { containerClassName, navbarContainerClassName, navbarTheme, topBarPageContainerClassName } from "./root.styles";

export const Root = (): JSX.Element => {
    const context: ICurrentUser = useCurrentUserContext();

    return (
        <div className={containerClassName}>
            <div className={navbarContainerClassName}>
                <FluentProvider theme={navbarTheme}>
                    <NavBar userRole={context.currentUser!.Role} />
                </FluentProvider>
            </div>
            <div className={topBarPageContainerClassName}>
                <TopBar title={TEAM_NAME} currentUser={context.currentUser!} />
                <Outlet context={context.currentUser} />
            </div>
        </div>
    );
};