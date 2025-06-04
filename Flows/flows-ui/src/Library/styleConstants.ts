import { AvatarNamedColor, DataGridFocusMode, MessageBarIntent, SelectionMode, TagShape } from "@fluentui/react-components";
import * as icons from "@fluentui/react-icons";
import { CHECKBOX_INDICATOR_SIZE } from "./constants";
import { IconAppearance } from "./types";

//#region General
export const DATE_STRING_OPTIONS: Intl.DateTimeFormatOptions = { month: "long", year: "numeric", day: "numeric" };
export const DATE_STRING_LOCALES: string = "default";
export const TRANSPARENT_COLOR: string = "transparent";
export const DEFAULT_DIALOG_HEIGHT: string = "50vh";
//#endregion General

//#region Components Styling
export const HEADER_COLOR: string = "#242424";
export const DATAGRID_BACKGROUND_COLOR: string = "#fafafa";
export const BORDER_FORMAT: string = "1px solid";
export const BORDER_COLOR: string = "#e1dfdd";
//#endregion Components Styling

//#region Navbar
export const TOOLTIP_RELATIONSHIP: "label" | "description" | "inaccessible" = "label";
export const NAVWDRAWER_TYPE: "inline" | "overlay" | undefined = "overlay";
export const NAVBAR_BACKGROUND_COLOR: string = "#252b3d";
export const NAVBAR_BUTTON_ONHOVER_COLOR: string = "#3e4865";
//#endregion Navbar

//#region DataGrid
export const COLUMN_MIN_WIDTH: number = 100;
export const TOOLTIP_LIST_RELATIONSHIP: "description" | "label" | "inaccessible" = "description";
export const DATA_GRID_FOCUS_MODE: DataGridFocusMode = "composite";
export const DATA_GRID_SELECTION_MODE: SelectionMode = "multiselect";
export const dataGridRowSelectionCell: object = { checkboxIndicator: { size: CHECKBOX_INDICATOR_SIZE } };
//#endregion DataGrid

//#region Projects List
export const PROJECTS_NAME_COLUMN_IDEAL_WIDTH: number = 200;
export const PROJECTS_DESCRIPTION_COLUMN_IDEAL_WIDTH: number = 300;
export const PROJECTS_OWNER_COLUMN_IDEAL_WIDTH: number = 150;
export const PROJECTS_START_MONTH_COLUMN_IDEAL_WIDTH: number = 150;
export const PROJECTS_END_MONTH_COLUMN_IDEAL_WIDTH: number = 150;
export const PROJECTS_MEMBERS_COLUMN_IDEAL_WIDTH: number = 250;
export const PROJECTS_CURRENT_STAGE_COLUMN_IDEAL_WIDTH: number = 150;
export const PROJECTS_STATUS_COLUMN_IDEAL_WIDTH: number = 100;
//#endregion Projects List

//#region Button
export const PRIMARY_BUTTON_APPEARANCE: "primary" | "secondary" | "outline" | "subtle" | "transparent" | undefined = "primary";
export const SECONDARY_BUTTON_APPEARANCE: "primary" | "secondary" | "outline" | "subtle" | "transparent" | undefined = "secondary";
export const ADD_BUTTON_ICON: keyof typeof icons = "AddRegular";
export const EDIT_BUTTON_ICON: keyof typeof icons = "EditRegular";
export const SEND_TO_TRAINING_BUTTON_ICON: keyof typeof icons = "SendPersonRegular";
export const DELETE_BUTTON_ICON: keyof typeof icons = "DeleteRegular";
export const BUTTON_APPEARANCE_TRANSPARENT_STYLE: IconAppearance = "transparent";
export const BUTTON_APPEARANCE_SECONDARY_STYLE: IconAppearance = "secondary";
//#endregion Button

//#region Avatar
export const AVATAR_COLOR_PROP_COLORFUL: "colorful" | "neutral" | "brand" | AvatarNamedColor | undefined = "colorful";
export const AVATAR_SHAPE_CIRCULAR: "circular" | "square" | undefined = "circular";
//#endregion Avatar

//#region Tag
export const TAG_SHAPE_CIRCULAR: TagShape = "circular";
//#endregion Tag

//#region MessageBar
export const STAGE_POPUP_ERROR_MESSAGE_INTENT: MessageBarIntent = "error";
export const CONFIRMATION_WARNING_MESSAGE_INTENT: MessageBarIntent = "warning";
//#endregion MessageBar

//#region ChartUsersPerRole Colors
export const CHART_USERS_PER_ROLE_ADMINISTRATOR_COLOR: string = "#264653";
export const CHART_USERS_PER_ROLE_PROJECT_OWNER_COLOR: string = "#e76f51";
export const CHART_USERS_PER_ROLE_PROJECT_MEMBER_COLOR: string = "#e9c46a";
//#endregion ChartUsersPerRole Colors

//#region Chart Styles
export const CHART_HEIGHT: number = 500;
export const CHART_WIDTH: number = 1400;
export const CHART_INNER_RADIUS: number = 100;

export const lineChartRootStyle = {
    root: {
        margin: "0 auto",
        maxWidth: CHART_WIDTH
    }
};
//#endregion Chart Styles

//#region ColorPalette
export const colorPalette = [
    "#264653",
    "#2A9D8F",
    "#E9C46A",
    "#03045E",
    "#F4A261",
    "#F4A261",
    "#E76F51",
    "#CAF0F8",
    "#00B4D8",
    "#0077B6",
    "#90E0EF"
];
//#endregion ColorPalette

//#region Chart ProjectsTimelineStatus
export const CHART_CONTAINER_COLOR: string = "#9a9a9a";
export const CHART_ROWS_STROKES_COLOR: string = "#e6e6e6";
export const CHART_ODD_ROWS_COLOR: string = "#ffffff";
export const CHART_ROWS_BACKGROUND_COLOR: string = "#fafafa";
//#endregion Chart ProjectsTimelineStatus

//#region LandingPageImage
export const IMAGE_HEIGHT: number = 200;
export const IMAGE_WIDTH: number = 200;
export const IMAGE_SHAPE: "circular" | "square" | "rounded" | undefined = 'circular';
//#endregion LandingPage