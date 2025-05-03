import { DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import { ReactNode, useEffect, useState } from "react";
import { CHECKBOX_INDICATOR_SIZE, DATAGRID_SELECTIONMODE_MULTISELECT, DESCRIPTION_HEADER, DESCRIPTION_HEADER_ID, NAME_HEADER, NAME_HEADER_ID, TYPE_HEADER, TYPE_HEADER_ID } from "../../Library/constants";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { FieldType } from "../../Library/Enums/FieldType";
import { IColumnData, ItemModel } from "../../Library/types";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { IField } from "../../Models/IField";
import { columnSizingOptions, fieldListContainerClassName } from "./fieldsList.styles";
import { IFieldsListProps } from "./fieldsList.types";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";

export const ScheduleList = (props: IFieldsListProps): JSX.Element => {
    const dataGridRowSelectionCell: object = {
        checkboxIndicator: {
            size: CHECKBOX_INDICATOR_SIZE
        }
    };

    const columnsData: IColumnData[] = [
        {
            columnId: NAME_HEADER_ID,
            type: ColumnType.String,
            name: NAME_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => (item as IField).Name
        },
        {
            columnId: TYPE_HEADER_ID,
            type: ColumnType.String,
            name: TYPE_HEADER,
            isSortable: false,
            getValue: (item: ItemModel): FieldType => (item as IField).Type
        },
        {
            columnId: DESCRIPTION_HEADER_ID,
            type: ColumnType.String,
            name: DESCRIPTION_HEADER,
            isSortable: false,
            getValue: (item: ItemModel): string => (item as IField).Description ?? ""
        }
    ];

    const columns: TableColumnDefinition<IField>[] = getTableColumns(columnsData);

    const [selectedItemsIds, setSelectedItemsIds] = useState<Set<TableRowId>>(new Set<TableRowId>());

    useEffect((): void => {
        if (props.shouldClearSelection) {
            props.onSelectionChange(new Set<TableRowId>());
            setSelectedItemsIds(new Set<TableRowId>());
        }
    }, [props.shouldClearSelection]);

    const onSelectionChange = (_: React.MouseEvent | React.KeyboardEvent, data: OnSelectionChangeData): void => {
        setSelectedItemsIds(data.selectedItems);
        props.onSelectionChange(data.selectedItems);
    };

    return (
        <div className={fieldListContainerClassName}>
            {props.isLoading || props.isFetching
                ? <LoadingSpinner />
                : <DataGrid
                    items={props.fields}
                    selectedItems={selectedItemsIds}
                    columns={columns}
                    sortable
                    getRowId={(field: IField): TableRowId => field.FieldUid}
                    onSelectionChange={onSelectionChange}
                    selectionMode={DATAGRID_SELECTIONMODE_MULTISELECT}
                    resizableColumns
                    columnSizingOptions={columnSizingOptions}
                    resizableColumnsOptions={{
                        autoFitColumns: false
                    }}>
                    <DataGridHeader>
                        <DataGridRow
                            selectionCell={dataGridRowSelectionCell}
                        >
                            {({ renderHeaderCell }): ReactNode => (
                                <DataGridHeaderCell>
                                    {renderHeaderCell()}
                                </DataGridHeaderCell>
                            )}
                        </DataGridRow>
                    </DataGridHeader>
                    <DataGridBody<IField>>
                        {({ item, rowId }) => (
                            <DataGridRow<IField>
                                key={rowId}
                                selectionCell={dataGridRowSelectionCell}
                            >
                                {({ renderCell }): ReactNode => (
                                    <DataGridCell>
                                        {renderCell(item)}
                                    </DataGridCell>
                                )}
                            </DataGridRow>
                        )}
                    </DataGridBody>
                </DataGrid>
            }
        </div>
    );
};