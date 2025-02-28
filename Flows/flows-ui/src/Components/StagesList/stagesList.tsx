import { DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, TableRowId } from "@fluentui/react-components";
import { useEffect, useState } from "react";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { DATAGRID_FOCUSMODE_COMPOSITE, DATAGRID_SELECTIONMODE_MULTISELECT, DESCRIPTION_HEADER, DESCRIPTION_HEADER_ID, NAME_HEADER, NAME_HEADER_ID, ORDER_HEADER, ORDER_HEADER_ID } from "../../Library/constants";
import { dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { IStage } from "../../Models/IStage";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, dataGridExternContainerClassName } from "./stagesList.styles";
import { IStagesListProps } from "./stagesList.types";

export const StagesList = (props: IStagesListProps): JSX.Element => {
    const [selectedItemsIds, setSelectedItemsIds] = useState<Set<TableRowId>>(new Set<TableRowId>());

    useEffect((): void => {
        if (props.shouldClearSelection) {
            props.onSelectionChange(new Set<TableRowId>());
            setSelectedItemsIds(new Set<TableRowId>());
        }
    }, [props.shouldClearSelection]);

    const columnsData: IColumnData[] = [
        {
            type: ColumnType.String,
            name: NAME_HEADER,
            columnId: NAME_HEADER_ID,
            getValue: (item: ItemModel): string => (item as IStage).Name,
            isSortable: false
        },
        {
            type: ColumnType.String,
            name: DESCRIPTION_HEADER,
            columnId: DESCRIPTION_HEADER_ID,
            getValue: (item: ItemModel): string => (item as IStage).Description ?? '',
            isSortable: false
        },
        {
            type: ColumnType.Number,
            name: ORDER_HEADER,
            columnId: ORDER_HEADER_ID,
            getValue: (item: ItemModel): string => String((item as IStage).Order ?? ''),
            isSortable: false
        }
    ];

    const onSelectionChange = (_: React.MouseEvent | React.KeyboardEvent, data: OnSelectionChangeData): void => {
        setSelectedItemsIds(data.selectedItems);
        props.onSelectionChange(data.selectedItems);
    };

    return (
        <div className={dataGridExternContainerClassName}>
            {props.isLoading
                ? <LoadingSpinner />
                : <DataGrid
                        items={props.stages}
                        columns={getTableColumns(columnsData)}
                        sortable
                        focusMode={DATAGRID_FOCUSMODE_COMPOSITE}
                        selectionMode={DATAGRID_SELECTIONMODE_MULTISELECT}
                        resizableColumns
                        columnSizingOptions={columnSizingOptions}
                        getRowId={(stage: IStage) => stage.StageUid}
                        resizableColumnsOptions={{
                            autoFitColumns: false,
                        }}
                        selectedItems={selectedItemsIds}
                        onSelectionChange={onSelectionChange}
                    >
                        <DataGridHeader>
                            <DataGridRow selectionCell={dataGridRowSelectionCell}>
                                {({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode }) => (
                                    <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                                )}
                            </DataGridRow>
                        </DataGridHeader>
                        <DataGridBody<IStage>>
                            {({ item, rowId }: { item: ItemModel; rowId: string | number }) => (
                                <DataGridRow
                                    key={rowId}
                                    selectionCell={dataGridRowSelectionCell}>
                                    {({ renderCell }: { renderCell: (item: ItemModel) => React.ReactNode }) => (
                                        <DataGridCell>{renderCell(item)}</DataGridCell>
                                    )}
                                </DataGridRow>
                            )}
                        </DataGridBody>
                    </DataGrid>
            }
        </div>
    );
};