import { createTableColumn, TableCellLayout, TableColumnDefinition, Tooltip } from "@fluentui/react-components";
import { tooltipContainerClassName, tooltipContentClassName } from "../classNameConstants";
import { PROJECT_STATUS_APPROVED, PROJECT_STATUS_DRAFT, PROJECT_STATUS_REJECTED, PROJECT_STATUS_SUBMITTED, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP, USER_ROLE_ADMINISTRATOR, USER_ROLE_PROJECT_MEMBER, USER_ROLE_PROJECT_OWNER } from "../constants";
import { ColumnType } from "../Enums/ColumnType";
import { ProjectStatus } from "../Enums/ProjectStatus";
import { Role } from "../Enums/Role";
import { ColumnValue, IColumnData, ItemModel } from "../types";
import { onFormatDate } from "./dateUtils";

const getCompareFunction = (columnType: ColumnType, getValue: (item: ItemModel) => any): CompareFunction => {
    switch (columnType) {
        case ColumnType.Number:
            return (first: ItemModel, second: ItemModel): number => {
                return getValue(first) - getValue(second);
            };
        case ColumnType.Date:
            return (first: ItemModel, second: ItemModel): number => {
                const firstValue: Date = getValue(first) || "";
                const secondValue: Date = getValue(second) || "";
                return firstValue.getTime() - secondValue.getTime();
            };
        default:
            return (first: ItemModel, second: ItemModel): number => {
                const firstValue = getValue(first) || "";
                const secondValue = getValue(second) || "";
                return firstValue.localeCompare(secondValue);
            };
    }
};

const getCustomTableColumn = (columnData: IColumnData): TableColumnDefinition<ItemModel> => {
    const columnDefiniton: TableColumnDefinition<ItemModel> = createTableColumn<ItemModel>({
        columnId: columnData.columnId,
        renderHeaderCell: (): React.ReactNode => {
            return (
                <TableCellLayout truncate>
                    {columnData.name}
                </TableCellLayout>
            );
        },
        renderCell: (item: ItemModel): React.ReactNode => {
            const value: ColumnValue = columnData.getValue(item);

            return (
                <TableCellLayout truncate {...(columnData.media ? { media: columnData.media(item) } : {})}>
                    <Tooltip
                        positioning={TOOLTIP_POSITIONING}
                        content={
                            {
                                children:
                                    <div className={tooltipContentClassName}>
                                        {
                                            columnData.type === ColumnType.Date
                                                ? onFormatDate(value as Date) || ""
                                                : value as string || ""
                                        }
                                    </div>,
                                className: tooltipContainerClassName
                            }
                        }
                        relationship={TOOLTIP_RELATIONSHIP}
                    >
                        <span>
                            {
                                columnData.type === ColumnType.Date
                                    ? onFormatDate(value as Date) || ""
                                    : value as string || ""
                            }
                        </span>
                    </Tooltip>
                </TableCellLayout>
            )
        }
    });

    if (columnData.isSortable)
        columnDefiniton.compare = getCompareFunction(columnData.type, columnData.getValue);

    return columnDefiniton;
};

export const getTableColumns = (columnsData: IColumnData[]): TableColumnDefinition<ItemModel>[] => {
    return columnsData.map((columnData: IColumnData) => {
        return getCustomTableColumn(columnData);
    });
};

export type CompareFunction = (firstStage: ItemModel, secondStage: ItemModel) => number;

export const roleToString = (role: Role): string => {
    switch (role) {
        case Role.Administrator:
            return USER_ROLE_ADMINISTRATOR;
        case Role.ProjectOwner:
            return USER_ROLE_PROJECT_OWNER;
        case Role.ProjectMember:
            return USER_ROLE_PROJECT_MEMBER;
        default:
            return "";
    }
};

export const statusToString = (status: ProjectStatus): string => {
    switch (status) {
        case ProjectStatus.Draft:
            return PROJECT_STATUS_DRAFT;
        case ProjectStatus.Approved:
            return PROJECT_STATUS_APPROVED;
        case ProjectStatus.Rejected:
            return PROJECT_STATUS_REJECTED;
        case ProjectStatus.Submitted:
            return PROJECT_STATUS_SUBMITTED;
        default:
            return "";
    }
};