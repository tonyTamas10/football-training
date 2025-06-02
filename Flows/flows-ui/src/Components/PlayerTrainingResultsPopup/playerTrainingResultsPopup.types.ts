import { IPlayer } from "../../Models/IPlayer";
import { ITrainingResults } from "../../Models/ITrainingResults";

export interface IPlayerTrainingResultsPopupProps {
    isOpen: boolean;
    selectedPlayer: IPlayer;
    playerTrainingResults: ITrainingResults;
    onClose: () => void;
}