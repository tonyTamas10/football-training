import { Title2, Toaster, useToastController } from "@fluentui/react-components";
import { QueryClient, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import React, { useEffect, useId } from "react";
import { NavigateFunction, useNavigate } from "react-router-dom";
import { ADD_BUTTON_ICON, ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_ICON, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_ICON, EDIT_BUTTON_LABEL, ERROR_TITLE, MOVE_DOWN_BUTTON_ICON, MOVE_DOWN_BUTTON_LABEL, MOVE_UP_BUTTON_ICON, MOVE_UP_BUTTON_LABEL, SCHEDULE_NAVIGATION_PATH, SCHEDULE_PAGE_TITLE, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ScheduleList } from "../ScheduleList/scheduleList";
import { pageContentContainerClassName } from "./schedulePage.styles";

export const SchedulePage = (): JSX.Element => {
	const toasterId: string = useId();
	const { dispatchToast } = useToastController(toasterId);
	const navigate: NavigateFunction = useNavigate();

	const queryClient: QueryClient = useQueryClient();
	const context: IServices = useServicesContext();

	const { data: scheduleResult, queryKey: scheduleResultKey, isLoading: isScheduleResultLoading, error: scheduleError, isFetching } = useFetchQuery(context.playerTrainingResultsService.GetTodayTrainings());
	const { data: trainingsResult, queryKey: trainingsResultKey, isLoading: isTrainingsResultLoading, error: trainingsError } = useFetchQuery(context.trainingsService.GetAll());

	useEffect((): void => {
		if (!scheduleError && !trainingsError)
			return;

		const error = (scheduleError || trainingsError) as AxiosError<string>;
		notifyMessage({
			intent: ToastIntentValues.Error,
			title: ERROR_TITLE,
			messages: [error.response!.data],
			dispatchToast: dispatchToast
		});
	}, [scheduleError, trainingsError]);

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

	const getCombinedTrainings = React.useCallback((): ITrainingResults[] => {
		if (!trainingsResult || !scheduleResult) {
			return [];
		}

		const combinedMap = new Map<string, ITrainingResults>();

		scheduleResult.forEach(scheduleItem => {
			const matchingTraining = trainingsResult.find(
				t => t.TrainingUid === scheduleItem.TrainingUid
			);

			if (!matchingTraining) {
				return;
			}

			const mergedEntry: ITrainingResults = {
				PlayerUid: scheduleItem.PlayerUid,
				TrainingUid: matchingTraining.TrainingUid,
				Name: matchingTraining.Name,
				Duration: matchingTraining.Duration,
				StartTime: scheduleItem.StartTime
			};

			combinedMap.set(scheduleItem.TrainingUid, mergedEntry);
		});

		const combinedArray = Array.from(combinedMap.values()).sort((a, b) => {
			return Date.parse(a.StartTime.toLocaleString()) - Date.parse(b.StartTime.toLocaleString());
		});

		return combinedArray;
	}, [trainingsResult, scheduleResult]);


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

	const onOpenPlayerTrainingResults = (training: ITrainingResults): void => {
		navigate(`${SCHEDULE_NAVIGATION_PATH}/${training.TrainingUid}`)
	};

	return (
		<div className={pageContentContainerClassName}>
			<Toaster
				toasterId={toasterId}
				position={TOAST_POSITION}
				timeout={TOAST_TIMEOUT_VALUE}
			/>
			<Title2>{SCHEDULE_PAGE_TITLE}</Title2>
			<ScheduleList
				isLoading={isScheduleResultLoading}
				trainings={getCombinedTrainings()}
				playersTrainingResults={scheduleResult!}
				onSelectionChange={() => { }}
				shouldClearSelection={false}
				selectedItems={new Set()}
				isFetching={isFetching}
				onOpenPlayerTrainingResults={onOpenPlayerTrainingResults}
			/>
		</div>
	);
};