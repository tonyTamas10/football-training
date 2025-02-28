import { SelectTabData, SelectTabEvent, Tab, TabList, TabValue } from "@fluentui/react-components";
import { useState } from "react";
import { PROJECT_PER_STAGE_TAB_TITLE, PROJECT_PER_STAGE_TAB_VALUE, PROJECT_STATUS_CHART_TITLE, USERS_PER_ROLE_TAB_TITLE, USERS_PER_ROLE_TAB_VALUE, MEMBERS_PER_PROJECT_TITLE, MEMBERS_PER_PROJECT_VALUE, PROJECTS_TIMELINE_STATUS_TAB_TITLE, PROJECTS_TIMELINE_STATUS_TAB_VALUE } from "../../Library/constants";
import { ChartsProjectsPerStage } from "../ChartProjectsPerStage/chartProjectsPerStage";
import { ChartMembersPerProject } from "../ChartMembersPerProject/chartMembersPerProject";
import { ChartsProjectStatus } from "../ChartsProjectStatus/chartsProjectStatus";
import { ChartUsersPerRole } from "../ChartUsersPerRole/chartUsersPerRole";
import { ChartProjectsTimelineStatus } from "../ChartProjectsTimelineStatus/chartProjectsTimelineStatus";
import { chartPageClassName, tabListContainerClassName } from "./chartsPage.styles";

export const ChartsPage = (): JSX.Element => {
    const [selectedValue, setSelectedValue] = useState<TabValue>(USERS_PER_ROLE_TAB_VALUE);
    
    const onTabSelect = (_: SelectTabEvent, data: SelectTabData): void => {
        setSelectedValue(data.value);
    };

    const getChart = (): JSX.Element => {
        switch (selectedValue) {
            case USERS_PER_ROLE_TAB_VALUE:
                return <ChartUsersPerRole />;
            case PROJECT_STATUS_CHART_TITLE:
                return <ChartsProjectStatus />
            case PROJECT_PER_STAGE_TAB_VALUE:
                return <ChartsProjectsPerStage />;
            case MEMBERS_PER_PROJECT_VALUE:
                return <ChartMembersPerProject />;
            case PROJECTS_TIMELINE_STATUS_TAB_VALUE:
                return <ChartProjectsTimelineStatus />;
            default:
                return <></>;
        }
    };

    return (
        <div className={chartPageClassName}>
            <div className={tabListContainerClassName}>
                <TabList selectedValue={selectedValue} onTabSelect={onTabSelect}>
                    <Tab value={USERS_PER_ROLE_TAB_VALUE}>{USERS_PER_ROLE_TAB_TITLE}</Tab>
                    <Tab value={PROJECT_STATUS_CHART_TITLE}>{PROJECT_STATUS_CHART_TITLE}</Tab>
                    <Tab value={MEMBERS_PER_PROJECT_VALUE}>{MEMBERS_PER_PROJECT_TITLE}</Tab>
                    <Tab value={PROJECT_PER_STAGE_TAB_VALUE}>{PROJECT_PER_STAGE_TAB_TITLE}</Tab>
                    <Tab value={PROJECTS_TIMELINE_STATUS_TAB_VALUE}>{PROJECTS_TIMELINE_STATUS_TAB_TITLE}</Tab>
                </TabList>
                {getChart()}
            </div>
        </div>
    );
};