import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger } from "@fluentui/react-components";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { DIALOG_MODAL_TYPE, DONE_BUTTON_TEXT } from "../../Library/constants";
import { PlayerMetric } from "../../Library/Enums/PlayerMetric";
import { DEFAULT_DIALOG_HEIGHT } from "../../Library/styleConstants";
import { MetricCard } from "../MetricCard/metricCard";
import { IPlayerTrainingResultsPopupProps } from "./playerTrainingResultsPopup.types";

export const PlayerTrainingResultsPopup = (props: IPlayerTrainingResultsPopupProps): JSX.Element => {

    const getMetricFromTrainingResults = (metricValue: string, metricName: string): JSX.Element => {
        return (
            <div key={metricName} className={popupContentItemClassName}>
                <MetricCard name={metricName} value={metricValue} />
            </div>
        );
    };

    if (!props.selectedPlayer || !props.playerTrainingResults) {
        return <></>;
    };

    return (
        <Dialog modalType={DIALOG_MODAL_TYPE} open={props.isOpen}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{`Player: ${props.selectedPlayer?.Name}`}</DialogTitle>
                    <DialogContent>
                        <div style={{ height: DEFAULT_DIALOG_HEIGHT }} className={popupContentContainerClassName}>
                            {getMetricFromTrainingResults(props.playerTrainingResults.TotalDistance!.toString(), PlayerMetric.TotalDistance)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.MaxSpeed!.toString(), PlayerMetric.MaxSpeed)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.AverageSpeed!.toString(), PlayerMetric.AverageSpeed)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.MaxHeartRate!.toString(), PlayerMetric.MaxHeartRate)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.AverageHeartRate!.toString(), PlayerMetric.AverageHeartRate)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.BodyTemperature!.toString(), PlayerMetric.BodyTemperature)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.CaloriesBurned!.toString(), PlayerMetric.CaloriesBurned)}
                            {getMetricFromTrainingResults(props.playerTrainingResults.Vo2Max!.toString(), PlayerMetric.VO2Max)}
                        </div>
                    </DialogContent>
                    <DialogActions>
                        <DialogTrigger>
                            <Button style={{ marginTop: '20px' }} appearance="primary" onClick={props.onClose}>{DONE_BUTTON_TEXT}</Button>
                        </DialogTrigger>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};