import { mergeStyles } from "@fluentui/merge-styles";
import { makeStyles } from "@fluentui/react-components";
import { NAVBAR_BACKGROUND_COLOR, NAVBAR_BUTTON_ONHOVER_COLOR } from "../../Library/styleConstants";
import { navBarElements } from "./navbar.types";

export const useNavBarStylesClassName: () => Record<navBarElements, string> = makeStyles({
	root: {
		display: 'flex',
		flexDirection: 'column',
		margin: '0',
		padding: '0',
		width: '12vw',
		overflow: 'hidden',
		overflowY: 'auto',
		height: "100vh",
		alignItems: 'flex-start',
		position: 'fixed'
	},
	rootClosed: {
		display: 'flex',
		flexDirection: 'column',
		height: '100vh',
		overflow: 'hidden',
		overflowY: 'auto',
		margin: '0',
		padding: '0',
		width: '3vw',
		alignItems: 'center'
	},
	navItem: {
		display: 'flex',
		alignItems: 'center',
		marginTop: '2vh',
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		cursor: 'pointer',
		paddingLeft: '1vw',
		":hover": {
			backgroundColor: `${NAVBAR_BUTTON_ONHOVER_COLOR} !important`
		}
	},
	navItemClosed: {
		display: 'flex',
		paddingLeft: '1vw',
		marginTop: '2vh',
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		width: '100%',
		cursor: 'pointer',
		":hover": {
			backgroundColor: `${NAVBAR_BUTTON_ONHOVER_COLOR} !important`
		}
	},
	navItemContainer: {
		flex: '1',
		marginTop: '0',
		backgroundColor: NAVBAR_BACKGROUND_COLOR
	},
	navDrawerBody: {
		overflowX: 'hidden',
		margin: '0',
		padding: '0',
		width: "100%",
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		overflowY: 'auto',
		height: '100%'
	},
	navDrawerBodyClosed: {
		overflowX: 'hidden',
		margin: '0',
		padding: '0',
		display: 'flex',
		flexDirection: 'column',
		alignItems: 'center',
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		overflowY: 'auto',
		height: '100%',
		width: '100%'
	},
	logOutContainer: {
	},
	logOutContainerClosed: {
	},
	labelMargin: {
		marginLeft: '0.5vw',
		color: 'white'
	},
	hamburgerContainer: {
		display: 'flex',
		alignItems: 'center',
		marginTop: '1vh',
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		paddingLeft: '0.7vw'
	},
	hamburgerContainerClosed: {
		marginTop: '1vh',
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		paddingLeft: '0.7vw'
	},
	navDrawerHeader: {
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		paddingLeft: '0 !important',
		paddingRight: '0 !important'
	},
	navDrawerHeaderClosed: {
		backgroundColor: NAVBAR_BACKGROUND_COLOR,
		paddingLeft: '0 !important',
		paddingRight: '0 !important'
	},
	navDrawer: {
		width: '12vw !important',
		border: '0 !important',
		height: '100% !important'
	}
});

export const iconsClassName: string = mergeStyles({
	color: 'white'
});

export const hamburgerButtonClassName: string = mergeStyles({
	backgroundColor: '#252b3d !important',
	border: '0 !important',
	paddingLeft: '0 !important',
	paddingRight: '0 !important'
});