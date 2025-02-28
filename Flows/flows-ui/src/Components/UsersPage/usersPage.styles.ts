import { mergeStyles } from "@fluentui/react";

export const pageContainerClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: "2rem",
    margin: "2rem 2vw 2rem 2vw",
    boxSizing: "boder-box",
    height: "calc(100% - 4rem)",
    overflow: 'hidden'
});