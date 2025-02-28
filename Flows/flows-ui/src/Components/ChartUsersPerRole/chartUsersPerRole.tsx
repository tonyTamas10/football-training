import { ChartHoverCard, DonutChart, IChartDataPoint, IChartProps } from "@fluentui/react-charting";
import { Toaster, useId, useToastController } from "@fluentui/react-components";
import { Fragment, useEffect, useMemo } from "react";
import { CHART_LEGEND_ADMINISTRATOR, CHART_LEGEND_PROJECT_MEMBER, CHART_LEGEND_PROJECT_OWNER, CHARTS_PAGE_TOASTER_ID, ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { CHART_HEIGHT, CHART_INNER_RADIUS, CHART_USERS_PER_ROLE_ADMINISTRATOR_COLOR, CHART_USERS_PER_ROLE_PROJECT_MEMBER_COLOR, CHART_USERS_PER_ROLE_PROJECT_OWNER_COLOR, CHART_WIDTH } from "../../Library/styleConstants";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { legendContainer, root } from "./chartUsersPerRole.styles";
import { ChartDataPointProps } from "./chartUsersPerRole.types";

export const ChartUsersPerRole = (): JSX.Element => {
    const toasterId: string = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context: IServices = useServicesContext();

    const { data, isLoading, error } = useFetchQuery(context.usersService.GetUsersPerRole());

    useEffect((): void => {
        if (!error)
            return;

        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [error.response!.data],
            dispatchToast: dispatchToast
        });
    }, [error]);

    const users = useMemo<IChartProps>((): IChartProps => {
        if (!data) {
            return { chartData: [] };
        }

        const totalNumberOfUsers: number = data.Administrator + data.ProjectOwner + data.ProjectMember;

        const administratorsPercentage: number = data.Administrator / (totalNumberOfUsers) * 100;
        const projectOwnersPercentage: number = data.ProjectOwner / (totalNumberOfUsers) * 100;
        const projectMembersPercentage: number = data.ProjectMember / (totalNumberOfUsers) * 100;

        const chartData: ChartDataPointProps[] = [
            {
                legend: CHART_LEGEND_ADMINISTRATOR,
                data: data.Administrator,
                color: CHART_USERS_PER_ROLE_ADMINISTRATOR_COLOR,
                yAxisCalloutData: `${data.Administrator} (${administratorsPercentage.toFixed(1)}%)`
            },
            {
                legend: CHART_LEGEND_PROJECT_OWNER,
                data: data.ProjectOwner,
                color: CHART_USERS_PER_ROLE_PROJECT_OWNER_COLOR,
                yAxisCalloutData: `${data.ProjectOwner} (${projectOwnersPercentage.toFixed(1)}%)`
            },
            {
                legend: CHART_LEGEND_PROJECT_MEMBER,
                data: data.ProjectMember,
                color: CHART_USERS_PER_ROLE_PROJECT_MEMBER_COLOR,
                yAxisCalloutData: `${data.ProjectMember} (${projectMembersPercentage.toFixed(1)}%)`
            }
        ].filter((point: IChartDataPoint): boolean => (point.data ?? 0) > 0);

        return { chartData };
    }, [data]);

    if (isLoading) {
        return <LoadingSpinner />;
    };

    return (
        <Fragment>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            <DonutChart
                data={users}
                width={CHART_WIDTH}
                height={CHART_HEIGHT}
                innerRadius={CHART_INNER_RADIUS}
                onRenderCalloutPerDataPoint={(props: IChartDataPoint | undefined) =>
                    props ?
                        <ChartHoverCard
                            XValue={props.xAxisCalloutData}
                            Legend={props.legend}
                            YValue={props.yAxisCalloutData}
                        />
                        : null
                }
                styles={{ root: root, legendContainer: legendContainer }}
            />
        </Fragment>
    );
};