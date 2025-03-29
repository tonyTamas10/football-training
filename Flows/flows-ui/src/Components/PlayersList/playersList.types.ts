import { TableRowId } from "@fluentui/react-components";
import { IPlayer } from "../../Models/IPlayer";

export interface IPlayersListProps {
	players: IPlayer[];
	isLoading: boolean;
	onSelectionChange: (selectedItems: Set<TableRowId>) => void;
	shouldClearSelection: boolean;
};