import { TableRowId } from "@fluentui/react-components";
import { IField } from "../../Models/IField";

export interface IFieldsListProps {
    fields: IField[];
    selectedItems: Set<TableRowId>;
    isLoading: boolean;
    isFetching: boolean;
    shouldClearSelection: boolean;
    onSelectionChange: (selectedItems: Set<TableRowId>) => void;
};