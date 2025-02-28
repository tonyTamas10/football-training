import { mergeStyles } from "@fluentui/react";

export const stageCardClassName: string = mergeStyles({
    width: "200px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    marginLeft: "10px",
    marginRight: "10px",
    opacity: "0.6",
    flex: "1"
});

export const currentStageCardClassName: string = mergeStyles({
    width: "200px",
    backgroundColor: "#8e97ab !important",
    borderRadius: "8px",
    marginLeft: "10px",
    marginRight: "10px",
    border: "2px solid #696e7a"
});

export const stageCardContainerClassName: string = mergeStyles({
    backgroundColor: "#FAFAFA",
    border: "1px solid #e1dfdd",
    borderRadius: "8px",
    display: "flex",
    flexDirection: "row",
    padding: "8px"
});

export const etcIconClassName: string = mergeStyles({
    margin: "10px",
    fontSize: "30px"
});

export const truncatedDescriptionClassName: string = mergeStyles({
    overflow: "hidden",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
    width: "170px"
});