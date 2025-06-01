import { Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle } from "@fluentui/react-components";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { DIALOG_MODAL_TYPE } from "../../Library/constants";
import { DEFAULT_DIALOG_HEIGHT } from "../../Library/styleConstants";
import { MetricCard } from "../MetricCard/metricCard";
import { IPlayerTrainingResultsPopupProps } from "./playerTrainingResultsPopup.types";

export const PlayerTrainingResultsPopup = (props: IPlayerTrainingResultsPopupProps): JSX.Element => {

    const getMetricsFromTrainingResults = (): JSX.Element[] => {
        return Object.getOwnPropertyNames(props.playerTrainingResults).map((metricName: string) => {
            
            const metricNameFormatted: string = metricName.replace(/(?!^)([A-Z])/g, ' $1');

            return (
                <div key={metricName} className={popupContentItemClassName}>
                    <MetricCard name={metricNameFormatted} />
                </div>
            );
        });
    };

    return (
        <Dialog modalType={DIALOG_MODAL_TYPE} open={props.isOpen}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{props.selectedPlayer?.Name}</DialogTitle>
                    <DialogContent>
                        <div style={{height: DEFAULT_DIALOG_HEIGHT}} className={popupContentContainerClassName}>
                            {getMetricsFromTrainingResults()}
                        </div>
                    </DialogContent>
                    <DialogActions>

                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};