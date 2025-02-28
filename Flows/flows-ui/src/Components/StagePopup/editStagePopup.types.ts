import { QueryKey } from "@tanstack/react-query";
import { IStage } from "../../Models/IStage";

export interface IStagePopupProps {
    onClose: () => void;
    currentStage?: IStage;
    queryKey: QueryKey;
    onSaveSuccess: () => void;
};