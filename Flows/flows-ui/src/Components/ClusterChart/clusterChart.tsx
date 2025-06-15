import { IChartProps, IScatterChartDataPoint, IScatterChartPoints, ScatterChart } from "@fluentui/react-charting";
import { Toaster, useToastController } from "@fluentui/react-components";
import { useId } from "@fluentui/react-hooks";
import { Fragment, useEffect } from "react";
import { ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { CHART_HEIGHT, CHART_WIDTH, lineChartRootStyle } from "../../Library/styleConstants";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { IClusterChartProps } from "./clusterChart.types";
import { IMetricClusterPoint, IPlayerPoints } from "../../Models/IMetricClusterPoint";

const CHARTS_PAGE_TOASTER_ID = "ClusterChart_Toaster";
const CLUSTER_COLORS = ["#0078D4", "#107C10", "#D83B01", "#FF8C00", "#5C2D91"];

export const ClusterChart = ({ metricKey, metricLabel }: IClusterChartProps): JSX.Element => {
    const toasterId = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);
    const services = useServicesContext();

    const { data: points, isLoading, error } = useFetchQuery<IMetricClusterPoint>(services.playerTrainingResultsService.GetMetricCluster(metricKey));

    useEffect(() => {
        if (!error)
            return;

        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [error.response!.data],
            dispatchToast
        });
    }, [error]);

    const getChartProps = (): IChartProps => {
        if (!points || points.PlayerPoints.length === 0) {
            return { scatterChartData: [] };
        }

        const groups = new Map<number, IPlayerPoints[]>();
        points.PlayerPoints.forEach(pt => {
            const cid = pt.ClusterId;
            if (!groups.has(cid)) {
                groups.set(cid, []);
            }
            groups.get(cid)!.push(pt);
        });

        const scatterChartData: IScatterChartPoints[] = Array.from(groups.entries()).map(
            ([clusterId, pts]) => {
                const color = CLUSTER_COLORS[clusterId % CLUSTER_COLORS.length];
                const data: IScatterChartDataPoint[] = pts.map(pt => ({
                    x: pt.X_Component!,
                    y: pt.Y_Component!,
                    xAxisCalloutData: pt.PlayerName,
                    markerSize: 10
                }));
                return {
                    legend: `Cluster ${clusterId}`,
                    data,
                    color
                };
            }
        );
        const centroidSeries: IScatterChartPoints = {
            legend: "Centroid",
            data: Array.from(points.Centroids.entries()).map(([clusterId, pts]) => {
                const centroid = pts;
                return {
                    x: centroid[0],
                    y: centroid[1],
                    xAxisCalloutData: `Centroid ${clusterId}`,
                    markerSize: 30
                };
            }),
            color: "#4f52b2"
        };

        return {
            chartTitle: `${metricLabel} Clusters`,
            scatterChartData: [...scatterChartData, centroidSeries]
        };
    };

    if (isLoading) {
        return <LoadingSpinner />;
    }

    return (
        <Fragment>
            <Toaster toasterId={toasterId} position={TOAST_POSITION} timeout={TOAST_TIMEOUT_VALUE} />
            <ScatterChart
                data={getChartProps()}
                width={CHART_WIDTH}
                height={CHART_HEIGHT}
                styles={lineChartRootStyle}
                yMinValue={-10}
            />
        </Fragment>
    );
};
