import { TableRowId } from "@fluentui/react-components";
import { ITraining } from "../../Models/ITraining";

export interface IScheduleListProps {
    trainings: ITraining[];
    selectedItems: Set<TableRowId>;
    isLoading: boolean;
    isFetching: boolean;
    shouldClearSelection: boolean;
    onSelectionChange: (selectedItems: Set<TableRowId>) => void;
};