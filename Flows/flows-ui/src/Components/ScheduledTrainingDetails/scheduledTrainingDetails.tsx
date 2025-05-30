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

export const ScheduledTrainingDetails = (): JSX.Element => {
    const { trainingUid } = useParams();
    const toasterId: string = useId(PLAYERS_PAGE_TOASTER_ID);

    const service: IServices = useServicesContext();

    const { data: players, isLoading: arePlayersLoading } = useFetchQuery(service.playersService.GetAll());
    const { data: playerTrainingResults, isLoading: arePlayerTrainingResultsLoading } = useFetchQuery(service.playerTrainingResultsService.GetByTrainingUid(trainingUid!));

    const getPlayersByTrainingUid = (): IPlayer[] => {
        if (!playerTrainingResults || !players)
            return [];

        return players?.filter((player: IPlayer) => playerTrainingResults.find((playerTraining: ITrainingResults): boolean => playerTraining.PlayerUid === player.PlayerUid) ?? false);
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
                isLoading={false}
                shouldShowCheckbox={false}
            />
        </div>
    );
};