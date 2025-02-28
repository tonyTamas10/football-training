import { Avatar, DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridProps, DataGridRow, OnSelectionChangeData, Slot, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import React, { useEffect, useState } from "react";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { getTableColumns, roleToString } from "../../Library/Utils/listColumnUtils";
import { DATAGRID_FOCUSMODE_COMPOSITE, DATAGRID_SELECTIONMODE_MULTISELECT, NAME_HEADER, NAME_HEADER_ID, ROLE_HEADER, ROLE_HEADER_ID, SORT_DIRECTION, USERNAME_HEADER, USERNAME_HEADER_ID } from "../../Library/constants";
import { dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { IUser } from "../../Models/IUser";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { avatarClassName, columnSizingOptions, dataGridContainerClassName } from "./usersList.styles";
import { IUsersListProps } from "./usersList.types";

export const UsersList = (props: IUsersListProps): JSX.Element => {
    const [selectedItemsIds, setSelectedItemsIds] = useState<Set<TableRowId>>(new Set<TableRowId>());
    const [sortState, setSortState] = useState<Parameters<NonNullable<DataGridProps["onSortChange"]>>[1]>({
        sortColumn: NAME_HEADER_ID,
        sortDirection: SORT_DIRECTION
    });

    useEffect((): void => {
        if (props.shouldClearSelection) {
            props.onSelectionChange(new Set<TableRowId>());
            setSelectedItemsIds(new Set<TableRowId>());
        }
    }, [props.shouldClearSelection]);

    const onSortChange: DataGridProps["onSortChange"] = (_: React.MouseEvent<Element, MouseEvent>, nextSortState): void => setSortState(nextSortState);

    const columnsData: IColumnData[] = [
        {
            columnId: NAME_HEADER_ID,
            type: ColumnType.String,
            name: NAME_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => (item as IUser).Name,
            media: (item: ItemModel): Slot<"span"> => <Avatar name={item.Name} className={avatarClassName} />
        },
        {
            columnId: USERNAME_HEADER_ID,
            type: ColumnType.String,
            name: USERNAME_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => (item as IUser).Username
        },
        {
            columnId: ROLE_HEADER_ID,
            type: ColumnType.String,
            name: ROLE_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => roleToString((item as IUser).Role)
        }
    ];

    const columns: TableColumnDefinition<ItemModel>[] = getTableColumns(columnsData);

    const onSelectionChange = (_: React.MouseEvent | React.KeyboardEvent, data: OnSelectionChangeData): void => {
        setSelectedItemsIds(data.selectedItems);
        props.onSelectionChange(data.selectedItems);
    };

    return (
        <div className={dataGridContainerClassName}>
            {props.isLoading
                ? <LoadingSpinner />
                : <DataGrid
                    items={props.users}
                    columns={columns}
                    sortable
                    getRowId={(user: IUser): string => user.UserUid}
                    selectionMode={DATAGRID_SELECTIONMODE_MULTISELECT}
                    onSelectionChange={onSelectionChange}
                    resizableColumns
                    focusMode={DATAGRID_FOCUSMODE_COMPOSITE}
                    columnSizingOptions={columnSizingOptions}
                    selectedItems={selectedItemsIds}
                    resizableColumnsOptions={{
                        autoFitColumns: false,
                    }}
                    sortState={sortState}
                    onSortChange={onSortChange}
                >
                    <DataGridHeader>
                        <DataGridRow selectionCell={dataGridRowSelectionCell} >
                            {({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode }) => (
                                <DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
                            )}
                        </DataGridRow>
                    </DataGridHeader>
                    <DataGridBody<IUser>>
                        {({ item, rowId }: { item: ItemModel; rowId: string | number }) => (
                            <DataGridRow<ItemModel>
                                key={rowId}
                                selectionCell={dataGridRowSelectionCell} >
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