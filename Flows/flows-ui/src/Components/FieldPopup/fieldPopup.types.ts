import { QueryKey } from "@tanstack/react-query";
import { IField } from "../../Models/IField";

export interface IFieldPopupProps {
    onClose: () => void;
    currentField?: IField;
    queryKey: QueryKey;
    onSaveSuccess: () => void;
};