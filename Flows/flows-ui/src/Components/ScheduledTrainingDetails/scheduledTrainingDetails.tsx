import { Title2, Toaster, useId } from "@fluentui/react-components";
import React from "react";
import { useParams } from "react-router-dom";
import { PLAYERS_PAGE_TOASTER_ID, TOAST_POSITION, TOAST_TIMEOUT_VALUE, TRAINING_DETAILS_PAGE_TITLE } from "../../Library/constants";
import { IPlayer } from "../../Models/IPlayer";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import PlayersList from "../PlayersList/playersList";
import { elementsContainerClassName } from "../PlayersPage/playersPage.style";
import { PlayerTrainingResultsPopup } from "../PlayerTrainingResultsPopup/playerTrainingResultsPopup";

export const ScheduledTrainingDetails = (): JSX.Element => {
    const { trainingUid } = useParams();
    const toasterId: string = useId(PLAYERS_PAGE_TOASTER_ID);

    const [isPlayerTrainingResultsPopupOpen, setIsPlayerTrainingResultsPopupOpen] = React.useState<boolean>(false);
    const [selectedPlayer, setSelectedPlayer] = React.useState<IPlayer>();

    const service: IServices = useServicesContext();

    const { data: players, isLoading: arePlayersLoading } = useFetchQuery(service.playersService.GetAll());
    const { data: playerTrainingResults, isLoading: arePlayerTrainingResultsLoading } = useFetchQuery(service.playerTrainingResultsService.GetTodayTrainings());
    const { data: training, isLoading: isTrainingLoading } = useFetchQuery(service.trainingsService.getById(trainingUid!));

    const getPlayersByTrainingUid = (): IPlayer[] => {
        if (!playerTrainingResults || !players)
            return [];

        const filteredTrainingResults = playerTrainingResults.filter((playerTraining: ITrainingResults): boolean => playerTraining.TrainingUid === trainingUid);
        return players.filter((player: IPlayer) => filteredTrainingResults.find((playerTraining: ITrainingResults): boolean => playerTraining.PlayerUid === player.PlayerUid) ?? false);
    };

    const onPlayerClick = (playerUid: string): void => {
        setIsPlayerTrainingResultsPopupOpen(true);
        setSelectedPlayer(players!.find((player: IPlayer): boolean => player.PlayerUid === playerUid));
    };

    const getPlayerTrainingResultsByPlayerUid = (playerUid?: string): ITrainingResults => {
        if (!playerUid || !playerTrainingResults)
            return {} as ITrainingResults;

        const trainingResults: ITrainingResults = playerTrainingResults.find((trainingResult: ITrainingResults): boolean => trainingResult.PlayerUid === playerUid) ?? {} as ITrainingResults;
        return trainingResults;
    };

    const onClosePlayerTrainingResultsPopup = (): void => {
        setSelectedPlayer(undefined);
        setIsPlayerTrainingResultsPopupOpen(false);
    };

    return (
        <div className={elementsContainerClassName}>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            {!isTrainingLoading && <Title2>{`${TRAINING_DETAILS_PAGE_TITLE}${training!.Name}`}</Title2>}
            <PlayersList
                players={getPlayersByTrainingUid()}
                isLoading={arePlayersLoading || arePlayerTrainingResultsLoading || isTrainingLoading}
                shouldShowCheckbox={false}
                onPlayerClick={onPlayerClick}
            />
            <PlayerTrainingResultsPopup
                isOpen={isPlayerTrainingResultsPopupOpen}
                selectedPlayer={selectedPlayer!}
                playerTrainingResults={getPlayerTrainingResultsByPlayerUid(selectedPlayer?.PlayerUid)}
                onClose={onClosePlayerTrainingResultsPopup}
            />
        </div>
    );
};