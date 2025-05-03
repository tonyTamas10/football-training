import { mergeStyles } from "@fluentui/react";

export const pageContentContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "2rem",
    margin: "2rem 2vw 2rem 2vw",
    height: '100%',
    overflow: 'hidden'
});