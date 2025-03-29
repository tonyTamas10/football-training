import { mergeStyles } from "@fluentui/merge-styles";

export const elementsContainerClassName: string = mergeStyles({
	display: 'flex',
	flexDirection: 'column',
	gap: "2rem",
	margin: "2rem 2vw 2rem 2vw",
	boxSizing: "boder-box",
	height: "calc(100% - 4rem)",
	overflowX:'auto'
});

export const containerWithNavBarClassName: string = mergeStyles({
	display: "flex"
});