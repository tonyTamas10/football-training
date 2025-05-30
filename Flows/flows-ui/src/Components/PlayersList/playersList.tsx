import { DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import * as React from "react";
import { useEffect, useState } from "react";
import { BaseFoot } from "../../Library/Enums/BaseFoot";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { AGE_HEADER, AGE_HEADER_ID, BASE_FOOT_HEADER, BASE_FOOT_HEADER_ID, HEIGHT_HEADER, HEIGHT_HEADER_ID, NAME_HEADER, NAME_HEADER_ID, NATIONALITY_HEADER, NATIONALITY_HEADER_ID, POSITION_HEADER, POSITION_HEADER_ID, WEIGHT_HEADER, WEIGHT_HEADER_ID } from "../../Library/constants";
import { DATA_GRID_FOCUS_MODE, DATA_GRID_SELECTION_MODE, dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { IPlayer } from "../../Models/IPlayer";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, tableContainerClassName } from "./playersList.styles";
import { IPlayersListProps } from "./playersList.types";
import { Position } from "../../Library/Enums/Position";

export const columnArray: IColumnData[] = [
	{
		columnId: NAME_HEADER_ID,
		name: NAME_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IPlayer).Name
	},
	{
		columnId: AGE_HEADER_ID,
		name: AGE_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IPlayer).Age.toString()
	},
	{
		columnId: NATIONALITY_HEADER_ID,
		name: NATIONALITY_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IPlayer).Nationality
	},
	{
		type: ColumnType.String,
		name: POSITION_HEADER,
		columnId: POSITION_HEADER_ID,
		getValue: (item: ItemModel): string => Position[(item as IPlayer).Position],
		isSortable: false
	},
	{
		columnId: HEIGHT_HEADER_ID,
		name: HEIGHT_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IPlayer).Height.toString()
	},
	{
		columnId: WEIGHT_HEADER_ID,
		name: WEIGHT_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IPlayer).Weight.toString()
	},
	{
		columnId: BASE_FOOT_HEADER_ID,
		name: BASE_FOOT_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => BaseFoot[(item as IPlayer).BaseFoot]
	}
];

const PlayersList: React.FC<IPlayersListProps> = (props: IPlayersListProps): JSX.Element => {
	const columns: TableColumnDefinition<IPlayer>[] = getTableColumns(columnArray);

	const [selectedItemsIds, setSelectedItemsIds] = useState<Set<TableRowId>>(new Set<TableRowId>());

	useEffect((): void => {
		if (props.shouldClearSelection) {
			props.onSelectionChange && props.onSelectionChange(new Set<TableRowId>());
			setSelectedItemsIds(new Set<TableRowId>());
		}
	}, [props.shouldClearSelection]);

	const onSelectionChange = (_: React.MouseEvent | React.KeyboardEvent, data: OnSelectionChangeData): void => {
		setSelectedItemsIds(data.selectedItems);
		props.onSelectionChange && props.onSelectionChange(data.selectedItems);
	};

	const onPlayerClick = (playerUid: string): void => {
		if (!props.onPlayerClick || !playerUid)
			return;

		props.onPlayerClick(playerUid);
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
							<DataGridRow selectionCell={props.shouldShowCheckbox === false ? null : dataGridRowSelectionCell}>
								{({ renderHeaderCell }: { renderHeaderCell: () => React.ReactNode; }) => (
									<DataGridHeaderCell>{renderHeaderCell()}</DataGridHeaderCell>
								)}
							</DataGridRow>
						</DataGridHeader>
						<DataGridBody<IPlayer>>
							{({ item, rowId }: { item: IPlayer; rowId: string | number; }) => (
								<DataGridRow<IPlayer> key={rowId} onClick={(): void => onPlayerClick(item.PlayerUid)} selectionCell={props.shouldShowCheckbox === false ? null : dataGridRowSelectionCell}>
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