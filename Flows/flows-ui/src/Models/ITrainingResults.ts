import { Position } from "@fluentui/react";
import { TrainingType } from "../Library/Enums/TrainingType";

export interface ITrainingResults {
    TrainingUid: string;
    PlayerUid: string;
    Name: string;
    Duration: number;
    StartTime: Date;
    TrainingType?: TrainingType;
    Position?: Position;
    TotalDistance?: number;
    MaxSpeed?: number;
    AverageSpeed?: number;
    AverageHeartRate?: number;
    MaxHeartRate?: number;
    CaloriesBurned?: number;
    BodyTemperature?: number;
    Vo2Max?: number;
}
