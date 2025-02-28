import { PositioningShorthand, SortDirection, ToastIntent, ToastPosition } from "@fluentui/react-components";
import { DialogModalType } from "@fluentui/react-dialog";
import * as icons from "@fluentui/react-icons";
import { MessageBarIntent } from "@fluentui/react-message-bar";
import { DataGridFocusMode } from "@fluentui/react-table";
import { SelectionMode } from "@fluentui/react-utilities";
import { GoogleChartWrapperChartType, GoogleVizEventName } from "react-google-charts";
import { IProject } from "../Models/IProject";
import { FieldType } from "./Enums/FieldType";
import { Role } from "./Enums/Role";
import { IStage } from "../Models/IStage";

//#region Headers
export const NAME_HEADER: string = "Name";
export const NAME_HEADER_ID: string = "name";
export const DESCRIPTION_HEADER: string = "Description";
export const DESCRIPTION_HEADER_ID: string = "description";
export const ORDER_HEADER: string = "Order";
export const ORDER_HEADER_ID: string = "order";
export const ROLE_HEADER: string = "Role";
export const ROLE_HEADER_ID: string = "role";
export const USERNAME_HEADER: string = "Username";
export const USERNAME_HEADER_ID: string = "username";
export const TYPE_HEADER: string = "Type";
export const TYPE_HEADER_ID: string = "type";
export const START_DATE_TABLE_HEADER: string = "Start Date";
export const END_DATE_TABLE_HEADER: string = "End Date";
export const OWNER_TABLE_HEADER: string = "Owner";
export const MEMBERS_TABLE_HEADER: string = "Members";
export const CURRENT_STAGE_TABLE_HEADER: string = "Current Stage";
export const STATUS_TABLE_HEADER: string = "Status";
export const PROJECTS_PAGE_TITLE: string = "Projects";
export const NAME_COLUMN_ID: string = "name";
export const DESCRIPTION_COLUMN_ID: string = "description";
export const START_DATE_COLUMN_ID: string = "startDate";
export const END_DATE_COLUMN_ID: string = "endDate";
export const OWNER_COLUMN_ID: string = "owner";
export const MEMBERS_COLUMN_ID: string = "members";
export const CURRENT_STAGE_COLUMN_ID: string = "currentStage";
export const STATUS_COLUMN_ID: string = "status";
export const COMMENTS_INPUT_ID: string = "comments";
export const COMMENTS_HEADER: string = "Comments";
//#endregion Headers

//#region DataGrid
export const DATAGRID_FOCUSMODE_COMPOSITE: DataGridFocusMode = "composite";
export const DATAGRID_SELECTIONMODE_MULTISELECT: SelectionMode = "multiselect";
export const CHECKBOX_INDICATOR_SIZE: "medium" | "large" | undefined = "medium";
//#endregion DataGrid

//#region Navbar Buttons Label
export const PROJECTS_BUTTON_NAVBAR: string = 'Projects';
export const STAGES_BUTTON_NAVBAR: string = 'Stages';
export const USERS_BUTTON_NAVBAR: string = 'Users';
export const CHARTS_BUTTON_NAVBAR: string = 'Charts';
export const FIELDS_BUTTON_NAVBAR: string = 'Fields';
//#endregion Navbar Buttons Label

//#region Others
export const STAGE_FIELDS_KEY: keyof IStage = "Fields";
export const FLOWS_TITLE: string = "Flows";
export const ADD_STAGE_TITLE: string = "Add a stage";
export const EDIT_STAGE_TITLE: string = "Edit a stage";
export const STAGES_PAGE_TITLE: string = "Stages";
export const FIELDS_PAGE_TITLE: string = "Fields";
export const USERS_PAGE_TITLE: string = "Users";
export const TOOLTIP_RELATIONSHIP: "description" | "label" | "inaccessible" = "description";
export const USERS_COLUMN_NAME_IDEAL_WIDTH: number = 260;
export const USERS_COLUMN_USERNAME_IDEAL_WIDTH: number = 250;
export const USERS_COLUMN_ROLE_IDEAL_WIDTH: number = 280;
export const SINGLE_LINE_TEXT_FIELD_MAX_LENGTH: number = 250;
export const BUTTON_APPEARANCE_SECONDARY: "primary" | "secondary" | "outline" | "subtle" | "transparent" | undefined = "secondary";
export const BUTTON_APPEARANCE_PRIMARY: "primary" | "secondary" | "outline" | "subtle" | "transparent" | undefined = "primary";
export const NUMBER_INPUT_ERROR_MESSAGE: string = 'Please enter a valid number with up to two decimal places, separated by a period (.)';
export const TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE: string = 'The maximum number of characters is 255.';
export const DATE_INPUT_ERROR_MESSAGE: string = 'The correct format is dd/mm/yyyy.';
export const SINGLE_SELECTION: number = 1;
export const DIALOG_MODAL_TYPE: DialogModalType = "alert";
export const NO_OPTIONS_AVAILABLE: string = "No options available";
export const CONFIRMATION_TITLE: string = "Confirm exit";
export const CONFIRMATION_CONTENT: string = "Are you sure you want to cancel? All changes will be lost.";
export const COMMA_JOIN_STRING: string = ", ";
export const TOAST_POSITION: ToastPosition = "top-end";
export const PROJECT_INFO_TITLE: string = "Project Details";
export const PROJECT_STARTDATE_PROPERTY_NAME: string = "StartDate";
export const PROJECT_ENDDATE_PROPERTY_NAME: string = "EndDate";
export const NUMBER_WITH_MAX_2_DECIMALS_REGEX: RegExp = /^-?\d+(\.\d{1,2})?$/;
export const DELETE_CONFIRMATION_MESSAGE: string = "Are you sure you want to delete these items? This action cannot be undone.";
export const TOOLTIP_POSITIONING: PositioningShorthand = 'above-start';
//#endregion Others

//#region Button Values
export const PROJECTS_BUTTON_VALUE: string = '1';
export const STAGES_BUTTON_VALUE: string = '2';
export const USERS_BUTTON_VALUE: string = '3';
export const CHARTS_BUTTON_VALUE: string = '4';
export const FIELDS_BUTTON_VALUE: string = '5';
export const BAR_WIDTH_VALUE: number = 30;
export const X_AXIS_INNER_PADDING_VALUE: number = 10;
export const X_AXIS_OUTER_PADDING_VALUE: number = 20;
export const CHART_MARGINS_VALUE: number = 100;
//#endregion Button Values

//#region ProjectStageInfo
export const MAX_NUMBER_OF_STAGES_SHOWN: number = 7;
export const MAX_NUMBER_OF_STAGES_SHOWN_ON_ONE_SIDE: number = 3;
export const MAX_TOOLTIP_DESCRIPTION_LENGTH: number = 150;
export const MORE_ICON_NAME: keyof typeof icons = "MoreHorizontalRegular";
export const PROJECTSTAGE_INFO_TOOLTIP_RELATIONSHIP: "label" | "description" | "inaccessible" = "label";
export const TOOLTIP_STAGE_SEPARATOR: string = " -> \n";
export const TOOLTIP_ELLIPSIS = "...";
//#endregion ProjectStageInfo

//#region Inputs
export const NAME_INPUT_ID = "nameInputId";
export const DESCRIPTION_INPUT_ID = "descriptionInputId";
export const FIELDS_INPUT_ID = "fieldsInputId";
export const START_DATE_INPUT_ID: string = "startDateInputId";
export const END_DATE_INPUT_ID: string = "endDateInputId";
export const FIELDS_VALUE_INPUT_ID: string = "fieldsValueId";
//#endregion Inputs

//#region Toolbar Buttons
export const ADD_BUTTON_LABEL: string = "Add";
export const SAVE_BUTTON_LABEL_TOOLBAR: string = "Save";
export const EDIT_BUTTON_LABEL: string = "Edit";
export const DELETE_BUTTON_LABEL: string = "Delete";
export const MOVE_UP_BUTTON_LABEL: string = "MoveUp";
export const MOVE_DOWN_BUTTON_LABEL: string = "MoveDown";
export const SAVE_PROJECT_BUTTON_LABEL: string = "Save";
export const SUBMIT_BUTTON_LABEL: string = "Submit";
export const APPROVE_BUTTON_LABEL: string = "Approve";
export const REJECT_BUTTON_LABEL: string = "Reject";
export const ADD_BUTTON_ICON: keyof typeof icons = "AddRegular";
export const EDIT_BUTTON_ICON: keyof typeof icons = "EditRegular";
export const DELETE_BUTTON_ICON: keyof typeof icons = "DeleteRegular";
export const MOVE_UP_BUTTON_ICON: keyof typeof icons = "ArrowUpRegular";
export const MOVE_DOWN_BUTTON_ICON: keyof typeof icons = "ArrowDownRegular";
export const SAVE_PROJECT_BUTTON_ICON: keyof typeof icons = "SaveEditRegular";
export const SUBMIT_BUTTON_ICON: keyof typeof icons = "SendRegular";
export const APPROVE_BUTTON_ICON: keyof typeof icons = "CheckmarkRegular";
export const REJECT_BUTTON_ICON: keyof typeof icons = "DismissRegular";
//#endregion Toolbar Buttons

//#region Labels
export const NAME_LABEL: string = "Name";
export const DESCRIPTION_LABEL: string = "Description";
export const FIELDS_LABEL: string = "Fields";
//#endregion Labels

//#region Errors
export const ERROR_MESSAGE_BAR_INTENT: MessageBarIntent = "error";
export const REQUIRED_FIELD_ERRORS_TITLE: string = "The following fields are required";
export const REQUIRED_FIELDS_ERROR_KEY: string = "required";
export const DATES_ERROR_KEY: string = "dates";
export const UPDATE_ERROR_KEY: string = "update";
export const ADD_ERROR_KEY: string = "add";
export const LENGTH_ERROR_KEY: string = "length";
export const EDIT_PROJECT_LOAD_ERROR_TITLE: string = "There was an error loading the data for editing the project";
export const START_DATE_ERROR_MESSAGE: string = "Start date must be later than or today";
export const END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE: string = "End date must be later than or today";
export const END_DATE_ERROR_MESSAGE: string = "End date must be later than start date";
export const REQUIRED_FIELD_NAME_MESSAGE: string = "Name";
export const REQUIRED_FIELD_OWNER_MESSAGE: string = "Owner";
export const DATE_ERROR_TITLE: string = "Invalid date selection";
export const LENGTH_ERROR_TITLE: string = "Invalid length";
export const ERROR_MESSAGE_SEPARATOR: string = ", ";
export const ERROR_LENGTH_MESSAGE_USER: string = " should not exceed 255 characters";
export const ERROR_LENGTH_MESSAGE_PROJECT_NAME: string = "Project's name should not exceed 255 characters.";
export const ERROR_LENGTH_MESSAGE_STAGE_NAME: string = "Stage's name should not exceed 255 characters.";
export const ERROR_LENGTH_MESSAGE_FIELD_NAME: string = "Field's name should not exceed 255 characters.";
//#endregion Errors

//#region UserPopup
export const POPUP_MODAL_TYPE: DialogModalType = "modal";
export const USER_POPUP_NAME_LABEL_ID: string = "Name";
export const USER_POPUP_NAME_LABEL: string = "Name";
export const USER_POPUP_USERNAME_LABEL_ID: string = "Username";
export const USER_POPUP_USERNAME_LABEL: string = "Username";
export const USER_POPUP_ROLE_LABEL: string = "Role";
export const USER_ROLE_COMBOBOX_PLACEHOLDER: string = "Select a role";
export const USER_ROLE_ADMINISTRATOR: string = "Administrator";
export const USER_ROLE_PROJECT_OWNER: string = "Project Owner";
export const USER_ROLE_PROJECT_MEMBER: string = "Project Member";
export const USERS_POPUP_TITLE_ADD_USER: string = "Add a user";
export const USERS_POPUP_TITLE_EDIT_USER: string = "Edit a user";
//#endregion UserPopup

//#region UserRole
export const roleMap: { [key: string]: Role } = {
    [USER_ROLE_ADMINISTRATOR]: Role.Administrator,
    [USER_ROLE_PROJECT_OWNER]: Role.ProjectOwner,
    [USER_ROLE_PROJECT_MEMBER]: Role.ProjectMember
};

export const roleOptions: string[] = Object.keys(roleMap);
//#endregion UserRole

//#region FieldPopup
export const FIELD_POPUP_MODAL_TYPE: DialogModalType = "alert";
export const FIELD_POPUP_EDIT_TITLE: string = "Edit Field";
export const FIELD_POPUP_ADD_TITLE: string = "Add Field";
export const FIELD_POPUP_NAME_ID: string = "Name";
export const FIELD_POPUP_DESCRIPTION_ID: string = "Description";
export const FIELD_POPUP_TYPE_ID: string = "Type";
export const FIELD_POPUP_NAME_LABEL: string = "Name";
export const FIELD_POPUP_DESCRIPTION_LABEL: string = "Description";
export const FIELD_POPUP_TYPE_LABEL: string = "Type";
export const FIELD_POPUP_CLOSE_BUTTON_LABEL: string = "Close";
export const FIELD_POPUP_SAVE_BUTTON_LABEL: string = "Save";
export const FIELD_POPUP_CONFIRMATION_DIALOG_TITLE: string = "Confirm";
export const FIELD_POPUP_CONFIRMATION_DIALOG_CONTENT: string = "There are unsaved changes. Do you want to discard them?";
export const fieldTypes: FieldType[] = Object.values(FieldType);
//#endregion FieldPopup

//#region NavBar Routing Paths
export const PROJECTS_NAVIGATION_PATH: string = "/projects";
export const PROJECT_INFO_NAVIGATION_PATH: string = "/edit-project";
export const STAGES_NAVIGATION_PATH: string = "/stages";
export const USERS_NAVIGATION_PATH: string = "/users";
export const FIELDS_NAVIGATION_PATH: string = "/fields";
export const CHARTS_NAVIGATION_PATH: string = "/charts";
export const ACCESS_DENIED_NAVIGATION_PATH: string = "/access-denied";
//#endregion NavBar Routing Paths

//#region ConfirmationButton
export const DISCARD_BUTTON_LABEL: string = "Discard";
export const CONFIRMATION_DIALOG_POPUP_MODAL_TYPE: DialogModalType = "alert";
export const CONFIRMATION_DIALOG_CONTENT: string = "There are unsaved changes. Do you want to discard them?";
export const CONFIRMATION_DIALOG_TITLE: string = "Confirm action";
//#endregion ConfirmationButton

//#region Dialog
export const DIALOG_MODAL_TYPE_ALERT: DialogModalType | undefined = "alert"
//#endregion Dialog

//#region Placeholder text
export const SELECT_MEMBERS_PLACEHOLDER: string = "Select Members...";
export const SELECT_OWNER_PLACEHOLDER: string = "Select Owner...";
export const SELECT_FIELDS_PLACEHOLDER: string = "Select Fields...";
//#endregion Placeholder text

//#region AddProjectPopup
export const DEFAULT_SAVE_BUTTON_TEXT: string = "Save";
export const CLOSE_BUTTON_TEXT: string = "Close";
export const ADD_PROJECT_POPUP_TITLE: string = "Add Project";
//#endregion AddProjectPopup

//#region Add/Edit Popup Buttons
export const CANCEL_BUTTON_LABEL: string = "Cancel";
export const SAVE_BUTTON_LABEL: string = "Save";
//#endregion Add/Edit Popup Buttons

//#region MessageBar
export const REQUIRED_FIELDS_TITLE: string = "The following fields are required: ";
//#endregion MessageBar

//#region Toaster Ids
export const UPDATE_PROJECT_PAGE_TOASTER_ID: string = "updateProjectPageToasterId";
export const USERS_PAGE_TOASTER_ID: string = "usersPageToasterId"
export const PROJECT_PAGE_TOASTER_ID: string = "projectPageToasterId";
export const STAGES_PAGE_TOASTER_ID: string = "stagesPageToasterId";
export const ADD_PROJECT_POPUP_TOASTER_ID: string = "addProjectPopupToasterId";
export const CHARTS_PAGE_TOASTER_ID: string = "chartsPageToasterId";
export const CHART_PROJECTS_PER_STAGES_TOASTER_ID: string = "chartProjectsPerStages";
export const CHART_MEMBERS_PER_PROJECT_TOASTER_ID: string = "chartsMembersPerProjectToasterId";
//#endregion Toaster Ids

//#region Toast Titles
export const PROJECT_UPDATE_SUCCESS_MESSAGE: string = "Project updated";
export const PROJECT_UPDATE_FAIL_MESSAGE: string = "Project update failed";
export const PROJECT_ADD_SUCCESS_MESSAGE: string = "Project added";
export const FIELD_ADD_SUCCESS_MESSAGE: string = "Field added";
export const FIELD_UPDATE_SUCCESS_MESSAGE: string = "Field updated";
export const STAGE_ADD_SUCCESS_MESSAGE: string = "Stage added";
export const STAGE_UPDATE_SUCCESS_MESSAGE: string = "Stage updated";
export const USER_ADD_SUCCESS_MESSAGE: string = "User added";
export const USER_UPDATE_SUCCESS_MESSAGE: string = "User updated";
//#endregion Toast Titles

//#region ServicesContext
export const UNDEFINED_CONTEXT_ERROR_MESSAGE: string = "There was an error when accessing services.";
//#endregion ServicesContext

//#region LoadingList
export const SPINNER_LABEL_POSITION: "above" | "below" | "before" | "after" | undefined = "below";
export const SPINNER_LABEL: string = "Loading...";
export const LOAD_PROJECT_STAGE_INFO_MESSAGE: string = "Loading stages info...";
export const LOAD_PROJECT_DETAILS_MESSAGE: string = "Loading project details...";
export const DEFAULT_SPINNER_SIZE: 'extra-tiny' | 'tiny' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'huge' = "medium";
export const PROJECT_STAGES_INFO_SPINNER_SIZE: 'extra-tiny' | 'tiny' | 'extra-small' | 'small' | 'medium' | 'large' | 'extra-large' | 'huge' = "extra-tiny";
//#endregion LoadingList

//#region FieldsPage Error Message
export const FIELDS_LOAD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while loading fields.";
export const FIELDS_ADD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while adding a field.";
export const FIELDS_UPDATE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while updating a field.";
export const FIELDS_DELETE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while deleting the selected fields.";
//#endregion FieldsPage Error Message

//#region Toast Constants
export const ERROR_TITLE: string = "Error";
export const TOAST_INTENT_ERROR: ToastIntent | undefined = "error";
export const TOAST_TIMEOUT_VALUE: number = 2000;
//#region Toast Constants

//#region Projects Page Error Message
export const PROJECT_LOAD_DEFAULT_ERROR_MESSAGE: string = "There was an error when loading projects";
export const PROJECT_ADD_DEFAULT_ERROR_MESSAGE: string = "There was an error when adding a project";
export const PROJECT_DELETE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while deleting a project.";
//#endregion Projects Page Error Message

//#region Add Project Popup Error Message
export const ADD_PROJECT_POPUP_USERS_DEFAULT_ERROR_MESSAGE: string = "An error occured while loading owners and members.";
//#enregion Add Project Popup Error Message

//#region UsersPage Error Message
export const USERS_LOAD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while loading users.";
export const USER_ADD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while adding an user.";
export const USER_UPDATE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while updating an user.";
export const USER_DELETE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while delete an user.";
//#endregion UsersPage Error Message

//#region StagesPage Error Message
export const STAGES_LOAD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while loading stages."
export const STAGES_ADD_DEFAULT_ERROR_MESSAGE: string = "An error occurred while adding stage.";
export const STAGES_UPDATE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while updating a stage.";
export const STAGES_UPDATE_BULK_DEFAULT_ERROR_MESSAGE: string = "Failed to update stages."
export const STAGES_DELETE_DEFAULT_ERROR_MESSAGE: string = "An error occurred while deleting stages.";
//#endregion StagesPage Error Message

//#region EditProjectPage Error Message
export const UPDATE_PROJECT_DEFAULT_ERROR_MESSAGE: string = "An error occurred while updating the project.";
export const LOAD_PROJECT_DEFAULT_ERROR_MESSAGE: string = "An error occurred while loading the project.";
//#endregion EditProjectPage Error Message

//#region AccessDeniedPage
export const ACCES_DENIED_ERROR_CODE: number = 403;
export const ACCESS_DENIED_PAGE_TITLE: string = "Access Denied";
export const ACCESS_DENIED_PAGE_SUBTITLE: string = "It looks like you don't have the necessary permissions to access this page.";
export const ACCESS_DENIED_PAGE_SUBTITLE2: string = "Please check your credentials and try again, or contact your system administrator if you believe this is an error.";
//#endregion AccessDeniedPage

//#region Project property keys
export const PROJECT_OWNER_KEY: keyof IProject = "Owner";
export const PROJECT_MEMBERS_KEY: keyof IProject = "Members";
export const PROJECT_NAME_KEY: keyof IProject = "Name";
export const PROJECT_START_DATE_KEY: keyof IProject = "StartDate";
export const PROJECT_END_DATE_KEY: keyof IProject = "EndDate";
export const PROJECT_DESCRIPTION_KEY: keyof IProject = "Description";
//#endregion Project property keys

//#region ProjectsList
export const PROJECT_STATUS_DRAFT: string = "Draft";
export const PROJECT_STATUS_APPROVED: string = "Approved";
export const PROJECT_STATUS_REJECTED: string = "Rejected";
export const PROJECT_STATUS_SUBMITTED: string = "Submitted";
//#endregion ProjectsList

//#region TabList
export const USERS_PER_ROLE_TAB_TITLE: string = "Users per role";
export const USERS_PER_ROLE_TAB_VALUE: string = "userPerRole";
export const PROJECT_PER_STAGE_TAB_TITLE: string = "Projects per stage";
export const PROJECT_PER_STAGE_TAB_VALUE: string = "projectsPerStage";
export const MEMBERS_PER_PROJECT_TITLE: string = "Members per project";
export const MEMBERS_PER_PROJECT_VALUE: string = "membersPerProject";
export const PROJECTS_TIMELINE_STATUS_TAB_TITLE: string = "Projects timeline";
export const PROJECTS_TIMELINE_STATUS_TAB_VALUE: string = "projectsTimelineStatus";
//#endregion TabList

//#region ChartLegend
export const PROJECT_STATUS_CHART_TITLE: string = "Projects by status";
export const PROJECT_STATUS_DATA_HEADER: (string | number)[] = ['Status', 'Number of Projects for each status'];
export const PROJECT_STATUS_CHART_TYPE: GoogleChartWrapperChartType | undefined = "PieChart";
export const PROJECT_TIMELINE_CHART_TYPE: GoogleChartWrapperChartType | undefined = "Timeline";
export const CHART_LEGEND_ADMINISTRATOR: string = "Administrator";
export const CHART_LEGEND_PROJECT_OWNER: string = "Project Owner";
export const CHART_LEGEND_PROJECT_MEMBER: string = "Project Member";
export const CHART_MEMBERS_PER_PROJECT_DROPDOWN_PLACEHOLDER: string = "Select a project";
//#endregion ChartLegend

//#region LandingPage
const RAUL_IMAGE_SRC: string = "Images/raul.png";
const DENISA_IMAGE_SRC: string = "Images/denisa.png";
const MALINA_IMAGE_SRC: string = "Images/malina.png";
const MARTON_IMAGE_SRC: string = "Images/marton.png";
const TONY_IMAGE_SRC: string = "Images/tony.png";
const DARIA_IMAGE_SRC: string = "Images/daria.png";
export const CENTER_IMAGE_SRC: string = "Images/internstellar-logo.png";
export const CENTER_IMAGE_HEIGHT: number = 200;
export const CENTER_IMAGE_WIDTH: number = 300;
export const teamImagePaths: string[] = [RAUL_IMAGE_SRC, DENISA_IMAGE_SRC, DARIA_IMAGE_SRC, MALINA_IMAGE_SRC, MARTON_IMAGE_SRC, TONY_IMAGE_SRC];
//#endregion LandingPage

//#region Projects Timeline Chart
export const CHART_PROJECTS_TIMELINE_PLACEHOLDER: string = "Select projects...";
export const CHART_COLUMN_STRING_TYPE: string = "string";
export const CHART_COLUMN_DATE_TYPE: string = "date";
export const CHART_NAME_COLUMN_ID: string = "Project Name";
export const CHART_START_DATE_COLUMN_ID: string = "Start Date";
export const CHART_END_DATE_COLUMN_ID: string = "End Date";
export const CHART_READY_EVENTNAME: GoogleVizEventName = "ready";
//#endregion Projects Timeline Chart

//#region Users List
export const SORT_DIRECTION: SortDirection = "ascending";
//#endregion Users List