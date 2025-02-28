import { IVerticalBarChartDataPoint, VerticalBarChart } from '@fluentui/react-charting';
import { Toaster, useId, useToastController } from '@fluentui/react-components';
import { Fragment, useEffect } from 'react';
import { BAR_WIDTH_VALUE, CHART_MARGINS_VALUE, CHART_PROJECTS_PER_STAGES_TOASTER_ID, ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE, X_AXIS_INNER_PADDING_VALUE, X_AXIS_OUTER_PADDING_VALUE } from '../../Library/constants';
import { ToastIntentValues } from '../../Library/Enums/ToastIntentValues';
import { colorPalette } from '../../Library/styleConstants';
import { notifyMessage } from '../../Library/Utils/toastMessageUtils';
import { useFetchQuery } from '../../Services/Hooks/hooks';
import { useServicesContext } from '../../Services/ServicesContext/servicesContext';
import { LoadingSpinner } from '../LoadingSpinner/loadingSpinner';
import { chartClassName, chartStyles, chartVerticalBarClassName } from './chartProjectsPerStages.styles';
import { ProjectsPerStage } from './chartProjectsPerStages.types';

export const ChartsProjectsPerStage = () => {
    const toasterId: string = useId(CHART_PROJECTS_PER_STAGES_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context = useServicesContext();

    const { data: projectsPerStage = [], isLoading, error, } = useFetchQuery<ProjectsPerStage>(context.projectsService.GetProjectsPerStage());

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

    const projectsData: IVerticalBarChartDataPoint[] = Object.entries(projectsPerStage).map(([stageGuid, count]: [string, number], index: number): IVerticalBarChartDataPoint => ({
        x: stageGuid,
        y: count,
        color: colorPalette[index % colorPalette.length]
    }));

    return (
        <Fragment>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            {isLoading ?
                <LoadingSpinner />
                :
                <div className={chartClassName}>
                    <VerticalBarChart
                        data={projectsData}
                        hideLegend={true}
                        hideTooltip={false}
                        roundCorners={true}
                        barWidth={BAR_WIDTH_VALUE}
                        xAxisInnerPadding={X_AXIS_INNER_PADDING_VALUE}
                        xAxisOuterPadding={X_AXIS_OUTER_PADDING_VALUE}
                        className={chartVerticalBarClassName}
                        styles={chartStyles}
                        margins={{ bottom: CHART_MARGINS_VALUE }}
                        showXAxisLablesTooltip={true}
                        noOfCharsToTruncate={12}
                    />
                </div>
            }
        </Fragment>
    );
};