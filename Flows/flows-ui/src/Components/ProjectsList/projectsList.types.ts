import { TableRowId } from "@fluentui/react-components";
import { IProject } from "../../Models/IProject";

export interface IProjectsListProps {
	projects: IProject[];
	isLoading: boolean;
	onSelectionChange: (selectedItems: Set<TableRowId>) => void;
	shouldClearSelection: boolean;
};