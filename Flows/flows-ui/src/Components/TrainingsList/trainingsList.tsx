import { DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, TableRowId } from "@fluentui/react-components";
import { useEffect, useState } from "react";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { Position } from "../../Library/Enums/Position";
import { TrainingType } from "../../Library/Enums/TrainingType";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { DATAGRID_FOCUSMODE_COMPOSITE, DATAGRID_SELECTIONMODE_MULTISELECT, DESCRIPTION_HEADER, DESCRIPTION_HEADER_ID, NAME_HEADER, NAME_HEADER_ID, POSITION_HEADER, POSITION_HEADER_ID, TRAINING_TYPE_HEADER, TRAINING_TYPE_HEADER_ID } from "../../Library/constants";
import { dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { ITraining } from "../../Models/ITraining";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, dataGridExternContainerClassName } from "./trainingsList.styles";
import { ITrainingsListProps } from "./trainingsList.types";

export const TrainingsList = (props: ITrainingsListProps): JSX.Element => {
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
            getValue: (item: ItemModel): string => (item as ITraining).Name,
            isSortable: false
        },
        {
            type: ColumnType.String,
            name: DESCRIPTION_HEADER,
            columnId: DESCRIPTION_HEADER_ID,
            getValue: (item: ItemModel): string => (item as ITraining).Description ?? '',
            isSortable: false
        },
        {
            type: ColumnType.String,
            name: POSITION_HEADER,
            columnId: POSITION_HEADER_ID,
            getValue: (item: ItemModel): string => Position[(item as ITraining).Position],
            isSortable: false
        },
        {
            type: ColumnType.String,
            name: TRAINING_TYPE_HEADER,
            columnId: TRAINING_TYPE_HEADER_ID,
            getValue: (item: ItemModel): string => TrainingType[(item as ITraining).TrainingType],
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
                    items={props.trainings}
                    columns={getTableColumns(columnsData)}
                    sortable
                    focusMode={DATAGRID_FOCUSMODE_COMPOSITE}
                    selectionMode={DATAGRID_SELECTIONMODE_MULTISELECT}
                    resizableColumns
                    columnSizingOptions={columnSizingOptions}
                    getRowId={(training: ITraining) => training.TrainingUid}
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
                    <DataGridBody<ITraining>>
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