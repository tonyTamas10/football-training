import { useEffect } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { loadingScreenClassName } from "./roleGuard.styles";
import { IRoleGuardProps } from "./roleGuard.types";
import { ACCESS_DENIED_NAVIGATION_PATH } from "../../Library/constants";
import { useCurrentUserContext } from "../CurrentUserContext/currentUserContext";
import { ICurrentUser } from "../CurrentUserContext/currentUserContext.types";

export const RoleGuard = (props: IRoleGuardProps): JSX.Element => {
    const context: ICurrentUser = useCurrentUserContext();
    const navigate: NavigateFunction = useNavigate();

    useEffect((): void => {
        if (!context.isLoading) {
            if (context.isError || !context.currentUser || !props.acceptedRoles.includes(context.currentUser.Role)) {
                navigate(ACCESS_DENIED_NAVIGATION_PATH);
            }
        }
    }, [context, props.acceptedRoles]);

    if (context.isLoading || !context.currentUser) {
        return (
            <LoadingSpinner className={loadingScreenClassName} />
        );
    }

    return props.children;
};