import { mergeStyles } from "@fluentui/merge-styles";
import { Theme, webLightTheme } from "@fluentui/react-components";

export const containerClassName: string = mergeStyles({
    display: 'flex',
    width: '100%',
    height: "100vh"
});

export const navbarContainerClassName: string = mergeStyles({
    minWidth: '3vw !important',
    height: '100vh !important',
    display: 'flex',
    flexDirection: 'row'
});

export const topBarPageContainerClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    width: 'calc(100% - 3vw)'
});

export const navbarTheme: Theme = {
    ...webLightTheme,
    colorNeutralForeground2BrandSelected: "#FFFFFF !important",
    colorCompoundBrandForeground1: "#FFFFFF !important"
};