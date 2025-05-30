import { Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle } from "@fluentui/react-components";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ADD_PLAYER_POPUP_TITLE, DIALOG_MODAL_TYPE } from "../../Library/constants";
import { IPlayerTrainingResultsPopupProps } from "./playerTrainingResultsPopup.types";
import { MetricCard } from "../MetricCard/metricCard";

export const PlayerTrainingResultsPopup = (props: IPlayerTrainingResultsPopupProps): JSX.Element => {

    return (
        <Dialog modalType={DIALOG_MODAL_TYPE} open={props.isOpen}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{props.selectedPlayer?.Name}</DialogTitle>
                    <DialogContent>
                        <div className={popupContentContainerClassName}>
                            <div className={popupContentItemClassName}>
                                <MetricCard />
                            </div>
                            <div className={popupContentItemClassName}>
                                <MetricCard />
                            </div>
                            <div className={popupContentItemClassName}>
                                <MetricCard />
                            </div>
                            <div className={popupContentItemClassName}>
                                <MetricCard />
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>

                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
};