import { createBrowserRouter, RouteObject } from "react-router-dom";
import { ACCESS_DENIED_NAVIGATION_PATH, CHARTS_NAVIGATION_PATH, FIELDS_NAVIGATION_PATH, PROJECT_INFO_NAVIGATION_PATH, PROJECTS_NAVIGATION_PATH, STAGES_NAVIGATION_PATH, USERS_NAVIGATION_PATH } from "../../Library/constants";
import { Role } from "../../Library/Enums/Role";
import { AccessDeniedPage } from "../AccessDeniedPage/accessDeniedPage";
import { ChartsPage } from "../ChartsPage/chartsPage";
import { EditProjectPage } from "../EditProjectPage/editProjectPage";
import { FieldsPage } from "../FieldsPage/fieldsPage";
import { LandingPage } from "../LandingPage/landingPage";
import { ProjectsPage } from "../ProjectsPage/projectsPage";
import { RoleGuard } from "../RoleGuard/roleGuard";
import { Root } from "../Root/root";
import { StagesPage } from "../Stage/stagesPage";
import { UsersPage } from "../UsersPage/usersPage";

const routes: RouteObject[] = [
    {
        path: "",
        element:
            <RoleGuard acceptedRoles={[Role.Administrator, Role.ProjectOwner, Role.ProjectMember]}>
                <Root />
            </RoleGuard>,
        children: [
            {
                path: "/",
                element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.ProjectOwner, Role.ProjectMember]}>
                        <LandingPage />
                    </RoleGuard>,
            },
            {
                path: PROJECTS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.ProjectOwner, Role.ProjectMember]}>
                        <ProjectsPage />
                    </RoleGuard>
            },
            {
                path: STAGES_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <StagesPage />
                    </RoleGuard>
            },
            {
                path: USERS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <UsersPage />
                    </RoleGuard>
            },
            {
                path: FIELDS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <FieldsPage />
                    </RoleGuard>
            },
            {
                path: `${PROJECTS_NAVIGATION_PATH}${PROJECT_INFO_NAVIGATION_PATH}/:projectUid`, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.ProjectOwner, Role.ProjectMember]}>
                        <EditProjectPage />
                    </RoleGuard>
            },
            {
                path: CHARTS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.ProjectOwner, Role.ProjectMember]}>
                        <ChartsPage />
                    </RoleGuard>
            },

        ]
    },
    {
        path: ACCESS_DENIED_NAVIGATION_PATH,
        element: <AccessDeniedPage />
    }
];

export const router = createBrowserRouter(routes);