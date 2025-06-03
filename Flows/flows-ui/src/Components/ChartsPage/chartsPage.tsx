import { SelectTabData, SelectTabEvent, Tab, TabList, TabValue } from "@fluentui/react-components";
import { useState } from "react";
import { TOP_SPEED_TAB_TITLE, TOP_SPEED_TAB_VALUE, TOTAL_DISTANCE_TAB_TITLE, TOTAL_DISTANCE_TAB_VALUE } from "../../Library/constants";
import { ChartTopSpeed } from "../ChartTopSpeed/chartTopSpeed";
import { chartPageClassName, tabListContainerClassName } from "./chartsPage.styles";
import { ChartTotalDistance } from "../ChartTotalDistance/chartTotalDistance";

export const ChartsPage = (): JSX.Element => {
    const [selectedValue, setSelectedValue] = useState<TabValue>(TOP_SPEED_TAB_TITLE);

    const onTabSelect = (_: SelectTabEvent, data: SelectTabData): void => {
        setSelectedValue(data.value);
    };

    const getChart = (): JSX.Element => {
        switch (selectedValue) {
            case TOP_SPEED_TAB_VALUE:
                return <ChartTopSpeed playerId={"D547D4E2-9666-4EAC-8AF6-10B6DB88FC6E"} />;
            case TOTAL_DISTANCE_TAB_VALUE:
                return <ChartTotalDistance playerId={"D547D4E2-9666-4EAC-8AF6-10B6DB88FC6E"} />;
            default:
                return <></>;
        }
    };

    return (
        <div className={chartPageClassName}>
            <div className={tabListContainerClassName}>
                <TabList selectedValue={selectedValue} onTabSelect={onTabSelect}>
                    <Tab value={TOP_SPEED_TAB_VALUE}>{TOP_SPEED_TAB_TITLE}</Tab>
                    <Tab value={TOTAL_DISTANCE_TAB_VALUE}>{TOTAL_DISTANCE_TAB_TITLE}</Tab>
                </TabList>
                {getChart()}
            </div>
        </div>
    );
};