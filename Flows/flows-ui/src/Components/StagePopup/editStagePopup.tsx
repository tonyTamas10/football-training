
import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, MessageBar, Tag, TagPicker, TagPickerControl, TagPickerGroup, TagPickerInput, TagPickerList, TagPickerOnOptionSelectData, TagPickerOption, Textarea, TextareaOnChangeData, Tooltip } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ChangeEvent, useEffect, useMemo, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import { popupContentContainerClassName } from "../../Library/classNameConstants";
import { ADD_STAGE_TITLE, BUTTON_APPEARANCE_PRIMARY, CLOSE_BUTTON_TEXT, CONFIRMATION_CONTENT, DESCRIPTION_INPUT_ID, DESCRIPTION_LABEL, DIALOG_MODAL_TYPE, DISCARD_BUTTON_LABEL, EDIT_STAGE_TITLE, ERROR_LENGTH_MESSAGE_STAGE_NAME, ERROR_MESSAGE_BAR_INTENT, FIELDS_INPUT_ID, FIELDS_LABEL, LENGTH_ERROR_KEY, NAME_INPUT_ID, NAME_LABEL, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELDS_ERROR_KEY, SAVE_BUTTON_LABEL, SELECT_FIELDS_PLACEHOLDER, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, STAGE_FIELDS_KEY, STAGES_ADD_DEFAULT_ERROR_MESSAGE, STAGES_UPDATE_DEFAULT_ERROR_MESSAGE, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, TOOLTIP_POSITIONING, TOOLTIP_RELATIONSHIP } from "../../Library/constants";
import { TAG_SHAPE_CIRCULAR } from "../../Library/styleConstants";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { errorBoxClassName, errorContainerClassName } from "../../Library/Utils/errorUtils/errorUtils.styles";
import { IField } from "../../Models/IField";
import { IStage } from "../../Models/IStage";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IStagePopupProps } from "./editStagePopup.types";

export const EditStagePopup = (props: IStagePopupProps) => {
    const queryClient: QueryClient = useQueryClient();
    const context: IServices = useServicesContext();

    const [stage, setStage] = useState<IStage>(props.currentStage ??
    {
        StageUid: "",
        Name: "",
        Description: "",
        Order: 0,
        Fields: []
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [isStageModified, setIsStageModified] = useState<boolean>(false);
    const [mutationsErrorMessage, setMutationsErrorMessage] = useState<string | undefined>(undefined);

    const { data: fieldsResult } = useFetchQuery(context.fieldsService.GetAll());

    useEffect((): void => {
        setIsStageModified(isPopupDirty());
    }, [stage]);

    const stageAddMutation: UseMutationResult<string, AxiosError<string, any>, IStage, unknown> = useMutation({
        ...context.stagesService.AddStage(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? STAGES_ADD_DEFAULT_ERROR_MESSAGE);
        }
    });

    const stageUpdateMutation: UseMutationResult<string, AxiosError<string, any>, IStage, unknown> = useMutation({
        ...context.stagesService.UpdateStage(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: props.queryKey
            });
            props.onSaveSuccess();
            props.onClose();
        },
        onError: (error: AxiosError<string>): void => {
            const errorMessage: string | undefined = error.response?.data;
            setMutationsErrorMessage(errorMessage ?? STAGES_UPDATE_DEFAULT_ERROR_MESSAGE);
        }
    });

    const fields: IField[] = useMemo((): IField[] => {
        return (fieldsResult ?? []).filter((field: IField): boolean => !stage.Fields?.includes(field));
    }, [fieldsResult, stage.Fields]);

    const isPopupDirty = (): boolean => {
        return props.currentStage
            ? props.currentStage.Name !== stage.Name || props.currentStage.Description !== stage.Description || hasListChanged()
            : stage.Name !== "" || stage.Description !== "" || stage.Fields!.length > 0;
    };

    const hasListChanged = (): boolean => {
        if (!props.currentStage?.Fields || !stage.Fields)
            return false;

        if (props.currentStage!.Fields!.length !== stage.Fields!.length)
            return true;

        for (let index: number = 0; index < stage.Fields!.length; index++) {
            if (stage.Fields![index].FieldUid !== props.currentStage!.Fields![index].FieldUid)
                return true;
        }

        return false;
    };

    const onSaveButtonClick = (): void => {
        setMutationsErrorMessage(undefined);

        if (validateStage(stage)) {
            if (props.currentStage) {
                stageUpdateMutation.mutate(stage);
            } else {
                stage.StageUid = uuidv4();
                stageAddMutation.mutate(stage);
            }
        }
    };

    const onNameChange = (_: ChangeEvent<HTMLInputElement>, data: InputOnChangeData): void => {
        setStage({ ...stage, Name: data.value ?? "" });
    };

    const onDescriptionChange = (_: ChangeEvent<HTMLTextAreaElement>, data: TextareaOnChangeData): void => {
        setStage({ ...stage, Description: data.value });
    };

    const onFieldChange = (fieldName: keyof IStage, data: TagPickerOnOptionSelectData): void => {
        const selectedFields: IField[] = data.selectedOptions
            .map((fieldId: string): IField | undefined => fieldsResult?.find((field: IField): boolean => field.FieldUid === fieldId))
            .filter((field): field is IField => field !== undefined);

        setStage(prevStage => ({
            ...prevStage,
            [fieldName]: selectedFields
        }));
    };

    const validateStage = (stage: IStage): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredFieldErrors: string[] = [];
        const lenghtErrors: string[] = [];

        if (stage.Name === "") {
            requiredFieldErrors.push(NAME_LABEL);
        }

        if (stage.Fields === null || stage.Fields!.length === 0) {
            requiredFieldErrors.push(FIELDS_LABEL);
        }

        if (stage.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_STAGE_NAME);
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

    return (
        <Dialog modalType={DIALOG_MODAL_TYPE}
            open={true}
        >
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{props.currentStage ? EDIT_STAGE_TITLE : ADD_STAGE_TITLE}</DialogTitle>
                    <DialogContent>
                        <div className={popupContentContainerClassName}>
                            {mutationsErrorMessage &&
                                (<MessageBar className={errorBoxClassName} intent={ERROR_MESSAGE_BAR_INTENT}>
                                    {mutationsErrorMessage}
                                </MessageBar>)
                            }
                            <div className={errorContainerClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_FIELDS_ERROR_KEY, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                {renderErrorMessageBar(errors, LENGTH_ERROR_KEY)}
                                <div className={errorContainerClassName}>
                                    <Label required htmlFor={NAME_INPUT_ID} >
                                        {NAME_LABEL}
                                    </Label>
                                    <Field
                                        validationMessage={stage.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ""}
                                    >
                                        <Input
                                            id={NAME_INPUT_ID}
                                            value={stage.Name}
                                            onChange={onNameChange}
                                        />
                                    </Field>
                                </div>
                                <div className={errorContainerClassName}>
                                    <Label htmlFor={DESCRIPTION_INPUT_ID} >
                                        {DESCRIPTION_LABEL}
                                    </Label>
                                    <Textarea id={DESCRIPTION_INPUT_ID} onChange={onDescriptionChange} value={stage.Description} />
                                </div>
                                <div className={errorContainerClassName}>
                                    <Label required htmlFor={FIELDS_INPUT_ID} >
                                        {FIELDS_LABEL}
                                    </Label>
                                    <TagPicker
                                        onOptionSelect={(_, data: TagPickerOnOptionSelectData): void => onFieldChange(STAGE_FIELDS_KEY, data)}
                                        selectedOptions={(stage.Fields ?? []).map((field: IField): string => field.FieldUid)}
                                    >
                                        <TagPickerControl>
                                            <TagPickerGroup>
                                                {(stage.Fields ?? []).map((field: IField): JSX.Element => (
                                                    <Tag
                                                        key={field.FieldUid}
                                                        shape={TAG_SHAPE_CIRCULAR}
                                                        value={field.FieldUid}
                                                    >
                                                        {field.Name}
                                                    </Tag>
                                                ))}
                                            </TagPickerGroup>
                                            <TagPickerInput placeholder={stage.Fields?.length === 0 ? SELECT_FIELDS_PLACEHOLDER : ""} />
                                        </TagPickerControl>
                                        <TagPickerList>
                                            {
                                                fields.map((field: IField): JSX.Element => (
                                                    <Tooltip key={field.FieldUid} content={field.Name} relationship={TOOLTIP_RELATIONSHIP} positioning={TOOLTIP_POSITIONING}>
                                                        <TagPickerOption
                                                            value={field.FieldUid}
                                                            key={field.FieldUid}
                                                        >
                                                            {field.Name}
                                                        </TagPickerOption>
                                                    </Tooltip>
                                                ))
                                            }
                                        </TagPickerList>
                                    </TagPicker>
                                </div>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        {isStageModified &&
                            <DialogTrigger>
                                <ConfirmationDialog
                                    onConfirm={props.onClose}
                                    content={CONFIRMATION_CONTENT}
                                    cancelButtonLabel={CLOSE_BUTTON_TEXT}
                                    confirmButtonLabel={DISCARD_BUTTON_LABEL}
                                    trigger={<Button>{CLOSE_BUTTON_TEXT}</Button>}
                                />
                            </DialogTrigger>}
                        {!isStageModified &&
                            <DialogTrigger>
                                <Button onClick={props.onClose}>{CLOSE_BUTTON_TEXT}</Button>
                            </DialogTrigger>}
                        <DialogTrigger>
                            <Button appearance={BUTTON_APPEARANCE_PRIMARY} onClick={onSaveButtonClick}>{SAVE_BUTTON_LABEL}</Button>
                        </DialogTrigger>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog >
    );
};