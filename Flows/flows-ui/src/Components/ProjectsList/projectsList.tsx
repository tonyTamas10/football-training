import { Avatar, DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, Slot, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import * as React from "react";
import { useEffect, useState } from "react";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { getTableColumns, statusToString } from "../../Library/Utils/listColumnUtils";
import { CURRENT_STAGE_COLUMN_ID, CURRENT_STAGE_TABLE_HEADER, DESCRIPTION_HEADER, DESCRIPTION_HEADER_ID, END_DATE_COLUMN_ID, END_DATE_TABLE_HEADER, MEMBERS_COLUMN_ID, MEMBERS_TABLE_HEADER, NAME_HEADER, NAME_HEADER_ID, OWNER_COLUMN_ID, OWNER_TABLE_HEADER, START_DATE_COLUMN_ID, START_DATE_TABLE_HEADER, STATUS_COLUMN_ID, STATUS_TABLE_HEADER } from "../../Library/constants";
import { DATA_GRID_FOCUS_MODE, DATA_GRID_SELECTION_MODE, dataGridRowSelectionCell } from "../../Library/styleConstants";
import { IColumnData, ItemModel } from "../../Library/types";
import { IProject } from "../../Models/IProject";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, tableContainerClassName } from "./projectsList.styles";
import { IProjectsListProps } from "./projectsList.types";

const columnArray: IColumnData[] = [
	{
		columnId: NAME_HEADER_ID,
		name: NAME_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => (item as IProject).Name
	},
	{
		columnId: DESCRIPTION_HEADER_ID,
		name: DESCRIPTION_HEADER,
		type: ColumnType.String,
		isSortable: false,
		getValue: (item: ItemModel): string => (item as IProject).Description ?? '',
	},
	{
		columnId: START_DATE_COLUMN_ID,
		name: START_DATE_TABLE_HEADER,
		type: ColumnType.Date,
		isSortable: true,
		getValue: (item: ItemModel): Date => new Date((item as IProject).StartDate)
	},
	{
		columnId: END_DATE_COLUMN_ID,
		name: END_DATE_TABLE_HEADER,
		type: ColumnType.Date,
		isSortable: true,
		getValue: (item: ItemModel): Date => new Date((item as IProject).EndDate)
	},
	{
		columnId: OWNER_COLUMN_ID,
		name: OWNER_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => (item as IProject)?.Owner?.Name ?? "",
		media: (item: ItemModel): Slot<"span"> => {
			const project = item as IProject;
			return project?.Owner
				? <Avatar aria-label={project.Owner.Name} name={project.Owner.Name} />
				: "";
		}
	},
	{
		columnId: MEMBERS_COLUMN_ID,
		name: MEMBERS_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => (item as IProject).Members.map(({ Name }) => Name).join(", ")
	},
	{
		columnId: CURRENT_STAGE_COLUMN_ID,
		name: CURRENT_STAGE_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => (item as IProject).CurrentStage.Name
	},
	{
		columnId: STATUS_COLUMN_ID,
		name: STATUS_TABLE_HEADER,
		type: ColumnType.String,
		isSortable: true,
		getValue: (item: ItemModel): string => statusToString((item as IProject).Status)
	}
];

const ProjectsList: React.FC<IProjectsListProps> = (props: IProjectsListProps): JSX.Element => {
	const columns: TableColumnDefinition<IProject>[] = getTableColumns(columnArray);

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
						items={props.projects}
						onSelectionChange={onSelectionChange}
						columns={columns}
						sortable
						selectionMode={DATA_GRID_SELECTION_MODE}
						getRowId={(project: IProject): string => project.ProjectUid}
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
						<DataGridBody<IProject>>
							{({ item, rowId }: { item: IProject; rowId: string | number; }) => (
								<DataGridRow<IProject> key={rowId} selectionCell={dataGridRowSelectionCell}>
									{({ renderCell }: { renderCell: (item: IProject) => React.ReactNode; }) => (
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

export default ProjectsList;