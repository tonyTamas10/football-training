import { mergeStyles } from "@fluentui/merge-styles";
import { TableColumnSizingOptions } from "@fluentui/react-components";
import { CURRENT_TRAINING_COLUMN_ID, DESCRIPTION_COLUMN_ID, END_DATE_COLUMN_ID, MEMBERS_COLUMN_ID, NAME_COLUMN_ID, OWNER_COLUMN_ID, START_DATE_COLUMN_ID, STATUS_COLUMN_ID } from "../../Library/constants";
import { BORDER_COLOR, BORDER_FORMAT, COLUMN_MIN_WIDTH, DATAGRID_BACKGROUND_COLOR, PROJECTS_CURRENT_STAGE_COLUMN_IDEAL_WIDTH, PROJECTS_DESCRIPTION_COLUMN_IDEAL_WIDTH, PROJECTS_END_MONTH_COLUMN_IDEAL_WIDTH, PROJECTS_MEMBERS_COLUMN_IDEAL_WIDTH, PROJECTS_NAME_COLUMN_IDEAL_WIDTH, PROJECTS_OWNER_COLUMN_IDEAL_WIDTH, PROJECTS_START_MONTH_COLUMN_IDEAL_WIDTH, PROJECTS_STATUS_COLUMN_IDEAL_WIDTH } from "../../Library/styleConstants";

export const tableContainerClassName: string = mergeStyles({
	backgroundColor: DATAGRID_BACKGROUND_COLOR,
	border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
	borderRadius: "1rem",
	padding: '3rem',
	width: '100%',
	overflowY: 'auto',
	boxSizing: "border-box",
	height: "100%",
	overflowX: "auto"
});

export const tableHeaderClassName: string = mergeStyles({
	fontWeight: "500 !important"
});

export const columnSizingOptions: TableColumnSizingOptions | undefined = {
	[NAME_COLUMN_ID]: {
		idealWidth: PROJECTS_NAME_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[DESCRIPTION_COLUMN_ID]: {
		idealWidth: PROJECTS_DESCRIPTION_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[START_DATE_COLUMN_ID]: {
		idealWidth: PROJECTS_START_MONTH_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[END_DATE_COLUMN_ID]: {
		idealWidth: PROJECTS_END_MONTH_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[OWNER_COLUMN_ID]: {
		idealWidth: PROJECTS_OWNER_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[MEMBERS_COLUMN_ID]: {
		idealWidth: PROJECTS_MEMBERS_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[CURRENT_TRAINING_COLUMN_ID]: {
		idealWidth: PROJECTS_CURRENT_STAGE_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	},
	[STATUS_COLUMN_ID]: {
		idealWidth: PROJECTS_STATUS_COLUMN_IDEAL_WIDTH,
		minWidth: COLUMN_MIN_WIDTH
	}
};