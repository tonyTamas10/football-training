import { Dropdown, Option, OptionOnSelectData, SelectionEvents, Toaster, useId, useToastController } from "@fluentui/react-components";
import { Fragment } from "react/jsx-runtime";
import { CHART_COLUMN_DATE_TYPE, CHART_COLUMN_STRING_TYPE, CHART_END_DATE_COLUMN_ID, CHART_NAME_COLUMN_ID, CHART_PROJECTS_TIMELINE_PLACEHOLDER, CHART_READY_EVENTNAME, CHART_START_DATE_COLUMN_ID, CHARTS_PAGE_TOASTER_ID, ERROR_TITLE, PROJECT_TIMELINE_CHART_TYPE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useCallback, useEffect, useMemo, useState } from "react";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import Chart from "react-google-charts";
import { IProject } from "../../Models/IProject";
import { chartBarsClassName, dropdownClassName, dropdownContainerClassName, optionTextClassName, truncatedTextClassName  } from "./chartProjectsTimelineStatus.styles";
import { CHART_CONTAINER_COLOR, CHART_HEIGHT, CHART_ODD_ROWS_COLOR, CHART_ROWS_BACKGROUND_COLOR, CHART_ROWS_STROKES_COLOR, colorPalette } from "../../Library/styleConstants";
import { IChartColumn } from "./chartProjectsTimelineStatus.types";

export const ChartProjectsTimelineStatus = (): JSX.Element => {
    const toasterId: string = useId(CHARTS_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context: IServices = useServicesContext();

    const [selectedProjects, setSelectedProjects] = useState<IProject[]>([]);
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const [projects, setProjects] = useState<IProject[]>([]);
    const [rows, setRows] = useState<any[]>([]);
    const [earlyDate, setEarlyDate] = useState<Date>(new Date());
    const [lateDate, setLateDate] = useState<Date>(new Date());

    const { data = [], isLoading, error } = useFetchQuery(context.projectsService.GetAll());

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
        selectedProjects.sort((first: IProject, second: IProject): number => first.Name.localeCompare(second.Name));
        setProjects(selectedProjects);

        if (selectedProjects.length === 0)
            return;

        const earliestProject: IProject = selectedProjects.reduce((earliest: IProject, current: IProject): IProject => {
            return new Date(current.StartDate) < new Date(earliest.StartDate) ? current : earliest;
        });
        const latestProject: IProject = selectedProjects.reduce((latest: IProject, current: IProject): IProject => {
            return new Date(current.EndDate) > new Date(latest.EndDate) ? current : latest;
        });

        const earlyDate: Date = new Date(earliestProject.StartDate);
        earlyDate.setDate(earlyDate.getDate() - 5);

        const lateDate: Date = new Date(latestProject.EndDate);
        lateDate.setDate(lateDate.getDate() + 5);

        setEarlyDate(earlyDate);
        setLateDate(lateDate);
    }, [selectedProjects]);

    useEffect((): void => {
        if (!projects)
            return;

        setRows(projects.map((project: IProject): any[] => {
            return [
                project.Name,
                new Date(project.StartDate),
                new Date(project.EndDate)
            ];
        }));
    }, [projects]);

    const applyStyles = useCallback((): void => {
        const strokes = document.querySelectorAll("path[stroke]");
        strokes.forEach((path: Element): void => {
            path.setAttribute("stroke", CHART_ROWS_STROKES_COLOR);
        });

        document.querySelector(`rect[stroke="${CHART_CONTAINER_COLOR}"]`)?.setAttribute("stroke", "none");

        document.querySelectorAll(`rect[fill="${CHART_ROWS_STROKES_COLOR}"]`).forEach(rect => rect.setAttribute("fill", CHART_ROWS_BACKGROUND_COLOR));
        document.querySelectorAll(`rect[fill="${CHART_ODD_ROWS_COLOR}"]`).forEach(rect => rect.setAttribute("fill", CHART_ROWS_BACKGROUND_COLOR));
    }, []);

    const chartData = useMemo((): any[] => {
        const columns: IChartColumn[] = [
            { type: CHART_COLUMN_STRING_TYPE, id: CHART_NAME_COLUMN_ID },
            { type: CHART_COLUMN_DATE_TYPE, id: CHART_START_DATE_COLUMN_ID },
            { type: CHART_COLUMN_DATE_TYPE, id: CHART_END_DATE_COLUMN_ID }
        ];

        return [ columns, ...rows ];
    }, [rows]);

    if (isLoading) {
        return <LoadingSpinner />;
    };

    const onProjectsChange = (selectedOption: string[]): void => {
        if (!selectedOption)
            return;

        const [selectedValue, selectedText]: string[] = selectedOption;

        const selectedProject: IProject | undefined = data.find((project: IProject): boolean => project.ProjectUid === selectedValue);
        if (selectedProject) {
            setSelectedProjects((prevSelectedProjects: IProject[]): IProject[] => {
                return prevSelectedProjects.some((project: IProject): boolean => project.Name === selectedProject.Name)
                    ? [...prevSelectedProjects.filter((project: IProject): boolean => project.Name !== selectedProject.Name)]
                    : [...prevSelectedProjects, selectedProject];
            });
        }

        setSelectedValues((prevValues: string[]): string[] =>
            prevValues.includes(selectedText)
                ? prevValues.filter((value: string): boolean => value !== selectedText)
                : [...prevValues, selectedText]
        );
    };

    const checkSelectedValues = (selectedValues: string[]): JSX.Element | undefined => {
        if (selectedValues.length === 0)
            return undefined;

        return <span className={truncatedTextClassName}>{selectedValues.join(", ")}</span>;
    };

    return (
        <Fragment>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            <Dropdown className={dropdownClassName}
                placeholder={CHART_PROJECTS_TIMELINE_PLACEHOLDER}
                multiselect
                button={checkSelectedValues(selectedValues)}
                onOptionSelect={(_: SelectionEvents, data: OptionOnSelectData): void => {
                    onProjectsChange([data.optionValue!, data.optionText!]);
                }}
            >
                {data.map(
                    (project: IProject): JSX.Element => (
                        <Option key={project.ProjectUid} text={project.Name} value={project.ProjectUid}>
                            <span className={optionTextClassName}>{project.Name}</span>
                        </Option>
                    )
                )}
            </Dropdown>
            <div className={dropdownContainerClassName}>
                {chartData.length !== 1 &&
                    <Chart
                        chartType={PROJECT_TIMELINE_CHART_TYPE}
                        data={chartData}
                        height={CHART_HEIGHT}
                        className={chartBarsClassName}
                        options={{
                            colors: colorPalette,
                            hAxis: {
                                minValue: new Date(earlyDate),
                                maxValue: new Date(lateDate)
                            }
                        }}
                        chartEvents={[
                            {
                                eventName: CHART_READY_EVENTNAME,
                                callback: applyStyles
                            }
                        ]}
                    />
                }
            </div>
        </Fragment>
    );
};