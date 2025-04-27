import { OptionOnSelectData, TagPickerOnOptionSelectData } from "@fluentui/react-components";
import { QueryKey } from "@tanstack/react-query";
import { IUser } from "../../Models/IUser";

export interface IAddPlayerPopupProps {
    onClose: () => void;
    onSuccess: () => void;
    loadQueryKey?: QueryKey;
};

export type AddPlayerInputValue = number | string | Date | IUser[] | IUser | TagPickerOnOptionSelectData | OptionOnSelectData;