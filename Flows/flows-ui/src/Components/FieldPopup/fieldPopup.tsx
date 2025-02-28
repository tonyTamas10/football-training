import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, Dropdown, Field, Input, InputOnChangeData, Label, MessageBar, Option, OptionOnSelectData, SelectionEvents, Textarea, TextareaOnChangeData } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ChangeEvent, Fragment, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { BUTTON_APPEARANCE_PRIMARY, DISCARD_BUTTON_LABEL, ERROR_LENGTH_MESSAGE_FIELD_NAME, ERROR_MESSAGE_BAR_INTENT, FIELD_POPUP_ADD_TITLE, FIELD_POPUP_CLOSE_BUTTON_LABEL, FIELD_POPUP_CONFIRMATION_DIALOG_CONTENT, FIELD_POPUP_DESCRIPTION_ID, FIELD_POPUP_DESCRIPTION_LABEL, FIELD_POPUP_EDIT_TITLE, FIELD_POPUP_MODAL_TYPE, FIELD_POPUP_NAME_ID, FIELD_POPUP_NAME_LABEL, FIELD_POPUP_SAVE_BUTTON_LABEL, FIELD_POPUP_TYPE_ID, FIELD_POPUP_TYPE_LABEL, FIELDS_ADD_DEFAULT_ERROR_MESSAGE, FIELDS_UPDATE_DEFAULT_ERROR_MESSAGE, fieldTypes, LENGTH_ERROR_KEY, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELDS_ERROR_KEY, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE } from "../../Library/constants";
import { FieldType } from "../../Library/Enums/FieldType";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorBoxClassName, errorContainerClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { IField } from "../../Models/IField";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IFieldPopupProps } from "./fieldPopup.types";

export const FieldPopup = (props: IFieldPopupProps): JSX.Element => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const [field, setField] = useState<IField>({
        FieldUid: props.currentField?.FieldUid || uuidv4(),
        Name: props.currentField?.Name || "",
        Type: props.currentField?.Type || FieldType.Text,
        Description: props.currentField?.Description || "",
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [mutationsErrorMessage, setMutationsErrorMessage] = useState<string | undefined>(undefined);
    const [isDirty, setIsDirty] = useState<boolean>(false);

    const fieldAddMutation: UseMutationResult<string, AxiosError<string, any>, IField, unknown> = useMutation({
        ...context.fieldsService.AddField(),
        onSuccess: (): void => {
            queryClient.removeQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? FIELDS_ADD_DEFAULT_ERROR_MESSAGE);
        }
    });

    const fieldUpdateMutation: UseMutationResult<string, AxiosError<string, any>, IField, unknown> = useMutation({
        ...context.fieldsService.UpdateField(),
        onSuccess: (): void => {
            queryClient.removeQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? FIELDS_UPDATE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const isFieldValid = (field: IField): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredFieldErrors: string[] = [];
        const lenghtErrors: string[] = [];

        if (field.Name === "") {
            requiredFieldErrors.push(FIELD_POPUP_NAME_LABEL);
        }

        if (field.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_FIELD_NAME);
        }

        if (requiredFieldErrors.length) {
            newErrors.set(REQUIRED_FIELDS_ERROR_KEY, requiredFieldErrors);
        }

        if (lenghtErrors.length) {
            newErrors.set(LENGTH_ERROR_KEY, lenghtErrors);

        }

        setErrors(newErrors);
        return newErrors.size === 0;
    };

    const onSave = (): void => {
        setMutationsErrorMessage(undefined);

        if (isFieldValid(field)) {
            if (props.currentField) {
                fieldUpdateMutation.mutate(field);
                return;
            }

            fieldAddMutation.mutate(field);
        }
    };

    const onFieldChange = (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | SelectionEvents, data: InputOnChangeData | TextareaOnChangeData | OptionOnSelectData): void => {
        event.preventDefault();

        if (!event || !event.currentTarget)
            return;

        let value: string | FieldType = "";

        if ('value' in data) {
            value = data.value;
        }
        if ('optionValue' in data) {
            value = data.optionValue as FieldType;
        }

        const target: (EventTarget & (HTMLInputElement | HTMLTextAreaElement)) | (EventTarget & HTMLElement) = event.currentTarget;
        const fieldName: string = ('role' in target && target.role === 'option') ? FIELD_POPUP_TYPE_ID : target.id;

        if (!fieldName)
            return;

        setField((prevField: IField): IField => ({
            ...prevField,
            [fieldName]: value
        }));

        if (!isDirty) {
            setIsDirty(true);
        }
    };

    return (
        <Fragment>
            <Dialog modalType={FIELD_POPUP_MODAL_TYPE} open={true}>
                <DialogSurface>
                    <DialogBody>
                        <DialogContent className={popupContentContainerClassName}>
                            <DialogTitle>
                                {props.currentField
                                    ? FIELD_POPUP_EDIT_TITLE
                                    : FIELD_POPUP_ADD_TITLE
                                }
                            </DialogTitle>
                            {mutationsErrorMessage &&
                                <MessageBar className={errorBoxClassName} intent={ERROR_MESSAGE_BAR_INTENT}>
                                    {mutationsErrorMessage}
                                </MessageBar>
                            }
                            <div className={errorContainerClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_FIELDS_ERROR_KEY, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                {renderErrorMessageBar(errors, LENGTH_ERROR_KEY)}
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor={FIELD_POPUP_NAME_ID}>
                                    {FIELD_POPUP_NAME_LABEL}
                                </Label>
                                <Field
                                    validationMessage={field.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                >
                                    <Input
                                        id={FIELD_POPUP_NAME_ID}
                                        value={field.Name ?? ""}
                                        onChange={onFieldChange}
                                    />
                                </Field>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label htmlFor={FIELD_POPUP_DESCRIPTION_ID}>
                                    {FIELD_POPUP_DESCRIPTION_LABEL}
                                </Label>
                                <Textarea
                                    id={FIELD_POPUP_DESCRIPTION_ID}
                                    value={field.Description ?? ""}
                                    onChange={onFieldChange}
                                />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required htmlFor={FIELD_POPUP_TYPE_ID}>
                                    {FIELD_POPUP_TYPE_LABEL}
                                </Label>
                                <Dropdown
                                    id={FIELD_POPUP_TYPE_ID}
                                    value={field.Type}
                                    onOptionSelect={onFieldChange}
                                    disabled={!!props.currentField}
                                >
                                    {fieldTypes.map(
                                        (fieldType: FieldType): JSX.Element => (
                                            <Option key={fieldType}>
                                                {fieldType}
                                            </Option>
                                        )
                                    )}
                                </Dropdown>
                            </div>
                        </DialogContent>
                        <DialogActions>
                            {isDirty
                                ? <ConfirmationDialog
                                    confirmButtonLabel={DISCARD_BUTTON_LABEL}
                                    cancelButtonLabel={FIELD_POPUP_CLOSE_BUTTON_LABEL}
                                    onConfirm={props.onClose}
                                    content={FIELD_POPUP_CONFIRMATION_DIALOG_CONTENT}
                                    trigger={<Button>{FIELD_POPUP_CLOSE_BUTTON_LABEL}</Button>}
                                />
                                : <Button onClick={props.onClose}>
                                    {FIELD_POPUP_CLOSE_BUTTON_LABEL}
                                </Button>
                            }
                            <Button
                                appearance={BUTTON_APPEARANCE_PRIMARY}
                                onClick={onSave}
                            >
                                {FIELD_POPUP_SAVE_BUTTON_LABEL}
                            </Button>
                        </DialogActions>
                    </DialogBody>
                </DialogSurface>
            </Dialog>
        </Fragment>
    );
};