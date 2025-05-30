import { TableRowId } from "@fluentui/react-components";
import { IPlayer } from "../../Models/IPlayer";

export interface IPlayersListProps {
	players: IPlayer[];
	isLoading: boolean;
	shouldClearSelection?: boolean;
	shouldShowCheckbox?: boolean;
	onSelectionChange?: (selectedItems: Set<TableRowId>) => void;
	onPlayerClick?: (playerUid: string) => void;
};