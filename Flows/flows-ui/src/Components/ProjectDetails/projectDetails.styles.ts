import { mergeStyles } from "@fluentui/merge-styles";
import { BORDER_COLOR, BORDER_FORMAT, DATAGRID_BACKGROUND_COLOR, HEADER_COLOR } from "../../Library/styleConstants";

export const inputFieldsContainerClassName: string = mergeStyles({
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    borderRadius: "0.5rem",
    padding: '1rem',
    display: "flex",
    flexDirection: "column",
    gap: "1rem",
    height: "100%",
    overflowY: "auto"
});

export const labelInputContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "0.3rem",
    width: "25%"
});

export const titleClassName: string = mergeStyles({
    color: HEADER_COLOR,
    marginLeft: "10px"
});

export const textareaClassName: string = mergeStyles({
    minHeight: "100px"
});