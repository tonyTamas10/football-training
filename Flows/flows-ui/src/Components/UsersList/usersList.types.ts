import { TableRowId } from "@fluentui/react-components";
import { IUser } from "../../Models/IUser";

export interface IUsersListProps {
    users: IUser[];
    shouldClearSelection: boolean;
    isLoading: boolean;
    onSelectionChange: (selectedItemIds: Set<TableRowId>) => void;
};