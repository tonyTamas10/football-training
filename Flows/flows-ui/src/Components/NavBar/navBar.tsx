import { Button, Tooltip } from "@fluentui/react-components";
import { ClipboardBulletList20Regular, DataArea20Filled, DataArea20Regular, DataScatter20Filled, DataScatter20Regular, FluentIcon, Navigation20Filled, Navigation20Regular, PeopleCommunity20Regular, PersonBoard20Regular, RoadCone20Regular, bundleIcon } from "@fluentui/react-icons";
import { NavDrawer, NavDrawerHeader, NavItem } from "@fluentui/react-nav-preview";
import { Fragment, MouseEvent, useCallback, useState } from "react";
import { Location, NavigateFunction, useLocation, useNavigate } from "react-router-dom";
import { CHARTS_BUTTON_NAVBAR, CHARTS_BUTTON_VALUE, CHARTS_NAVIGATION_PATH, CLUSTER_CHART_BUTTON_NAVBAR, CLUSTER_CHART_BUTTON_VALUE, CLUSTER_CHART_NAVIGATION_PATH, PLAYERS_BUTTON_NAVBAR, PLAYERS_BUTTON_VALUE, PLAYERS_NAVIGATION_PATH, SCHEDULE_BUTTON_NAVBAR, SCHEDULE_BUTTON_VALUE, SCHEDULE_NAVIGATION_PATH, TRAININGS_BUTTON_NAVBAR, TRAININGS_BUTTON_VALUE, TRAININGS_NAVIGATION_PATH, USERS_BUTTON_NAVBAR, USERS_BUTTON_VALUE, USERS_NAVIGATION_PATH } from '../../Library/constants';
import { Role } from '../../Library/Enums/Role';
import { NAVWDRAWER_TYPE, TOOLTIP_RELATIONSHIP } from '../../Library/styleConstants';
import { hamburgerButtonClassName, iconsClassName, useNavBarStylesClassName } from '../NavBar/navBar.styles';
import { IButton, INavBarProps, navBarElements } from './navbar.types';

const Players: FluentIcon = bundleIcon(PeopleCommunity20Regular, PeopleCommunity20Regular);
const Trainings: FluentIcon = bundleIcon(RoadCone20Regular, RoadCone20Regular);
const Users: FluentIcon = bundleIcon(PersonBoard20Regular, PersonBoard20Regular);
const Charts: FluentIcon = bundleIcon(DataArea20Filled, DataArea20Regular);
const ClusterChart: FluentIcon = bundleIcon(DataScatter20Filled, DataScatter20Regular);
const Schedule: FluentIcon = bundleIcon(ClipboardBulletList20Regular, ClipboardBulletList20Regular);
const Hamburger: FluentIcon = bundleIcon(Navigation20Filled, Navigation20Regular);

const navBarButtons: IButton[] = [
	{
		icon: <Schedule className={iconsClassName} />,
		value: SCHEDULE_BUTTON_VALUE,
		label: SCHEDULE_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: SCHEDULE_NAVIGATION_PATH

	},
	{
		icon: <Trainings className={iconsClassName} />,
		value: TRAININGS_BUTTON_VALUE,
		label: TRAININGS_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: TRAININGS_NAVIGATION_PATH
	},
	{
		icon: <Players className={iconsClassName} />,
		value: PLAYERS_BUTTON_VALUE,
		label: PLAYERS_BUTTON_NAVBAR,
		roles: [Role.Administrator, Role.StaffMember, Role.Coach],
		path: PLAYERS_NAVIGATION_PATH

	},
	{
		icon: <Charts className={iconsClassName} />,
		value: CHARTS_BUTTON_VALUE,
		label: CHARTS_BUTTON_NAVBAR,
		roles: [Role.Administrator, Role.StaffMember, Role.Coach],
		path: CHARTS_NAVIGATION_PATH
	},
	{
		icon: <Users className={iconsClassName} />,
		value: USERS_BUTTON_VALUE,
		label: USERS_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: USERS_NAVIGATION_PATH
	},
	{
		icon: <ClusterChart className={iconsClassName} />,
		value: CLUSTER_CHART_BUTTON_VALUE,
		label: CLUSTER_CHART_BUTTON_NAVBAR,
		roles: [Role.Administrator, Role.StaffMember, Role.Coach],
		path: CLUSTER_CHART_NAVIGATION_PATH
	}
];

export const NavBar = (props: INavBarProps): JSX.Element => {
	const styles: Record<navBarElements, string> = useNavBarStylesClassName();

	const location: Location = useLocation();
	const navigate: NavigateFunction = useNavigate();

	const [isNavOpen, setNavOpen] = useState<boolean>(false);

	const toggleNav = useCallback((): void => {
		setNavOpen((prevState: boolean): boolean => !prevState);
	}, []);

	const renderNavItem = useCallback((): JSX.Element => (
		<div className={isNavOpen ? styles.hamburgerContainer : styles.hamburgerContainerClosed}>
			<Button className={hamburgerButtonClassName} onClick={toggleNav} icon={<Hamburger className={iconsClassName} />} />
		</div>
	), [isNavOpen, toggleNav]);

	const renderNavItems = useCallback((): JSX.Element[] => (
		navBarButtons
			.filter((button: IButton): boolean => button.roles.includes(props.userRole))
			.map((button: IButton): JSX.Element => (
				isNavOpen
					?
					<NavItem key={button.value} icon={button.icon} value={button.value} className={styles.navItem} onClick={(_: MouseEvent<HTMLButtonElement>): void => handleNavigation(button.path)}>
						<div className={styles.labelMargin}>{button.label}</div>
					</NavItem>
					:
					<Tooltip key={button.value} content={button.label} relationship={TOOLTIP_RELATIONSHIP}>
						<NavItem key={button.value} icon={button.icon} value={button.value} className={styles.navItemClosed} onClick={(_: MouseEvent<HTMLButtonElement>): void => handleNavigation(button.path)} />
					</Tooltip>
			))
	), [isNavOpen, props.userRole, toggleNav]);

	const handleNavigation = (path: string): void => {
		navigate(path);
	};

	const getButtonValueForCurrentPage = (): string => {
		for (const navBarButton of navBarButtons)
			if (navBarButton.path === location.pathname)
				return navBarButton.value;

		return "";
	};

	return (
		<Fragment>
			{isNavOpen
				?
				<div className={styles.root} onClick={(): void => setNavOpen(false)}>
					<NavDrawer selectedValue={getButtonValueForCurrentPage()} open={isNavOpen} type={NAVWDRAWER_TYPE} className={styles.navDrawer} onClick={(event: MouseEvent<HTMLDivElement>): void => event.stopPropagation()}>
						<NavDrawerHeader className={styles.navDrawerHeader}>
							{renderNavItem()}
						</NavDrawerHeader>
						<div className={styles.navDrawerBody}>
							{renderNavItems()}
						</div>
					</NavDrawer>
				</div>
				:
				<div className={styles.rootClosed}>
					<NavDrawerHeader className={styles.navDrawerHeaderClosed}>
						{renderNavItem()}
					</NavDrawerHeader>
					<div className={styles.navDrawerBodyClosed}>
						{renderNavItems()}
					</div>
				</div>
			}
		</Fragment>
	);
};