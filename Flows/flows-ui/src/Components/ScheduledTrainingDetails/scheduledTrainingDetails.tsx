import { useParams } from "react-router-dom";
import PlayersList from "../PlayersList/playersList";
import { Toaster, useId } from "@fluentui/react-components";
import { elementsContainerClassName } from "../PlayersPage/playersPage.style";
import { PLAYERS_PAGE_TOASTER_ID, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { IPlayer } from "../../Models/IPlayer";
import { ITrainingResults } from "../../Models/ITrainingResults";
import { PlayerTrainingResultsPopup } from "../PlayerTrainingResultsPopup/playerTrainingResultsPopup";
import React from "react";

export const ScheduledTrainingDetails = (): JSX.Element => {
    const { trainingUid } = useParams();
    const toasterId: string = useId(PLAYERS_PAGE_TOASTER_ID);

    const [isPlayerTrainingResultsPopupOpen, setIsPlayerTrainingResultsPopupOpen] = React.useState<boolean>(false);
    const [selectedPlayer, setSelectedPlayer] = React.useState<IPlayer>();

    const service: IServices = useServicesContext();

    const { data: players, isLoading: arePlayersLoading } = useFetchQuery(service.playersService.GetAll());
    const { data: playerTrainingResults, isLoading: arePlayerTrainingResultsLoading } = useFetchQuery(service.playerTrainingResultsService.GetByTrainingUid(trainingUid!));

    const getPlayersByTrainingUid = (): IPlayer[] => {
        if (!playerTrainingResults || !players)
            return [];

        return players.filter((player: IPlayer) => playerTrainingResults.find((playerTraining: ITrainingResults): boolean => playerTraining.PlayerUid === player.PlayerUid) ?? false);
    };

    const onPlayerClick = (playerUid: string): void => {
        setIsPlayerTrainingResultsPopupOpen(true);
        setSelectedPlayer(players!.find((player: IPlayer): boolean => player.PlayerUid === playerUid));
    };

    return (
        <div className={elementsContainerClassName}>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={TOAST_TIMEOUT_VALUE}
            />
            <PlayersList
                players={getPlayersByTrainingUid()}
                isLoading={arePlayersLoading || arePlayerTrainingResultsLoading}
                shouldShowCheckbox={false}
                onPlayerClick={onPlayerClick}
            />
            <PlayerTrainingResultsPopup 
                isOpen={isPlayerTrainingResultsPopupOpen}
                selectedPlayer={selectedPlayer!}
            />
        </div>
    );
};