import { mergeStyles } from "@fluentui/merge-styles";
import { IMargins, IVerticalBarChartStyles } from '@fluentui/react-charting';

export const xAxisPaddingStyle: number = 150;
export const barWidthStyle: number = 80;

export const rootStyle: string = mergeStyles({
    display: 'flex !important',
    justifyContent: 'center !important',
    alignItems: 'center !important',
    width: '100%',
    height: '100%',
    marginTop: '7%'
});

export const classStyle: string = mergeStyles({
    marginTop: '2%'
});

export const chartVerticalBarClassName: string = mergeStyles({
    width: '60%',
    height: '60%'
});

export const dropDownStyle: string = mergeStyles({
    width: '250px',
    height: '40px',
    maxWidth: '100%',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis !important',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '0px',
    borderStyle: 'solid',
    marginLeft:'12px'
});

export const chartStyles: IVerticalBarChartStyles = {
    xAxis: {
        selectors: {
            text: {
                fontSize: '12px',
                transform: 'rotate(45deg)',
                textAnchor: 'start'
            }
        }
    },
    yAxis: {
        selectors: {
            text: {
                fontSize: '14px'
            }
        }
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

export const marginsStyle: IMargins = {
    bottom: 100
};

export const truncatedText: string = mergeStyles({
    overflowX: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
});

export const optionText: string = mergeStyles({
    overflow: "hidden",
    overflowWrap: "break-word"
});