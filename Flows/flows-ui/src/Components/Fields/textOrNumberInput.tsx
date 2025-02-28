import { Field, InfoLabel, Input, InputOnChangeData, Label } from "@fluentui/react-components";
import { useEffect, useState } from "react";
import { FieldType } from "../../Library/Enums/FieldType";
import { NUMBER_INPUT_ERROR_MESSAGE, NUMBER_WITH_MAX_2_DECIMALS_REGEX, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE } from "../../Library/constants";
import { inputContainerClassName, labelInfoLabelContainerClassName } from "./fields.styles";
import { IFieldProps } from "./fields.types";

export const TextOrNumberInput = (props: IFieldProps<number | string>): JSX.Element => {
    const inputId: string = `input-${props.field.FieldUid}`;

    const [inputValue, setInputValue] = useState<string>(props.value);
    const [errorMessage, setErrorMessage] = useState<string>("");

    useEffect((): void => {
        props.onInputChange?.(props.field.FieldUid, inputValue);
    }, [inputValue]);

    useEffect((): void => {
        props.onError?.(errorMessage !== "");
    }, [errorMessage])

    const handleChange = (_: React.ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => {
        setInputValue(data.value || "");

        if (!data.value)
            return;

        if (props.field.Type === FieldType.Number && (!NUMBER_WITH_MAX_2_DECIMALS_REGEX.test(data.value))) {
            setErrorMessage(NUMBER_INPUT_ERROR_MESSAGE);
            return;
        }

        if (data.value.length > 255) {
            setErrorMessage(TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE);
            return;
        }

        if (errorMessage !== "") {
            setErrorMessage("");
        }
    };

    return (
        <div className={inputContainerClassName}>
            <div className={labelInfoLabelContainerClassName}>
                <Label htmlFor={inputId} required>
                    {props.field.Name}
                </Label>
                {props.field.Description && <InfoLabel info={props.field.Description} />}
            </div>
            <Field
                validationMessage={errorMessage}
            >
                <Input
                    id={inputId}
                    key={props.field.FieldUid}
                    value={inputValue}
                    onChange={handleChange}
                    disabled={props.isDisabled}
                />
            </Field>
        </div>
    );
};