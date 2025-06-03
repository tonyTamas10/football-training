import { IChartDataPoint, IChartProps, LineChart } from "@fluentui/react-charting";
import { Toaster, useToastController } from "@fluentui/react-components";
import { useId } from "@fluentui/react-hooks";
import { Fragment, useEffect } from "react";
import { ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";

const CHARTS_PAGE_TOASTER_ID = "ChartTotalDistanceLast7Days_Toaster";

const CHART_WIDTH = 1000;
const CHART_HEIGHT = 300;
const CHART_LINE_COLOR = "#0078D4";

const lineChartRootStyle = {
    root: {
        margin: "0 auto",
        maxWidth: CHART_WIDTH
    }
};

interface IChartMetricsProps {
    playerId: string;
}

export const ChartTotalDistance = ({ playerId }: IChartMetricsProps): JSX.Element => {
    const toasterId = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const services = useServicesContext();

    const { data: trainingResultsData, isLoading, error } = useFetchQuery<ITrainingResults[]>(services.playerTrainingResultsService.GetByPlayerUid(playerId));

    useEffect((): void => {
        if (!error) return;

        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [error.response!.data],
            dispatchToast: dispatchToast
        });
    }, [error]);

    const getChartProps = (): IChartProps => {
        if (!trainingResultsData)
            return { chartData: [] };

        const points = [
            {
                data: trainingResultsData
                    .sort((a, b) => {
                        return Date.parse(a.StartTime.toLocaleString()) - Date.parse(b.StartTime.toLocaleString());
                    })
                    .map((trainingResults: ITrainingResults) => ({
                        x: new Date(trainingResults.StartTime),
                        y: trainingResults.TotalDistance!,
                        xAxisCalloutData: new Date(trainingResults.StartTime.toLocaleString()).toLocaleDateString()
                    })),
                legend: "Total Distance",
                lineOptions: {
                    lineBorderWidth: "4",
                },
                color: CHART_LINE_COLOR,
            },
        ];

        return {
            chartTitle: "Total Distance Last 7 Days",
            lineChartData: points
        };
    };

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
            <LineChart
                data={getChartProps()}
                width={CHART_WIDTH}
                height={CHART_HEIGHT}
                styles={lineChartRootStyle}
                yMaxValue={15000}
            />
        </Fragment>
    );
};
