import { TableRowId, Title2, Toaster, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useId, useState } from "react";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, FIELD_ADD_SUCCESS_MESSAGE, FIELD_UPDATE_SUCCESS_MESSAGE, FIELDS_DELETE_DEFAULT_ERROR_MESSAGE, FIELDS_PAGE_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { DialogState } from "../../Library/Enums/DialogState";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IField } from "../../Models/IField";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { FieldPopup } from "../FieldPopup/fieldPopup";
import { FieldsList } from "../FieldsList/fieldsList";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ToolBar } from "../ToolBar/toolBar";
import { pageContentContainerClassName } from "./fieldsPage.styles";

export const FieldsPage = (): JSX.Element => {
	const toasterId: string = useId();
	const { dispatchToast } = useToastController(toasterId);

	const queryClient: QueryClient = useQueryClient();
	const context: IServices = useServicesContext();

	const { data: fieldsResult, queryKey, isLoading, error, isFetching } = useFetchQuery(context.fieldsService.GetAll());

	const [selectedFields, setSelectedFields] = useState<Set<TableRowId>>(new Set<TableRowId>());
	const [dialogState, setDialogState] = useState<DialogState>(DialogState.Close);
	const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);

	useEffect((): void => {
		if (!error)
			return;

		notifyMessage({
			intent: ToastIntentValues.Error,
			title: ERROR_TITLE,
			messages: [error.response!.data],
			dispatchToast: dispatchToast
		});
	}, [error]);

	const fieldsDeleteMutation: UseMutationResult<void, AxiosError<string, any>, string[], unknown> = useMutation({
		...context.fieldsService.DeleteBulkFields(),
		onSuccess: (): void => {
			queryClient.invalidateQueries({
				queryKey: queryKey
			});
		},
		onError: (error: AxiosError<string>): void => {
			const errorMessage: string | undefined = error.response?.data;

			notifyMessage({
				intent: ToastIntentValues.Error,
				title: ERROR_TITLE,
				messages: [errorMessage ?? FIELDS_DELETE_DEFAULT_ERROR_MESSAGE],
				dispatchToast: dispatchToast
			});
		}
	});

	const onSaveSuccess = (): void => {
		notifyMessage({
			intent: ToastIntentValues.Success,
			title: dialogState === DialogState.Edit ? FIELD_UPDATE_SUCCESS_MESSAGE : FIELD_ADD_SUCCESS_MESSAGE,
			messages: [],
			dispatchToast: dispatchToast
		});
	};

	const onSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
		setSelectedFields(selectedItemsIds);
		setShouldClearSelection(false);
	};

	const onOpenAddPopup = (): void => {
		setDialogState(DialogState.Add);
	};

	const onOpenEditPopup = (): void => {
		setDialogState(DialogState.Edit);
	};

	const onClosePopup = (): void => {
		setDialogState(DialogState.Close);
		setShouldClearSelection(true);
	};

	const handleDelete = async (): Promise<void> => {
		fieldsDeleteMutation.mutate(Array.from(selectedFields).map((fieldUid: TableRowId): string => fieldUid as string));
		setShouldClearSelection(true);
	};

	const isButtonDisabled = (buttonName: string): boolean => {
		switch (buttonName) {
			case ADD_BUTTON_LABEL:
				return false;
			case EDIT_BUTTON_LABEL:
				return selectedFields.size !== 1;
			case DELETE_BUTTON_LABEL:
				return selectedFields.size === 0;
			default:
				return true;
		}
	};

	const toolBarButtons: JSX.Element[] = [
		<IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} onClick={onOpenAddPopup} />,
		<IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} onClick={onOpenEditPopup} />,
		<ConfirmationDialog
			content={DELETE_CONFIRMATION_MESSAGE}
			confirmButtonLabel={DELETE_BUTTON_LABEL}
			cancelButtonLabel={CANCEL_BUTTON_LABEL}
			onConfirm={handleDelete}
			trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
		/>
	];

	const getCurrentField = (): IField | undefined => {
		if (dialogState === DialogState.Add)
			return undefined;

		return (fieldsResult ?? []).filter((field: IField): boolean => field.FieldUid === Array.from(selectedFields)[0].toString())[0];
	};

	return (
		<div className={pageContentContainerClassName}>
			<Toaster
				toasterId={toasterId}
				position={TOAST_POSITION}
				timeout={TOAST_TIMEOUT_VALUE}
			/>
			<Title2>{FIELDS_PAGE_TITLE}</Title2>
			<ToolBar items={toolBarButtons} />
			{dialogState !== DialogState.Close &&
				<FieldPopup
					onClose={onClosePopup}
					currentField={getCurrentField()}
					queryKey={queryKey}
					onSaveSuccess={onSaveSuccess}
				/>
			}
			<FieldsList
				fields={fieldsResult ?? []}
				selectedItems={selectedFields}
				isLoading={isLoading}
				isFetching={isFetching}
				onSelectionChange={onSelectionChange}
				shouldClearSelection={shouldClearSelection}
			/>
		</div>
	);
};