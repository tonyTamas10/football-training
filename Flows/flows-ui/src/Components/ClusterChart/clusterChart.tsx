import { IChartProps, IScatterChartDataPoint, IScatterChartPoints, ScatterChart } from "@fluentui/react-charting";
import { Toaster, useToastController } from "@fluentui/react-components";
import { useId } from "@fluentui/react-hooks";
import { Fragment, useEffect } from "react";
import { ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { CHART_HEIGHT, CHART_WIDTH, lineChartRootStyle } from "../../Library/styleConstants";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IMetricClusterPoint } from "../../Models/IMetricClusterPoint";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { IClusterChartProps } from "./clusterChart.types";

const CHARTS_PAGE_TOASTER_ID = "ClusterChart_Toaster";
const CLUSTER_COLORS = ["#0078D4", "#107C10", "#D83B01", "#FF8C00", "#5C2D91"];

export const ClusterChart = ({ metricKey, metricLabel }: IClusterChartProps): JSX.Element => {
    const toasterId = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);
    const services = useServicesContext();

    const { data: points, isLoading, error } = useFetchQuery<IMetricClusterPoint[]>(services.playerTrainingResultsService.GetMetricCluster(metricKey));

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
        if (!points || points.length === 0) {
            return { scatterChartData: [] };
        }

        const groups = new Map<number, IMetricClusterPoint[]>();
        points!.forEach(pt => {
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
                    x: pt.Value!,
                    y: pt.Value!,
                    xAxisCalloutData: pt.PlayerName,
                    yAxisCalloutData: `${metricLabel}: ${pt.Value!.toFixed(2)}`,
                    markerSize: 50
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
            data: Array.from(groups.entries()).map(([clusterId, pts]) => {
                const centroid = pts[0].Centroid!;
                return {
                    x: centroid,
                    y: centroid,
                    xAxisCalloutData: `Centroid ${clusterId}`,
                    yAxisCalloutData: `${metricLabel} centroid: ${centroid.toFixed(2)}`,
                    markerSize: 70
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
            />
        </Fragment>
    );
};
