import { BaseFoot } from "../Library/Enums/BaseFoot";
import { Position } from "../Library/Enums/Position";

export interface IPlayer {
	PlayerUid: string;
	Name: string;
	Age: number;
	Nationality: string;
	Position: Position;
	Height: number;
	Weight: number;
	BaseFoot: BaseFoot;
};