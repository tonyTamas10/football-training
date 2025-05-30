import { Card, CardHeader } from "@fluentui/react-components";
import { useMetricCardStyles } from "./metricCard.styles";
import { IMetricCardProps } from "./metricCard.types";

export const MetricCard = (props: IMetricCardProps): JSX.Element => {
    const metricCardStyles = useMetricCardStyles();

    return (
        <div className={metricCardStyles.metricCardContainer}>
            <Card style={{ width: "100%", height: "100%" }}>
                <CardHeader
                    header={"Max Speed"}
                />
            </Card>
        </div>
    );
};