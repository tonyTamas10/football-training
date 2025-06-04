import { AreaChart, IChartProps } from "@fluentui/react-charting";
import { Toaster, useToastController } from "@fluentui/react-components";
import { useId } from "@fluentui/react-hooks";
import { Fragment, useEffect } from "react";
import { ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { CHART_HEIGHT, CHART_WIDTH, lineChartRootStyle } from "../../Library/styleConstants";
import { IChartMetricsProps } from "../../Library/types";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";

const CHARTS_PAGE_TOASTER_ID = "ChartAverageHeartRate_Toaster";

export const ChartAverageHeartRate = (props: IChartMetricsProps): JSX.Element => {
    const toasterId = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const services = useServicesContext();

    const { data: trainingResultsData, isLoading, error } = useFetchQuery<ITrainingResults[]>(services.playerTrainingResultsService.GetByPlayerUid(props.playerId));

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
                        y: trainingResults.AverageHeartRate!,
                        xAxisCalloutData: new Date(trainingResults.StartTime.toLocaleString()).toLocaleDateString("ro-RO")
                    })),
                legend: "Average Heart Rate",
                lineOptions: {
                    lineBorderWidth: "4",
                }
            },
        ];

        return {
            chartTitle: "Average Heart Rate Last 7 Days",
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
            <AreaChart
                data={getChartProps()}
                width={CHART_WIDTH}
                height={CHART_HEIGHT}
                styles={lineChartRootStyle}
                yMaxValue={220}
            />
        </Fragment>
    );
};