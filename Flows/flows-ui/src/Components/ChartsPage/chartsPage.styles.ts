import { mergeStyles } from "@fluentui/merge-styles";
import { BORDER_COLOR, BORDER_FORMAT, DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

export const chartPageClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    flex: "1",
    height: "80%",
    boxSizing: 'border-box',
    width: '90vw'
});

export const tabListContainerClassName: string = mergeStyles({
    boxSizing: 'border-box',
    padding: '3rem',
    height: '100%',
    overflow: 'hidden',
    width: '94vw',
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    borderRadius: "1rem",
    margin: "2rem 2vw 2rem 2vw",
    overflowY: 'hidden'
});

export const comboboxContainerClassName: string = mergeStyles({
    width: '20vw',
    margin: '10px 2rem 0 2rem',
    display: 'flex',
    alignItems: 'center',
});