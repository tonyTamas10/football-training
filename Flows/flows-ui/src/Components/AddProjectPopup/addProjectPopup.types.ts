import { OptionOnSelectData, TagPickerOnOptionSelectData } from "@fluentui/react-components";
import { QueryKey } from "@tanstack/react-query";
import { IUser } from "../../Models/IUser";

export interface IAddProjectPopupProps {
    onClose: () => void;
    onSuccess: () => void;
    loadQueryKey?: QueryKey;
};

export type AddProjectInputValue = number | string | Date | IUser[] | IUser | TagPickerOnOptionSelectData | OptionOnSelectData;