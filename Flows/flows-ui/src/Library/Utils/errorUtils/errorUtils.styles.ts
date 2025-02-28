import { mergeStyles } from "@fluentui/merge-styles";

export const errorContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "0.3rem"
});

export const errorBoxClassName: string = mergeStyles({
    minHeight: "24px !important"
});

export const errorTextClassName: string = mergeStyles({
    fontSize: "12px !important"
});

export const errorMessageClassName: string = mergeStyles({
    fontSize: '10px',
    color: '#AF0606'
});