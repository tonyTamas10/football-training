import { IVerticalBarChartDataPoint, VerticalBarChart } from '@fluentui/react-charting';
import { Dropdown, Option, OptionOnSelectData, SelectionEvents, Toaster, useId, useToastController } from '@fluentui/react-components';
import { Fragment, useEffect, useState } from 'react';
import { CHART_MEMBERS_PER_PROJECT_DROPDOWN_PLACEHOLDER, CHART_MEMBERS_PER_PROJECT_TOASTER_ID, ERROR_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from '../../Library/constants';
import { ToastIntentValues } from '../../Library/Enums/ToastIntentValues';
import { colorPalette } from '../../Library/styleConstants';
import { notifyMessage } from '../../Library/Utils/toastMessageUtils';
import { IProject } from '../../Models/IProject';
import { useFetchQuery } from '../../Services/Hooks/hooks';
import { useServicesContext } from '../../Services/ServicesContext/servicesContext';
import { IServices } from '../../Services/ServicesContext/servicesContext.types';
import { LoadingSpinner } from '../LoadingSpinner/loadingSpinner';
import { barWidthStyle, chartStyles, chartVerticalBarClassName, classStyle, dropDownStyle, marginsStyle, optionText, rootStyle, truncatedText, xAxisPaddingStyle } from "./chartMembersPerProject.styles";

const generateChartDataFromProjects = (projectsResult: IProject[]): IVerticalBarChartDataPoint[] => {
    return projectsResult
        .map((project: IProject, index: number): IVerticalBarChartDataPoint => {
            const memberCount: number = project.Members ? project.Members.length : 0;
            return {
                x: project.Name,
                y: memberCount,
                color: getColor(index)
            };
        });
};

const getColor = (index: number): string => {
    return colorPalette[(index) % colorPalette.length];
};

export const ChartMembersPerProject = (): JSX.Element => {
    const toasterId: string = useId(CHART_MEMBERS_PER_PROJECT_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context: IServices = useServicesContext();

    const { data : projects = [], isLoading, error } = useFetchQuery(context.projectsService.GetAll());

    const [selectedProjects, setSelectedProjects] = useState<IProject[]>([]);
    const [selectedValues, setSelectedValues] = useState<string[]>([]);
    const [allChartData, setAllChartData] = useState<IVerticalBarChartDataPoint[]>([]);

    useEffect((): void => {
        if (!error)
            return;

        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [error.message],
            dispatchToast: dispatchToast
        });
    }, [error]);

    useEffect((): void => {
        if (!projects)
            return;

        const allChartData: IVerticalBarChartDataPoint[] = generateChartDataFromProjects(projects);
        setAllChartData(allChartData);
    }, [projects]);

    const filteredData: IVerticalBarChartDataPoint[] = allChartData.filter((project: IVerticalBarChartDataPoint): boolean =>
        selectedProjects.some((selectedProject: IProject): boolean => selectedProject.Name === project.x)
    );

    const onProjectsChange = (selectedOption: string): void => {
        if (!selectedOption)
            return;

        const selectedProject: IProject | undefined = projects.find((project: IProject): boolean => project.Name === selectedOption);
        if (selectedProject) {
            setSelectedProjects((prevProjects: IProject[]): IProject[] =>
                prevProjects.some((project: IProject): boolean => project.Name === selectedProject.Name)
                    ? prevProjects.filter((project: IProject): boolean => project.Name !== selectedProject.Name)
                    : [...prevProjects, selectedProject]
            );
        }

        setSelectedValues((prevValues: string[]): string[] =>
            prevValues.includes(selectedOption)
                ? prevValues.filter((value: string): boolean => value !== selectedOption)
                : [...prevValues, selectedOption]
        );
    };

    const checkSelectedValues = (selectedValues: string[]): JSX.Element | undefined => {
        if (selectedValues.length === 0)
            return undefined;

        return <span className={truncatedText}>{selectedValues.join(", ")}</span>;
    };

    return (
        <Fragment>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            {isLoading
                ? <LoadingSpinner />
                : <div className={classStyle}>
                    <Dropdown className={dropDownStyle}
                        placeholder={CHART_MEMBERS_PER_PROJECT_DROPDOWN_PLACEHOLDER}
                        onOptionSelect={(_: SelectionEvents, data: OptionOnSelectData): void => {
                            onProjectsChange(data.optionValue!);
                        }}
                        multiselect={true}
                        clearable={true}
                        selectedOptions={selectedValues}
                        button={checkSelectedValues(selectedValues)}
                    >
                        {projects.map(
                            (project: IProject): JSX.Element => (
                                <Option key={project.Name} text={project.Name}>
                                    <span className={optionText}>{project.Name}</span>
                                </Option>
                            )
                        )}
                    </Dropdown>
                    {filteredData.length > 0
                        ? <div className={rootStyle}>
                            <VerticalBarChart
                                data={filteredData}
                                hideLegend={true}
                                hideTooltip={false}
                                roundCorners={true}
                                barWidth={barWidthStyle}
                                xAxisInnerPadding={xAxisPaddingStyle}
                                xAxisOuterPadding={xAxisPaddingStyle}
                                className={chartVerticalBarClassName}
                                styles={chartStyles}
                                margins={marginsStyle}
                                showXAxisLablesTooltip={true}
                                noOfCharsToTruncate={12}
                            />
                        </div>
                        : null
                    }
                </div>
            }
        </Fragment>
    );
};