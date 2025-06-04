import { makeStyles } from "@fluentui/react-components";

export const useMetricCardStyles = makeStyles({
    metricCardContainer: {
        width: "100%",
        height: "100px",
        paddingBottom: "10px"
    },
    metricCard: {
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center"
    },
    metricCardValue: {
        fontSize: "1.5rem",
        fontWeight: "bold",
        paddingRight: "20px",
        color: "#107c10"
    }
});