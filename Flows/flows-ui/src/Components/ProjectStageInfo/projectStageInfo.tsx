import { Body1, Button, Card, CardHeader, Tooltip } from "@fluentui/react-components";
import * as icons from "@fluentui/react-icons";
import { FC, Fragment, useEffect, useState } from "react";
import { LOAD_PLAYER_TRAINING_INFO_MESSAGE, MAX_NUMBER_OF_TRAININGS_SHOWN, MAX_NUMBER_OF_TRAININGS_SHOWN_ON_ONE_SIDE, MAX_TOOLTIP_DESCRIPTION_LENGTH, MORE_ICON_NAME, PLAYER_TRAININGS_INFO_SPINNER_SIZE, PLAYERTRAINING_INFO_TOOLTIP_RELATIONSHIP, TOOLTIP_ELLIPSIS, TOOLTIP_TRAINING_SEPARATOR } from "../../Library/constants";
import { BUTTON_APPEARANCE_TRANSPARENT_STYLE } from "../../Library/styleConstants";
import { IStage } from "../../Models/IStage";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { currentStageCardClassName, stageCardClassName, stageCardContainerClassName } from "./projectStageInfo.styles";
import { IProjectStageInfoProps } from "./projectStageInfo.types";

export const ProjectStageInfo = (props: IProjectStageInfoProps): JSX.Element => {
    const Icon: FC = icons[MORE_ICON_NAME] as FC;

    const [stagesBeforeCurrent, setStagesBeforeCurrent] = useState<IStage[]>([]);
    const [stagesAfterCurrent, setStagesAfterCurrent] = useState<IStage[]>([]);
    const [stagesShownBeforeCurrent, setStagesShownBeforeCurrent] = useState<IStage[]>([]);
    const [stagesShownAfterCurrent, setStagesShownAfterCurrent] = useState<IStage[]>([]);

    useEffect((): void => {
        if (stagesBeforeCurrent.length < MAX_NUMBER_OF_TRAININGS_SHOWN_ON_ONE_SIDE) {
            setStagesShownBeforeCurrent([...stagesBeforeCurrent]);
            setStagesShownAfterCurrent(stagesAfterCurrent.slice(0, MAX_NUMBER_OF_TRAININGS_SHOWN - 1 - stagesBeforeCurrent.length));
        } else if (stagesAfterCurrent.length < MAX_NUMBER_OF_TRAININGS_SHOWN_ON_ONE_SIDE) {
            setStagesShownAfterCurrent(stagesAfterCurrent);
            setStagesShownBeforeCurrent(stagesBeforeCurrent.slice(-(MAX_NUMBER_OF_TRAININGS_SHOWN - 1 - stagesAfterCurrent.length)));
        } else {
            setStagesShownBeforeCurrent(stagesBeforeCurrent.slice(-MAX_NUMBER_OF_TRAININGS_SHOWN_ON_ONE_SIDE));
            setStagesShownAfterCurrent(stagesAfterCurrent.slice(0, MAX_NUMBER_OF_TRAININGS_SHOWN_ON_ONE_SIDE));
        }
    }, [stagesBeforeCurrent, stagesAfterCurrent]);


    const renderStagesCards = (stages: IStage | IStage[]): JSX.Element => {
        const stagesArray: IStage[] = Array.isArray(stages) ? stages : [stages];

        return (
            <Fragment>
                {stagesArray.map((stage: IStage): JSX.Element => (
                    stage.Description
                        ? <Tooltip
                            key={stage.StageUid}
                            content={stage.Description.length < MAX_TOOLTIP_DESCRIPTION_LENGTH
                                ? stage.Description
                                : stage.Description.substring(0, MAX_TOOLTIP_DESCRIPTION_LENGTH) + TOOLTIP_ELLIPSIS
                            }
                            relationship={PLAYERTRAINING_INFO_TOOLTIP_RELATIONSHIP}
                        >
                            <Card
                                key={stage.StageUid}
                                className={Array.isArray(stages)
                                    ? stageCardClassName
                                    : currentStageCardClassName}
                            >
                                <CardHeader
                                    header={
                                        <Body1>
                                            <b>{stage.Name}</b>
                                        </Body1>
                                    }
                                />
                            </Card>
                        </Tooltip>
                        : <Card
                            key={stage.StageUid}
                            className={Array.isArray(stages)
                                ? stageCardClassName
                                : currentStageCardClassName}
                        >
                            <CardHeader
                                header={
                                    <Body1>
                                        <b>{stage.Name}</b>
                                    </Body1>
                                }
                            />
                        </Card>
                ))}
            </Fragment>
        );
    };

    const renderHiddenStagesToolTip = (hiddenStages: IStage[]): string => {
        return hiddenStages
            .map((stage: IStage): string => stage.Name)
            .join(TOOLTIP_TRAINING_SEPARATOR);
    };

    return (
        <div className={stageCardContainerClassName}>
            {props.isLoading
                ?
                <LoadingSpinner message={LOAD_PLAYER_TRAINING_INFO_MESSAGE} size={PLAYER_TRAININGS_INFO_SPINNER_SIZE}/>
                :
                <Fragment>
                    {
                        stagesBeforeCurrent.length - stagesShownBeforeCurrent.length > 0 && 
                            <Tooltip
                                content={renderHiddenStagesToolTip(stagesBeforeCurrent.slice(0, stagesBeforeCurrent.length - stagesShownBeforeCurrent.length))}
                                relationship={PLAYERTRAINING_INFO_TOOLTIP_RELATIONSHIP}
                            >
                                <Button
                                    appearance={BUTTON_APPEARANCE_TRANSPARENT_STYLE}
                                    icon={<Icon />}
                                ></Button>
                            </Tooltip>
                    }
                    {renderStagesCards(stagesShownBeforeCurrent)}
                    {renderStagesCards([])}
                    {renderStagesCards(stagesShownAfterCurrent)}
                    {stagesAfterCurrent.length - stagesShownAfterCurrent.length > 0 && (
                        <Tooltip
                            content={renderHiddenStagesToolTip(stagesAfterCurrent.slice(stagesShownAfterCurrent.length))}
                            relationship={PLAYERTRAINING_INFO_TOOLTIP_RELATIONSHIP}
                        >
                            <Button
                                appearance={BUTTON_APPEARANCE_TRANSPARENT_STYLE}
                                icon={<Icon />}
                            ></Button>
                        </Tooltip>
                    )}
                </Fragment>
            }
        </div>
    );
};