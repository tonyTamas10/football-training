import { IStyle, mergeStyles } from "@fluentui/merge-styles";
import { webLightTheme } from "@fluentui/react-components";

export const labelInfoLabelContainerClassName: string = mergeStyles({
    flexDirection: 'row'
});

export const inputContainerClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5em',
    marginBottom: '1.5em'
});