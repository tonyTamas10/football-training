import { createBrowserRouter, RouteObject } from "react-router-dom";
import { ACCESS_DENIED_NAVIGATION_PATH, CHARTS_NAVIGATION_PATH, CLUSTER_CHART_NAVIGATION_PATH, PLAYER_INFO_NAVIGATION_PATH, PLAYERS_NAVIGATION_PATH, SCHEDULE_NAVIGATION_PATH, TRAININGS_NAVIGATION_PATH, USERS_NAVIGATION_PATH } from "../../Library/constants";
import { Role } from "../../Library/Enums/Role";
import { AccessDeniedPage } from "../AccessDeniedPage/accessDeniedPage";
import { ChartsPage } from "../ChartsPage/chartsPage";
import { PlayersPage } from "../PlayersPage/playersPage";
import { RoleGuard } from "../RoleGuard/roleGuard";
import { Root } from "../Root/root";
import { ScheduledTrainingDetails } from "../ScheduledTrainingDetails/scheduledTrainingDetails";
import { SchedulePage } from "../SchedulePage/schedulePage";
import { TrainingsPage } from "../Trainings/trainingsPage";
import { UsersPage } from "../UsersPage/usersPage";
import { ClusterChartPage } from "../ClusterChartPage/clusterChartPage";

const routes: RouteObject[] = [
    {
        path: "",
        element:
            <RoleGuard acceptedRoles={[Role.Administrator, Role.Coach, Role.StaffMember]}>
                <Root />
            </RoleGuard>,
        children: [
            {
                path: "/",
                element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.Coach, Role.StaffMember]}>
                        <SchedulePage />
                    </RoleGuard>,
            },
            {
                path: PLAYERS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.Coach, Role.StaffMember]}>
                        <PlayersPage />
                    </RoleGuard>
            },
            {
                path: TRAININGS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <TrainingsPage />
                    </RoleGuard>
            },
            {
                path: CHARTS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.Coach, Role.StaffMember]}>
                        <ChartsPage />
                    </RoleGuard>
            },
            {
                path: USERS_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <UsersPage />
                    </RoleGuard>
            },
            {
                path: SCHEDULE_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <SchedulePage />
                    </RoleGuard>
            },
            {
                path: `${SCHEDULE_NAVIGATION_PATH}/:trainingUid`, element:
                    <RoleGuard acceptedRoles={[Role.Administrator]}>
                        <ScheduledTrainingDetails />
                    </RoleGuard>
            },
            {
                path: CLUSTER_CHART_NAVIGATION_PATH, element:
                    <RoleGuard acceptedRoles={[Role.Administrator, Role.Coach, Role.StaffMember]}>
                        <ClusterChartPage />
                    </RoleGuard>
            }
        ]
    },
    {
        path: ACCESS_DENIED_NAVIGATION_PATH,
        element: <AccessDeniedPage />
    }
];

export const router = createBrowserRouter(routes);