import { mergeStyles } from "@fluentui/merge-styles";
import { DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

export const projectStatusChartClassName: string = mergeStyles({
    paddingTop: '4vh',
    paddingBottom: '4vh',
    boxSizing: 'border-box',
    backgroundColor: DATAGRID_BACKGROUND_COLOR
});

export const projectStatusLegendClassName: string = mergeStyles({
    marginTop: '4.5vh',
    display: 'flex',
    justifyContent: 'center',
    width: '100%'
});

export const chartContainerClassName: string = mergeStyles({
    height: '80%'
});

export const colorList: string[] = ['#f4a261', '#0076b6', '#2a9d8f', '#e76f51'];

export const PROJECT_STATUS_CHART_HEIGHT: number = 600;
