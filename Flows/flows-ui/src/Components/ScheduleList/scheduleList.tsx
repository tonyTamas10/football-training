import { DataGrid, DataGridBody, DataGridCell, DataGridHeader, DataGridHeaderCell, DataGridRow, OnSelectionChangeData, TableColumnDefinition, TableRowId } from "@fluentui/react-components";
import { ReactNode, useEffect, useState } from "react";
import { CHECKBOX_INDICATOR_SIZE, NAME_HEADER, NAME_HEADER_ID, PLAYERS_COUNT_HEADER, PLAYERS_COUNT_HEADER_ID, TIME_HEADER, TIME_HEADER_ID, TRAINING_TYPE_HEADER, TRAINING_TYPE_HEADER_ID } from "../../Library/constants";
import { ColumnType } from "../../Library/Enums/ColumnType";
import { TrainingType } from "../../Library/Enums/TrainingType";
import { IColumnData, ItemModel } from "../../Library/types";
import { getTableColumns } from "../../Library/Utils/listColumnUtils";
import { IField } from "../../Models/IField";
import { ITraining } from "../../Models/ITraining";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { LoadingSpinner } from "../LoadingSpinner/loadingSpinner";
import { columnSizingOptions, fieldListContainerClassName } from "./scheduleList.styles";
import { IScheduleListProps } from "./scheduleList.types";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import React from "react";

export const ScheduleList = (props: IScheduleListProps): JSX.Element => {

    const context: IServices = useServicesContext();

    const { data: trainingsResult, queryKey: trainingsResultKey, isLoading: isTrainingsResultLoading, error: trainingsError } = useFetchQuery(context.trainingsService.GetAll());

    const columnsData: IColumnData[] = [
        {
            columnId: NAME_HEADER_ID,
            type: ColumnType.String,
            name: NAME_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => (item as ITrainingResults).Name
        },
        {
            columnId: TIME_HEADER_ID,
            type: ColumnType.String,
            name: TIME_HEADER,
            isSortable: true,
            getValue: (item: ItemModel): string => {
                const startDate: string = new Date((item as ITrainingResults).StartTime).toLocaleTimeString();
                const duration: number = (item as ITraining).Duration;
                const endDate: string = new Date(new Date((item as ITrainingResults).StartTime).getTime() + duration * 1000).toLocaleTimeString();
                return `${startDate} - ${endDate}`;
            }
        },
        {
            columnId: TRAINING_TYPE_HEADER_ID,
            type: ColumnType.String,
            name: TRAINING_TYPE_HEADER,
            isSortable: false,
            getValue: (item: ItemModel): string => getTrainingType((item as ITraining).TrainingUid)
        },
        {
            columnId: PLAYERS_COUNT_HEADER_ID,
            type: ColumnType.Number,
            name: PLAYERS_COUNT_HEADER,
            isSortable: false,
            getValue: (item: ItemModel): string => getPlayersCount((item as ITraining).TrainingUid).toString()
        }
    ];

    const getPlayersCount = (trainingUid: string): number => {
        if (!props.playersTrainingResults)
            return 0;

        return props.playersTrainingResults.filter((result: ITrainingResults): boolean => result.TrainingUid === trainingUid).length;
    };

    const getTrainingType = (trainingUid: string): string => {
        if (!trainingsResult)
            return "";

        const training: ITraining | undefined = trainingsResult.find((t: ITraining): boolean => t.TrainingUid === trainingUid);
        return training ? TrainingType[training.TrainingType] : "";
    }

    const columns: TableColumnDefinition<ITrainingResults>[] = getTableColumns(columnsData);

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

    const sortedTrainings = React.useMemo(() => {
        return props.trainings.sort((a, b) => {
            const aStart = new Date(a.StartTime).getTime();
            const aEnd = aStart + (a as ITrainingResults).Duration * 1000;
            const bStart = new Date(b.StartTime).getTime();
            const bEnd = bStart + (b as ITrainingResults).Duration * 1000;

            return aStart === bStart ? aEnd - bEnd : aStart - bStart;
        });
    }, [props.trainings]);

    return (
        <div className={fieldListContainerClassName}>
            {props.isLoading || props.isFetching
                ? <LoadingSpinner />
                : <DataGrid
                    items={sortedTrainings}
                    selectedItems={selectedItemsIds}
                    columns={columns}
                    sortable
                    getRowId={(field: IField): TableRowId => field.FieldUid}
                    resizableColumns
                    columnSizingOptions={columnSizingOptions}
                    resizableColumnsOptions={{
                        autoFitColumns: false
                    }}>
                    <DataGridHeader>
                        <DataGridRow>
                            {({ renderHeaderCell }): ReactNode => (
                                <DataGridHeaderCell>
                                    {renderHeaderCell()}
                                </DataGridHeaderCell>
                            )}
                        </DataGridRow>
                    </DataGridHeader>
                    <DataGridBody<ITrainingResults>>
                        {({ item, rowId }) => (
                            <DataGridRow<ITrainingResults>
                                key={rowId}
                                onClick={() => props.onOpenPlayerTrainingResults(item)}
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