import { Combobox, Option, OptionOnSelectData, SelectionEvents, SelectTabData, SelectTabEvent, Tab, TabList, TabValue } from "@fluentui/react-components";
import React, { useState } from "react";
import { AVERAGE_HEART_RATE_TAB_TITLE, AVERAGE_HEART_RATE_TAB_VALUE, BODY_TEMPERATURE_TAB_TITLE, BODY_TEMPERATURE_TAB_VALUE, CALORIES_BURNED_TAB_TITLE, CALORIES_BURNED_TAB_VALUE, MAX_HEART_RATE_TAB_TITLE, MAX_HEART_RATE_TAB_VALUE, TOP_SPEED_TAB_TITLE, TOP_SPEED_TAB_VALUE, TOTAL_DISTANCE_TAB_TITLE, TOTAL_DISTANCE_TAB_VALUE, VO2_MAX_TAB_TITLE, VO2_MAX_TAB_VALUE } from "../../Library/constants";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ChartTopSpeed } from "../ChartTopSpeed/chartTopSpeed";
import { ChartTotalDistance } from "../ChartTotalDistance/chartTotalDistance";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { chartPageClassName, comboboxContainerClassName, tabListContainerClassName } from "./chartsPage.styles";
import { ChartMaxHeartRate } from "../ChartMaxHeartRate/chartMaxHeartRate";
import { ChartAverageHeartRate } from "../ChartAverageHeartRate/chartAverageHeartRate";
import { ChartBodyTemperature } from "../ChartBodyTemperature/chartBodyTemperature";
import { ChartCaloriesBurned } from "../ChartCaloriesBurned/chartCaloriesBurned";
import { ChartVO2Max } from "../ChartVO2Max/chartVO2Max";

export const ChartsPage = (): JSX.Element => {
    const context: IServices = useServicesContext();

    const [selectedValue, setSelectedValue] = useState<TabValue>(TOP_SPEED_TAB_VALUE);
    const [selectedPlayerUid, setSelectedPlayerUid] = useState<string>("");

    const { data: players, isLoading: arePlayersLoading } = useFetchQuery(context.playersService.GetAll());

    React.useEffect(() => {
        if (players && players.length > 0) {
            setSelectedPlayerUid(players[0].PlayerUid);
        }
    }, [players]);

    const playerOptions = (players ?? []).map(player => ({
        key: player.PlayerUid,
        text: player.Name
    }));

    const onPlayerSelect = (_: SelectionEvents, data: OptionOnSelectData): void => {
        if (!data.optionValue)
            return;

        setSelectedPlayerUid(data.optionValue);
    };

    const onTabSelect = (_: SelectTabEvent, data: SelectTabData): void => {
        setSelectedValue(data.value);
    };

    const getChart = (): JSX.Element => {
        if (!selectedPlayerUid) {
            return <LoadingSpinner />;
        }

        switch (selectedValue) {
            case TOP_SPEED_TAB_VALUE:
                return <ChartTopSpeed playerId={selectedPlayerUid} />;
            case TOTAL_DISTANCE_TAB_VALUE:
                return <ChartTotalDistance playerId={selectedPlayerUid} />;
            case MAX_HEART_RATE_TAB_VALUE:
                return <ChartMaxHeartRate playerId={selectedPlayerUid} />;
            case AVERAGE_HEART_RATE_TAB_VALUE:
                return <ChartAverageHeartRate playerId={selectedPlayerUid} />;
            case BODY_TEMPERATURE_TAB_VALUE:
                return <ChartBodyTemperature playerId={selectedPlayerUid} />;
            case CALORIES_BURNED_TAB_VALUE:
                return <ChartCaloriesBurned playerId={selectedPlayerUid} />;
            case VO2_MAX_TAB_VALUE:
                return <ChartVO2Max playerId={selectedPlayerUid} />;
            default:
                return <></>;
        }
    };

    const onInput = (event: React.ChangeEvent<HTMLInputElement>): void => {
        const inputValue = event.target.value.toLowerCase();
        const filteredOptions = playerOptions.filter(option => option.text.toLowerCase().includes(inputValue));
        setSelectedPlayerUid(filteredOptions.length > 0 ? filteredOptions[0].key : "");
    };

    if (arePlayersLoading) {
        return <LoadingSpinner />;
    };

    return (
        <div className={chartPageClassName}>
            <div className={comboboxContainerClassName}>
                <Combobox
                    id="player-combobox"
                    placeholder="Select a player"
                    selectedOptions={[selectedPlayerUid]}
                    value={playerOptions.find(option => option.key === selectedPlayerUid)?.text ?? ""}
                    onOptionSelect={onPlayerSelect}
                    onInput={onInput}
                    style={{ width: 200 }}
                >
                    {playerOptions.map(option => (
                        <Option key={option.key} value={option.key}>
                            {option.text}
                        </Option>
                    ))}
                </Combobox>
            </div>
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