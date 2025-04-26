import { TableRowId } from "@fluentui/react-components";
import { ITraining } from "../../Models/ITraining";

export interface ITrainingsListProps {
    shouldClearSelection: boolean;
    trainings: ITraining[];
    isLoading: boolean;
    onSelectionChange: (selectedItems: Set<TableRowId>) => void;
};