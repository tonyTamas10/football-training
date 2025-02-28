import { ILegend, Legends } from "@fluentui/react-charting";
import { Toaster, useId, useToastController } from "@fluentui/react-components";
import { Fragment, useEffect, useState } from "react";
import { Chart, ChartWrapperOptions } from "react-google-charts";
import { ProjectStatus } from "../../Library/Enums/ProjectStatus";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { CHARTS_PAGE_TOASTER_ID, ERROR_TITLE, PROJECT_STATUS_CHART_TYPE, PROJECT_STATUS_DATA_HEADER, TOAST_POSITION } from "../../Library/constants";
import { DATAGRID_BACKGROUND_COLOR, TRANSPARENT_COLOR } from "../../Library/styleConstants";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { chartContainerClassName, colorList, PROJECT_STATUS_CHART_HEIGHT, projectStatusLegendClassName } from "./chartsProjectStatus.styles";

export const ChartsProjectStatus = (): JSX.Element => {
    const toasterId: string = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);
    const context: IServices = useServicesContext();

    const [projectsData, setProjectsData] = useState<(string | number)[][]>([PROJECT_STATUS_DATA_HEADER]);
    const [legend, setLegend] = useState<ILegend[]>([]);
    const [options, setOptions] = useState<Partial<ChartWrapperOptions>>({});

    const { data: projects, isLoading, error, isError } = useFetchQuery(context.projectsService.GetProjectStatusCount());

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

    useEffect((): void => {
        if (isLoading || !projects)
            return;

        setData(projects);
        setOptions({
            legend: 'none',
            backgroundColor: DATAGRID_BACKGROUND_COLOR,
            colors: colorList,
            pieSliceText: 'none'
        });
    }, [projects]);

    const setData = (projectList: Map<ProjectStatus, number>): void => {
        let dataPoints: (string | number)[][] = [PROJECT_STATUS_DATA_HEADER];
        let legend: ILegend[] = [];

        Object.entries(projectList).forEach(([key, value], index) => {
            dataPoints.push([key, value]);

            legend.push({
                title: key,
                color: colorList[index]
            });
        });

        setLegend(legend);
        setProjectsData(dataPoints);
    };

    const onSelectedLegendChange = (selectedLegends: string[]) => {
        if (selectedLegends.length === 0) {
            setOptions({ ...options, colors: colorList });
            return;
        }

        const changedColorList: string[] = [];
        projectsData.forEach((projectData: (string | number)[], index: number) => {
            if (index === 0)
                return;

            projectData[0] === selectedLegends[0] ? changedColorList.push(colorList[index - 1]) : changedColorList.push(TRANSPARENT_COLOR);
        });

        setOptions({ ...options, colors: changedColorList });
    };

    return (
        <Fragment>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={2000}
            />
            {isLoading
                ?
                <LoadingSpinner />
                :
                !isError && projectsData.length > 1 &&
                <div className={chartContainerClassName}>
                    <Chart
                        chartType={PROJECT_STATUS_CHART_TYPE}
                        data={projectsData}
                        options={options}
                        height={PROJECT_STATUS_CHART_HEIGHT}
                    />
                    <Legends
                        legends={legend}
                        className={projectStatusLegendClassName}
                        allowFocusOnLegends={false}
                        onChange={onSelectedLegendChange}
                    />
                </div>
            }
        </Fragment>
    );
}