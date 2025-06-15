import { SelectTabData, SelectTabEvent, Tab, TabList, TabValue } from "@fluentui/react-components";
import { useState } from "react";
import { AVERAGE_HEART_RATE_TAB_TITLE, AVERAGE_HEART_RATE_TAB_VALUE, BODY_TEMPERATURE_TAB_TITLE, BODY_TEMPERATURE_TAB_VALUE, CALORIES_BURNED_TAB_TITLE, CALORIES_BURNED_TAB_VALUE, MAX_HEART_RATE_TAB_TITLE, MAX_HEART_RATE_TAB_VALUE, TOP_SPEED_TAB_TITLE, TOP_SPEED_TAB_VALUE, TOTAL_DISTANCE_TAB_TITLE, TOTAL_DISTANCE_TAB_VALUE, VO2_MAX_TAB_TITLE, VO2_MAX_TAB_VALUE } from "../../Library/constants";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ClusterChart } from "../ClusterChart/clusterChart";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { chartPageClassName, tabListContainerClassName } from "./clusterChartPage.styles";

export const ClusterChartPage = (): JSX.Element => {
    const context: IServices = useServicesContext();

    const [selectedValue, setSelectedValue] = useState<TabValue>(TOP_SPEED_TAB_VALUE);

    const { data: players, isLoading: arePlayersLoading } = useFetchQuery(context.playersService.GetAll());

    const onTabSelect = (_: SelectTabEvent, data: SelectTabData): void => {
        setSelectedValue(data.value);
    };

    const getChart = (): JSX.Element => {
        if (arePlayersLoading) {
            return <LoadingSpinner />;
        }

        switch (selectedValue) {
            case TOP_SPEED_TAB_VALUE:
                return <ClusterChart metricKey={"MaxSpeed"} metricLabel={TOP_SPEED_TAB_TITLE} />;
            case TOTAL_DISTANCE_TAB_VALUE:
                return <ClusterChart metricKey={"TotalDistance"} metricLabel={TOTAL_DISTANCE_TAB_TITLE} />;
            case MAX_HEART_RATE_TAB_VALUE:
                return <ClusterChart metricKey={"MaxHeartRate"} metricLabel={MAX_HEART_RATE_TAB_TITLE} />;
            case AVERAGE_HEART_RATE_TAB_VALUE:
                return <ClusterChart metricKey={"AverageHeartRate"} metricLabel={AVERAGE_HEART_RATE_TAB_TITLE} />;
            case BODY_TEMPERATURE_TAB_VALUE:
                return <ClusterChart metricKey={"BodyTemperature"} metricLabel={BODY_TEMPERATURE_TAB_TITLE} />;
            case CALORIES_BURNED_TAB_VALUE:
                return <ClusterChart metricKey={"CaloriesBurned"} metricLabel={CALORIES_BURNED_TAB_TITLE} />;
            case VO2_MAX_TAB_VALUE:
                return <ClusterChart metricKey={"Vo2Max"} metricLabel={VO2_MAX_TAB_TITLE} />;
            default:
                return <></>;
        }
    };

    if (arePlayersLoading) {
        return <LoadingSpinner />;
    };

    return (
        <div className={chartPageClassName}>
            <div className={tabListContainerClassName}>
                <TabList selectedValue={selectedValue} onTabSelect={onTabSelect}>
                    <Tab value={TOP_SPEED_TAB_VALUE}>{TOP_SPEED_TAB_TITLE}</Tab>
                    <Tab value={TOTAL_DISTANCE_TAB_VALUE}>{TOTAL_DISTANCE_TAB_TITLE}</Tab>
                    <Tab value={MAX_HEART_RATE_TAB_VALUE}>{MAX_HEART_RATE_TAB_TITLE}</Tab>
                    <Tab value={AVERAGE_HEART_RATE_TAB_VALUE}>{AVERAGE_HEART_RATE_TAB_TITLE}</Tab>
                    <Tab value={BODY_TEMPERATURE_TAB_VALUE}>{BODY_TEMPERATURE_TAB_TITLE}</Tab>
                    <Tab value={CALORIES_BURNED_TAB_VALUE}>{CALORIES_BURNED_TAB_TITLE}</Tab>
                    <Tab value={VO2_MAX_TAB_VALUE}>{VO2_MAX_TAB_TITLE}</Tab>
                </TabList>
                {getChart()}
            </div>
        </div>
    );
};