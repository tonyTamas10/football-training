import { IField } from "./IField";

export interface IStage {
    StageUid: string;
    Name: string;
    Description?: string;
    Order: number;
    Fields?: IField[];
};