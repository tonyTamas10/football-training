import { Field, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerList, TagPickerOnOptionSelectData, TagPickerOption } from "@fluentui/react-components";
import * as React from "react";
import { FIELDS_INPUT_ID, NO_OPTIONS_AVAILABLE } from "../../Library/constants";
import { IField } from "../../Models/IField";
import { IFieldsPickerProps } from "./fieldsPicker.types";

export const FieldsPicker = (props: IFieldsPickerProps): JSX.Element => {
    const [selectedOptions, setSelectedOptions] = React.useState<IField[]>(props.selectedOptions ?? []);

    const onOptionSelect = (_: Event | React.SyntheticEvent<Element, Event>, data: TagPickerOnOptionSelectData): void => {
        let changedSelectedOptions: IField[] = [];
        data.selectedOptions.forEach((selectedOptionId: string) => changedSelectedOptions.push(props.options.find((field: IField) => field.FieldUid === selectedOptionId)!));
        setSelectedOptions(changedSelectedOptions);
        props.setFields(changedSelectedOptions);
    };

    const options: IField[] = props.options.filter((option: IField) => (!selectedOptions.includes(option)));

    return (
        <Field id={FIELDS_INPUT_ID}>
            <TagPicker
                onOptionSelect={onOptionSelect}
                selectedOptions={selectedOptions.map((option: IField): string => (option.FieldUid))}
            >
                <TagPickerControl>
                    <TagPickerGroup>
                        {selectedOptions.map((option: IField): JSX.Element => (
                            <Tag
                                key={option.FieldUid}
                                value={option.FieldUid}
                            >
                                {option.Name}
                            </Tag>
                        ))}
                    </TagPickerGroup>
                </TagPickerControl>
                <TagPickerList>
                    {options.length > 0
                        ? options.map((option: IField) => (
                            <TagPickerOption
                                value={option.FieldUid}
                                key={option.FieldUid}
                            >
                                {option.Name}
                            </TagPickerOption>
                        ))
                        : NO_OPTIONS_AVAILABLE}
                </TagPickerList>
            </TagPicker>
        </Field>
    );
};