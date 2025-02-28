import { InfoLabel, Label } from "@fluentui/react-components";
import { DatePicker } from "@fluentui/react-datepicker-compat";
import { onFormatDate } from "../../Library/Utils/dateUtils";
import { inputContainerClassName, labelInfoLabelContainerClassName } from "./fields.styles";
import { IFieldProps } from "./fields.types";

export const CustomDatePicker = (props: IFieldProps<Date>): JSX.Element => {
    return (
        <div className={inputContainerClassName}>
            <div className={labelInfoLabelContainerClassName}>
                <Label required>
                    {props.field.Name}
                </Label>
                {props.field.Description && <InfoLabel info={props.field.Description ?? ""} />}
            </div>
            <DatePicker
                key={props.field.FieldUid}
                value={props.value ? new Date(props.value) : null}
                formatDate={onFormatDate}
                onSelectDate={(date: Date | null | undefined): void => props.onInputChange?.(props.field.FieldUid, date ?? new Date())}
                disabled={props.isDisabled}
            />
        </div>
    );
};