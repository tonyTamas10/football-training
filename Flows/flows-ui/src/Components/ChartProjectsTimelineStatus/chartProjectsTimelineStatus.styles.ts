import { mergeStyles } from "@fluentui/react";

export const dropdownClassName: string = mergeStyles({
    width: '250px',
    height: '40px',
    maxWidth: '100%',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingRight: '0px',
    borderStyle: 'solid',
    marginTop: '20px'
});

export const truncatedTextClassName: string = mergeStyles({
    overflowX: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap"
});

export const optionTextClassName: string = mergeStyles({
    overflow: "hidden",
    overflowWrap: "break-word"
});

export const dropdownContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    alignContent: "flex-end",
    justifyContent: "center",
    height: "100%"
});

export const chartBarsClassName: string = mergeStyles({
    '& rect': {
        rx: 5,
        ry: 5,
        stroke: 'none'
    }
});