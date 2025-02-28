import { mergeStyles } from "@fluentui/merge-styles";
import { BORDER_COLOR, DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

export const fieldCollectionContainerClassName: string = mergeStyles({
    display: 'flex-column',
    flexDirection: 'column',
    justifyContent: 'left',
    gap: "1rem",
    boxSizing: 'border-box',
    padding: '3rem',
    width: '100%',
    overflowX: 'auto',
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `1px solid ${BORDER_COLOR}`,
    borderRadius: "1rem"
});