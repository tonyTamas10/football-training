import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger } from "@fluentui/react-components";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { DIALOG_MODAL_TYPE, DONE_BUTTON_TEXT } from "../../Library/constants";
import { PlayerMetric } from "../../Library/Enums/PlayerMetric";
import { DEFAULT_DIALOG_HEIGHT } from "../../Library/styleConstants";
import { MetricCard } from "../MetricCard/metricCard";
import { IPlayerTrainingResultsPopupProps } from "./playerTrainingResultsPopup.types";

export const PlayerTrainingResultsPopup = (props: IPlayerTrainingResultsPopupProps): JSX.Element => {

    const getMetricFromTrainingResults = (metricValue: string, metricName: string, metricDescription: string): JSX.Element => {
        return (
            <div key={metricName} className={popupContentItemClassName}>
                <MetricCard name={metricName} value={metricValue} description={metricDescription} />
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
                            {getMetricFromTrainingResults(props.playerTrainingResults.TotalDistance!.toString(), PlayerMetric.TotalDistance, "Total distance covered during the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.MaxSpeed!.toString(), PlayerMetric.MaxSpeed, "Maximum speed achieved during the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.AverageSpeed!.toString(), PlayerMetric.AverageSpeed, "Average speed maintained throughout the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.MaxHeartRate!.toString(), PlayerMetric.MaxHeartRate, "Maximum heart rate recorded during the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.AverageHeartRate!.toString(), PlayerMetric.AverageHeartRate, "Average heart rate maintained throughout the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.BodyTemperature!.toString(), PlayerMetric.BodyTemperature, "Body temperature recorded during the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.CaloriesBurned!.toString(), PlayerMetric.CaloriesBurned, "Total calories burned during the training session.")}
                            {getMetricFromTrainingResults(props.playerTrainingResults.Vo2Max!.toString(), PlayerMetric.VO2Max, "Maximum oxygen uptake during the training session.")}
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