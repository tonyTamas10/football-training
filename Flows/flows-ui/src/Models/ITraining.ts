import { Position } from "../Library/Enums/Position";
import { TrainingType } from "../Library/Enums/TrainingType";

export interface ITraining {
    TrainingUid: string;
    Name: string;
    Description: string;
    Duration: number;
    TrainingType: TrainingType;
    Position: Position;
};