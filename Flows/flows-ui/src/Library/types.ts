import { Slot } from "@fluentui/react-components";
import { IPlayer } from "../Models/IPlayer";
import { ITraining } from "../Models/ITraining";
import { ITrainingResults } from "../Models/ITrainingResults";
import { IUser } from "../Models/IUser";
import { ColumnType } from "./Enums/ColumnType";
import { FieldType } from "./Enums/FieldType";

export type ItemModel = IUser | ITraining | IPlayer | ITrainingResults;

export interface IColumnData {
    name: string;
    columnId: string;
    type: ColumnType;
    isSortable: boolean;
    getValue: (item: ItemModel) => ColumnValue;
    media?: (item: ItemModel) => Slot<"span">;
};

export type IconAppearance = "primary" | "secondary" | "outline" | "subtle" | "transparent" | undefined;

export type IDictionary<K extends string, V> = {
    [key in K]: V;
};

export type ColumnValue = Date | string | FieldType;

export interface IChartMetricsProps {
    playerId: string;
};