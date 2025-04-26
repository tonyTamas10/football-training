import { QueryKey } from "@tanstack/react-query";
import { ITraining } from "../../Models/ITraining";

export interface ITrainingPopupProps {
    onClose: () => void;
    currentTraining?: ITraining;
    queryKey: QueryKey;
    onSaveSuccess: () => void;
};