import { mergeStyles } from "@fluentui/merge-styles";

export const loadingSpinnerClassName: string = mergeStyles({
    boxSizing: 'border-box',
    width: '100%',
    height: '100%',
    overflowX: 'auto',
    borderRadius: "1rem",
    display: "flex",
    justifyContent: "center",
    alignContent: "center"
});