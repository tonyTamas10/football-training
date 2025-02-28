import { TableRowId } from "@fluentui/react-components";
import { IStage } from "../../Models/IStage";

export interface IStagesListProps {
    shouldClearSelection: boolean;
    stages: IStage[];
    isLoading: boolean;
    onSelectionChange: (selectedItems: Set<TableRowId>) => void;
};