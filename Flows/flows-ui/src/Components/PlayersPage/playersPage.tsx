import { TableRowId, Title2, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { NavigateFunction, useNavigate, useOutletContext } from "react-router-dom";
import { JSX } from "react/jsx-runtime";
import { ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_LABEL, ERROR_TITLE, PLAYER_ADD_SUCCESS_MESSAGE, PLAYER_DELETE_DEFAULT_ERROR_MESSAGE, PLAYER_INFO_NAVIGATION_PATH, PLAYERS_NAVIGATION_PATH, PLAYERS_PAGE_TOASTER_ID, SEND_TO_TRAINING_BUTTON_LABEL, TOAST_POSITION, TOAST_TIMEOUT_VALUE, UPDATE_ERROR_KEY } from "../../Library/constants";
import { Role } from "../../Library/Enums/Role";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { ADD_BUTTON_ICON, DELETE_BUTTON_ICON, EDIT_BUTTON_ICON, SEND_TO_TRAINING_BUTTON_ICON } from "../../Library/styleConstants";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IPlayer } from "../../Models/IPlayer";
import { IUser } from "../../Models/IUser";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ToolBar } from "../ToolBar/toolBar";
import PlayersList from "../PlayersList/playersList";
import { elementsContainerClassName } from "./playersPage.style";
import { AddPlayerPopup } from "../AddPlayerPopup/addPlayerPopup";
import { SendToTrainingPopup } from "../SendToTrainingPopup/sendToTrainingPopup";

export const PlayersPage = (): JSX.Element => {
	const toasterId: string = useId(PLAYERS_PAGE_TOASTER_ID);
	const { dispatchToast } = useToastController(toasterId);

	const queryClient: QueryClient = useQueryClient();
	const context: IServices = useServicesContext();
	const currentUser: IUser = useOutletContext();

	const [selectedPlayers, setSelectedPlayers] = useState<string[]>([]);
	const [selectedPlayer, setSelectedPlayer] = useState<IPlayer>();
	const [isAddPopupOpen, setIsAddPopupOpen] = useState<boolean>(false);
	const [isSendToTrainingPopupOpen, setIsSendToTrainingPopupOpen] = useState<boolean>(false);
	const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);

	const { data: players = [], queryKey: getPlayersQueryKey, isLoading, error } = useFetchQuery(context.playersService.GetAll());

	const navigate: NavigateFunction = useNavigate();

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

	const assignMutation: UseMutationResult<void, AxiosError<string>, { playerUids: string[]; trainingUid: string }> = useMutation({
		...context.playersService.AssignToTraining(),
		onSuccess: (): void => {
			queryClient.invalidateQueries({ queryKey: getPlayersQueryKey });
		},
		onError: (error: AxiosError<string>): void => {
			const errorMessage: string | undefined = error.response?.data;

			notifyMessage({
				intent: ToastIntentValues.Error,
				title: ERROR_TITLE,
				messages: [errorMessage ?? PLAYER_DELETE_DEFAULT_ERROR_MESSAGE],
				dispatchToast: dispatchToast
			});
		}
	});

	const playersDeleteMutation: UseMutationResult<void, AxiosError<string, any>, string[], unknown> = useMutation({
		...context.playersService.BulkDelete(),
		onSuccess: (): void => {
			queryClient.invalidateQueries({
				queryKey: getPlayersQueryKey
			});
		},
		onError: (error: AxiosError<string>): void => {
			const errorMessage: string | undefined = error.response?.data;

			notifyMessage({
				intent: ToastIntentValues.Error,
				title: ERROR_TITLE,
				messages: [errorMessage ?? PLAYER_DELETE_DEFAULT_ERROR_MESSAGE],
				dispatchToast: dispatchToast
			});
		}
	});

	const toggleAddPopup = (): void => {
		setIsAddPopupOpen(!isAddPopupOpen);
	};

	const toggleSendToTrainingPopup = (): void => {
		setIsSendToTrainingPopupOpen(!isSendToTrainingPopupOpen);
	};

	const onAddPlayer = (): void => {
		toggleAddPopup();

		notifyMessage({
			intent: ToastIntentValues.Success,
			title: PLAYER_ADD_SUCCESS_MESSAGE,
			messages: [],
			dispatchToast: dispatchToast
		});
	};

	const onSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
		const selectedPlayerFromList: IPlayer[] = (players ?? []).filter((player: IPlayer): boolean => selectedItemsIds.has(player.PlayerUid));
		setSelectedPlayers(selectedPlayerFromList.map((player: IPlayer): string => player.PlayerUid));
		setSelectedPlayer(selectedPlayerFromList[0]);
		setShouldClearSelection(false);
	};

	const onEdit = (): void => {
		navigate(`${PLAYERS_NAVIGATION_PATH}${PLAYER_INFO_NAVIGATION_PATH}/${selectedPlayer!.PlayerUid}`);
	};

	const handleDelete = async (): Promise<void> => {
		playersDeleteMutation.mutate(selectedPlayers);
		setShouldClearSelection(true);
	};

	const isButtonDisabled = (buttonName: string): boolean => {
		switch (buttonName) {
			case ADD_BUTTON_LABEL:
				return currentUser.Role !== Role.Administrator;
			case EDIT_BUTTON_LABEL:
				return selectedPlayers.length !== 1;
			case SEND_TO_TRAINING_BUTTON_LABEL:
				return selectedPlayers.length === 0;
			case DELETE_BUTTON_LABEL:
				return selectedPlayers.length === 0 || currentUser.Role !== Role.Administrator;
			default:
				return true;
		};
	};

	const toolbarButtons: JSX.Element[] = [
		<IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} onClick={toggleAddPopup} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} />,
		<IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} onClick={onEdit} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} />,
		<IconLabelButton label={SEND_TO_TRAINING_BUTTON_LABEL} iconName={SEND_TO_TRAINING_BUTTON_ICON} onClick={toggleSendToTrainingPopup} isDisabled={isButtonDisabled(SEND_TO_TRAINING_BUTTON_LABEL)} />,
		<ConfirmationDialog
			content={DELETE_CONFIRMATION_MESSAGE}
			confirmButtonLabel={DELETE_BUTTON_LABEL}
			cancelButtonLabel={CANCEL_BUTTON_LABEL}
			onConfirm={handleDelete}
			trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
		/>
	];

	return (
		<div className={elementsContainerClassName}>
			<Toaster
				toasterId={toasterId}
				position={TOAST_POSITION}
				timeout={TOAST_TIMEOUT_VALUE}
			/>
			<Title2>Players</Title2>
			<ToolBar items={toolbarButtons}></ToolBar>
			<PlayersList
				players={players}
				isLoading={isLoading}
				onSelectionChange={onSelectionChange}
				shouldClearSelection={shouldClearSelection}
			/>
			{isAddPopupOpen &&
				<AddPlayerPopup
					onClose={toggleAddPopup}
					onSuccess={onAddPlayer}
					loadQueryKey={getPlayersQueryKey}
				/>
			}
			{isSendToTrainingPopupOpen &&
				<SendToTrainingPopup
					playersUids={selectedPlayers}
					loadQueryKey={getPlayersQueryKey}
					onClose={toggleSendToTrainingPopup}
					onSuccess={onAddPlayer}
					onSendToTraining={assignMutation}
				/>
			}
		</div>
	);
};