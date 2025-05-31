import { mergeStyles } from "@fluentui/react";
import { TableColumnSizingOptions } from "@fluentui/react-components";
import { DESCRIPTION_HEADER_ID, NAME_HEADER_ID, TIME_HEADER_ID, TRAINING_TYPE_HEADER_ID } from "../../Library/constants";
import { BORDER_COLOR, BORDER_FORMAT, COLUMN_MIN_WIDTH, DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

const FIELDS_SMALL_COLUMN_IDEAL_SIZE: number = 200;
const FIELDS_DESCRIPTION_IDEAL_SIZE: number = 450;

export const fieldListContainerClassName: string = mergeStyles({
    boxSizing: 'border-box',
    padding: '3rem',
    width: '100%',
    height: '100%',
    overflowX: 'auto',
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    borderRadius: "1rem",
    overflowY: 'auto'
});

export const columnSizingOptions: TableColumnSizingOptions = {
    [NAME_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: FIELDS_SMALL_COLUMN_IDEAL_SIZE
    },
    [TRAINING_TYPE_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: FIELDS_SMALL_COLUMN_IDEAL_SIZE
    },
    [DESCRIPTION_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: FIELDS_DESCRIPTION_IDEAL_SIZE
    },
    [TIME_HEADER_ID]: {
        minWidth: COLUMN_MIN_WIDTH,
        idealWidth: FIELDS_SMALL_COLUMN_IDEAL_SIZE
    }
};