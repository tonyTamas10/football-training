import { Avatar, DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, Slot, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import * as React from "react";
import { useEffect, useState } from "react";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { CURRENT_TRAINING_COLUMN_ID, CURRENT_TRAINING_TABLE_HEADER, DESCRIPTION_HEADER, DESCRIPTION_HEADER_ID, END_DATE_COLUMN_ID, END_DATE_TABLE_HEADER, MEMBERS_COLUMN_ID, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_HEADER_ID, OWNER_COLUMN_ID, OWNER_TABLE_HEADER, START_DATE_COLUMN_ID, START_DATE_TABLE_HEADER, STATUS_COLUMN_ID, STATUS_TABLE_HEADER } from "../../Library/constants";
import { DATA_GRID_FOCUS_MODE, DATA_GRID_SELECTION_MODE, dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, tableContainerClassName } from "./playersList.styles";
import { IPlayer } from "../../Models/IPlayer";
import { IPlayersListProps } from "./playersList.types";

const columnArray: IColumnData[] = [
	{
		columnId: NAME_HEADER_ID,
		name: NAME_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => (item as IPlayer).Name
	},
	{
		columnId: DESCRIPTION_HEADER_ID,
		name: DESCRIPTION_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => '',
	},
	{
		columnId: START_DATE_COLUMN_ID,
		name: START_DATE_TABLE_HEADER,
		type: ColumnType.Date,
		isSortable: true,
		getValue: (item: ItemModel): Date => new Date()
	},
	{
		columnId: END_DATE_COLUMN_ID,
		name: END_DATE_TABLE_HEADER,
		type: ColumnType.Date,
		isSortable: true,
		getValue: (item: ItemModel): Date => new Date()
	},
	{
		columnId: OWNER_COLUMN_ID,
		name: OWNER_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => "",
		media: (item: ItemModel): Slot<"span"> => {
			const project = item as IPlayer;
			return "";
		}
	},
	{
		columnId: MEMBERS_COLUMN_ID,
		name: MEMBERS_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => ""
	},
	{
		columnId: CURRENT_TRAINING_COLUMN_ID,
		name: CURRENT_TRAINING_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => ""
	},
	{
		columnId: STATUS_COLUMN_ID,
		name: STATUS_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => ""
	}
];

const PlayersList: React.FC<IPlayersListProps> = (props: IPlayersListProps): JSX.Element => {
	const columns: TableColumnDefinition<IPlayer>[] = getTableColumns(columnArray);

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
		<div className={tableContainerClassName}>
			{
				props.isLoading
					? <LoadingSpinner />
					: <DataGrid
						items={props.players}
						onSelectionChange={onSelectionChange}
						columns={columns}
						sortable
						selectionMode={DATA_GRID_SELECTION_MODE}
						getRowId={(player: IPlayer): string => player.PlayerUid}
						focusMode={DATA_GRID_FOCUS_MODE}
						selectedItems={selectedItemsIds}
						columnSizingOptions={columnSizingOptions}
						resizableColumns
						resizableColumnsOptions={{
							autoFitColumns: false,
						}}
					>
						<DataGridHeader>
							<DataGridRow selectionCell={dataGridRowSelectionCell}>
								{({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode; }) => (
									<DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
								)}
							</DataGridRow>
						</DataGridHeader>
						<DataGridBody<IPlayer>>
							{({ item, rowId }: { item: IPlayer; rowId: string | number; }) => (
								<DataGridRow<IPlayer> key={rowId} selectionCell={dataGridRowSelectionCell}>
									{({ renderCell }: { renderCell: (item: IPlayer) => React.ReactNode; }) => (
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

export default PlayersList;