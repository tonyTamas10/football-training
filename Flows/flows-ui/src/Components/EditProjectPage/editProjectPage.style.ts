import { mergeStyles } from "@fluentui/merge-styles";
import { BORDER_COLOR, BORDER_FORMAT } from "../../Library/styleConstants";

export const editProjectPageClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    flex: "1",
    height: "80%"
});

export const editProjectContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    margin: "1.5rem 2vw 2vw 2vw",
    gap: "1.5rem",
    height: "95%"
});

export const toolBarContainerClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between'
});

export const labelAvatarClassName: string = mergeStyles({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    padding: '0.5rem 1rem',
    borderRadius: '0.2rem',
    height: 'fit-content',
    width: 'fit-content'
});

export const displayStatusClassName: string = mergeStyles({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    gap: '0.5rem',
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    padding: '0.5rem 1rem',
    borderRadius: '0.5rem',
    height: 'fir-content',
    width: 'fit-content',
    fontSize: '14px'
});

export const labelInputContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "0.3rem",
    width: "25%"
});

export const iconSpacingClassName: string = mergeStyles({
    marginRight: "0.5rem"
});