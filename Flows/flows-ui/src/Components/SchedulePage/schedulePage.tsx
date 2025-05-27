import { Title2, Toaster, useToastController } from "@fluentui/react-components";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { useEffect, useId } from "react";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, MOVE_DOWN_BUTTON_ICON, MOVE_DOWN_BUTTON_LABEL, MOVE_UP_BUTTON_ICON, MOVE_UP_BUTTON_LABEL, SCHEDULE_PAGE_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ToolBar } from "../ToolBar/toolBar";
import { TrainingsList } from "../TrainingsList/trainingsList";
import { pageContentContainerClassName } from "./schedulePage.styles";
import { ScheduleList } from "../ScheduleList/scheduleList";

export const SchedulePage = (): JSX.Element => {
	const toasterId: string = useId();
	const { dispatchToast } = useToastController(toasterId);

	const queryClient: QueryClient = useQueryClient();
	const context: IServices = useServicesContext();

	const { data: scheduleResult, queryKey, isLoading, error, isFetching } = useFetchQuery(context.trainingsService.GetAll());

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

	const isButtonDisabled = (buttonName: string): boolean => {
		switch (buttonName) {
			case ADD_BUTTON_LABEL:
				return false;
			case EDIT_BUTTON_LABEL:
				return true;
			case DELETE_BUTTON_LABEL:
				return false;
			default:
				return true;
		}
	};

	const toolBarButtons: JSX.Element[] = [
		<IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} onClick={() => { }} />,
		<IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} onClick={() => { }} />,
		<IconLabelButton label={""} iconName={MOVE_UP_BUTTON_ICON} onClick={(): void => { }} isDisabled={isButtonDisabled(MOVE_UP_BUTTON_LABEL)} />,
		<IconLabelButton label={""} iconName={MOVE_DOWN_BUTTON_ICON} onClick={(): void => { }} isDisabled={isButtonDisabled(MOVE_DOWN_BUTTON_LABEL)} />,
		<ConfirmationDialog
			content={DELETE_CONFIRMATION_MESSAGE}
			confirmButtonLabel={DELETE_BUTTON_LABEL}
			cancelButtonLabel={CANCEL_BUTTON_LABEL}
			onConfirm={() => { }}
			trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
		/>
	];

	return (
		<div className={pageContentContainerClassName}>
			<Toaster
				toasterId={toasterId}
				position={TOAST_POSITION}
				timeout={TOAST_TIMEOUT_VALUE}
			/>
			<Title2>{SCHEDULE_PAGE_TITLE}</Title2>
			<ToolBar items={toolBarButtons} />
			<ScheduleList
				isLoading={isLoading}
				trainings={[]}
				onSelectionChange={() => { }}
				shouldClearSelection={false}
				selectedItems={new Set()}
				isFetching={isFetching}
			/>
		</div>
	);
};