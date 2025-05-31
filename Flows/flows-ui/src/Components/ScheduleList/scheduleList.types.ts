import { TableRowId } from "@fluentui/react-components";
import { ITrainingResults } from "../../Models/ITrainingResults";

export interface IScheduleListProps {
    trainings: ITrainingResults[];
    selectedItems: Set<TableRowId>;
    isLoading: boolean;
    isFetching: boolean;
    shouldClearSelection: boolean;
    playersTrainingResults: ITrainingResults[];
    onSelectionChange: (selectedItems: Set<TableRowId>) => void;
    onOpenPlayerTrainingResults: (training: ITrainingResults) => void;
};