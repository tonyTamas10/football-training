import { mergeStyles } from "@fluentui/react";
import { TableColumnSizingOptions } from "@fluentui/react-components";
import { DESCRIPTION_HEADER_ID, NAME_HEADER_ID, ORDER_HEADER_ID } from "../../Library/constants";
import { BORDER_COLOR, BORDER_FORMAT, COLUMN_MIN_WIDTH, DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

export const STAGES_COLUMN_NAME_IDEAL_WIDTH: number = 250;
export const STAGES_COLUMN_DESCRIPTION_IDEAL_WIDTH: number = 500;
export const STAGES_COLUMN_ORDER_IDEAL_WIDTH: number = 200;

export const dataGridExternContainerClassName: string = mergeStyles({
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    borderRadius: "1rem",
    padding: '3rem',
    width: '100%',
    overflowX: 'auto',
    overflowY: 'auto',
    boxSizing:"border-box",
    height: "100%"
});

export const columnSizingOptions: TableColumnSizingOptions = {
    [NAME_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: STAGES_COLUMN_NAME_IDEAL_WIDTH,
    },
    [DESCRIPTION_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: STAGES_COLUMN_DESCRIPTION_IDEAL_WIDTH,
    },
    [ORDER_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: STAGES_COLUMN_ORDER_IDEAL_WIDTH,
    }
};