import { FieldType } from "../../Library/Enums/FieldType";
import { IField } from "../../Models/IField";
import { FieldValue, IFieldsWithValue } from "../../Models/IFieldsWithValue";
import { CustomDatePicker } from "../Fields/customDatePicker";
import { TextOrNumberInput } from "../Fields/textOrNumberInput";
import { IFieldsCollectionProps } from "./fieldsCollection.types";

export const FieldsCollection = (props: IFieldsCollectionProps): JSX.Element => {
    const getField = (field: IField, value: FieldValue): JSX.Element => {
        switch (field.Type) {
            case FieldType.Date:
                return <CustomDatePicker
                            field={field}
                            value={value}
                            key={field.FieldUid}
                            onInputChange={props.onFieldChange}
                            isDisabled={props.isDisabled} />;
            default:
                return <TextOrNumberInput 
                            field={field} 
                            value={value ?? ""} 
                            key={field.FieldUid} 
                            onInputChange={props.onFieldChange} 
                            onError={props.onError} 
                            isDisabled={props.isDisabled} />;
        };
    };

    return (
        <div>
            {props.fields.map((fieldWithValue: IFieldsWithValue): JSX.Element => getField(fieldWithValue, fieldWithValue.Value))}
        </div>
    );
};