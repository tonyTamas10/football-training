import { Card, CardHeader, Text } from "@fluentui/react-components";
import { CURRENT_PROGRESS_TEXT, PLAYER_INSIGHTS_FLAT_PERFORMANCE_SUGGESTION, PLAYER_INSIGHTS_NO_DATA_SUGGESTION, PLAYER_INSIGHTS_REGRESSING_PERFORMANCE_SUGGESTION, PLAYER_INSIGHTS_TOP_PERFORMER_SUGGESTION } from "../../Library/constants";
import { IPlayerInsightsCardProps } from "./playerInsightsCard.types";

export const PlayerInsightsCard = (props: IPlayerInsightsCardProps): JSX.Element => {

    const getPlayerTrajectorySuggestions = (): string => {
        switch (props.trainingClusterResult.ClusterId) {
            case 0:
                return PLAYER_INSIGHTS_TOP_PERFORMER_SUGGESTION;
            case 1:
                return PLAYER_INSIGHTS_FLAT_PERFORMANCE_SUGGESTION;
            case 2:
                return PLAYER_INSIGHTS_REGRESSING_PERFORMANCE_SUGGESTION;
            default:
                return PLAYER_INSIGHTS_NO_DATA_SUGGESTION;
        }

    };
    const getClusterColor = (): string => {
        switch (props.trainingClusterResult.ClusterId) {
            case 0:
                return "#107c10";
            case 1:
                return "#ff8c00";
            case 2:
                return "#c50f1f";
            default:
                return "#000000";
        }
    };

    const getPlayerInsightsCardHeader = (): JSX.Element => {
        return (
            <div style={{ marginBottom: "10px", flexDirection: "row" }}>
                <Text>{CURRENT_PROGRESS_TEXT}</Text>
                <Text
                    italic
                    weight="semibold"
                    style={{ color: getClusterColor() }}
                >
                    {props.trainingClusterResult.ClusterName}
                </Text>
            </div>
        );
    };

    return (
        <Card style={{ marginTop: "10px" }}>
            <CardHeader
                header={getPlayerInsightsCardHeader()}
                description={`Suggestions: ${getPlayerTrajectorySuggestions()}`}
            />
        </Card>
    );
};