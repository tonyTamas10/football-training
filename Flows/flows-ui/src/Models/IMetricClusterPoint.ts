export interface IMetricClusterPoint {
	Centroids: Map<number, Array<number>>;
	PlayerPoints: IPlayerPoints[];
}

export interface IPlayerPoints {
	PlayerUid: string;
	PlayerName: string;
	ClusterId: number;
	X_Component: number;
	Y_Component: number;
}