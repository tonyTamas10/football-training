import { mergeStyles } from "@fluentui/merge-styles";
import { IVerticalBarChartStyles } from "@fluentui/react-charting";

export const chartClassName: string = mergeStyles({
    display: 'flex !important',
    justifyContent: 'center !important',
    marginTop: '140px',
    width: '100%',
    height: '100%'
});

export const chartVerticalBarClassName: string = mergeStyles({
    width: '80%',
    height: '60%'
});

export const chartStyles: IVerticalBarChartStyles = {
    xAxis: {
        selectors: {
            text: {
                fontSize: '12px',
                transform: 'rotate(45deg)',
                textAnchor: 'start',
            },
        },
    },
    yAxis: {
        selectors: {
            text: {
                fontSize: '14px'
            },
        },
    },
    opacityChangeOnHover: { bar: 1.4 },
    barLabel: {
        fontSize: '14px'
    },
    tooltip: {
        border: '1px',
        boxShadow: '0px 4px 8px rgba(0, 0, 0, 0.2)'
    }
};