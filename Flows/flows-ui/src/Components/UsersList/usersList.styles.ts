import { mergeStyles } from '@fluentui/react';
import { TableColumnSizingOptions } from "@fluentui/react-components";
import { NAME_HEADER_ID, ROLE_HEADER_ID, USERNAME_HEADER_ID, USERS_COLUMN_NAME_IDEAL_WIDTH, USERS_COLUMN_ROLE_IDEAL_WIDTH, USERS_COLUMN_USERNAME_IDEAL_WIDTH } from "../../Library/constants";
import { BORDER_COLOR, BORDER_FORMAT, COLUMN_MIN_WIDTH, DATAGRID_BACKGROUND_COLOR } from "../../Library/styleConstants";

export const dataGridContainerClassName: string = mergeStyles({
    backgroundColor: DATAGRID_BACKGROUND_COLOR,
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    borderRadius: "1rem",
    padding: '3rem',
    width: '100%',
    overflowX: 'auto',
    overflowY: 'auto',
    boxSizing: "border-box",
    height: "90%"
});

export const avatarClassName: string = mergeStyles({
    marginRight: "8px"
});

export const columnSizingOptions: TableColumnSizingOptions = {
    [NAME_HEADER_ID]: {
        idealWidth: USERS_COLUMN_NAME_IDEAL_WIDTH,
        minWidth: COLUMN_MIN_WIDTH
    },
    [USERNAME_HEADER_ID]: {
        idealWidth: USERS_COLUMN_USERNAME_IDEAL_WIDTH,
        minWidth: COLUMN_MIN_WIDTH
    },
    [ROLE_HEADER_ID]: {
        idealWidth: USERS_COLUMN_ROLE_IDEAL_WIDTH,
        minWidth: COLUMN_MIN_WIDTH
    }
};