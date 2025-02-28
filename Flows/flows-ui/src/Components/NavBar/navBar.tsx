import { Button, Tooltip } from "@fluentui/react-components";
import { Board20Filled, Board20Regular, DataArea20Filled, DataArea20Regular, FluentIcon, Navigation20Filled, Navigation20Regular, People20Filled, People20Regular, PreviewLink20Filled, PreviewLink20Regular, SlideTextEdit20Filled, SlideTextEdit20Regular, bundleIcon } from "@fluentui/react-icons";
import { NavDrawer, NavDrawerHeader, NavItem } from "@fluentui/react-nav-preview";
import { Fragment, MouseEvent, useCallback, useState } from "react";
import { Location, NavigateFunction, useLocation, useNavigate } from "react-router-dom";
import { CHARTS_BUTTON_NAVBAR, CHARTS_BUTTON_VALUE, CHARTS_NAVIGATION_PATH, FIELDS_BUTTON_NAVBAR, FIELDS_BUTTON_VALUE, FIELDS_NAVIGATION_PATH, PROJECTS_BUTTON_NAVBAR, PROJECTS_BUTTON_VALUE, PROJECTS_NAVIGATION_PATH, STAGES_BUTTON_NAVBAR, STAGES_BUTTON_VALUE, STAGES_NAVIGATION_PATH, USERS_BUTTON_NAVBAR, USERS_BUTTON_VALUE, USERS_NAVIGATION_PATH } from '../../Library/constants';
import { Role } from '../../Library/Enums/Role';
import { NAVWDRAWER_TYPE, TOOLTIP_RELATIONSHIP } from '../../Library/styleConstants';
import { hamburgerButtonClassName, iconsClassName, useNavBarStylesClassName } from '../NavBar/navBar.styles';
import { IButton, INavBarProps, navBarElements } from './navbar.types';

const Projects: FluentIcon = bundleIcon(Board20Filled, Board20Regular);
const Stages: FluentIcon = bundleIcon(PreviewLink20Filled, PreviewLink20Regular);
const Users: FluentIcon = bundleIcon(People20Filled, People20Regular);
const Charts: FluentIcon = bundleIcon(DataArea20Filled, DataArea20Regular);
const Fields: FluentIcon = bundleIcon(SlideTextEdit20Filled, SlideTextEdit20Regular);
const Hamburger: FluentIcon = bundleIcon(Navigation20Filled, Navigation20Regular);

const navBarButtons: IButton[] = [
	{
		icon: <Fields className={iconsClassName} />,
		value: FIELDS_BUTTON_VALUE,
		label: FIELDS_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: FIELDS_NAVIGATION_PATH

	},
	{
		icon: <Stages className={iconsClassName} />,
		value: STAGES_BUTTON_VALUE,
		label: STAGES_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: STAGES_NAVIGATION_PATH
	},
	{
		icon: <Projects className={iconsClassName} />,
		value: PROJECTS_BUTTON_VALUE,
		label: PROJECTS_BUTTON_NAVBAR,
		roles: [Role.Administrator, Role.ProjectMember, Role.ProjectOwner],
		path: PROJECTS_NAVIGATION_PATH

	},
	{
		icon: <Charts className={iconsClassName} />,
		value: CHARTS_BUTTON_VALUE,
		label: CHARTS_BUTTON_NAVBAR,
		roles: [Role.Administrator, Role.ProjectMember, Role.ProjectOwner],
		path: CHARTS_NAVIGATION_PATH
	},
	{
		icon: <Users className={iconsClassName} />,
		value: USERS_BUTTON_VALUE,
		label: USERS_BUTTON_NAVBAR,
		roles: [Role.Administrator],
		path: USERS_NAVIGATION_PATH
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