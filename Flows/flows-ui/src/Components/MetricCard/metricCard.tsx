import { Card, CardHeader } from "@fluentui/react-components";
import { useMetricCardStyles } from "./metricCard.styles";
import { IMetricCardProps } from "./metricCard.types";

export const MetricCard = (props: IMetricCardProps): JSX.Element => {
    const metricCardStyles = useMetricCardStyles();

    return (
        <div className={metricCardStyles.metricCardContainer}>
            <Card className={metricCardStyles.metricCard}>
                <CardHeader
                    style={{ fontSize: "1.1rem", fontWeight: "bold" }}
                    header={props.name}
                    description={<div style={{ fontSize: "0.9rem", fontWeight: "lighter"}}>{props.description}</div>}
                />
                <div className={metricCardStyles.metricCardValue}>
                    {props.value}
                </div>
            </Card>
        </div>
    );
};