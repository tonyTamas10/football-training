import { Role } from '../../Library/Enums/Role';

export interface INavBarProps {
    userRole: Role;
};

export interface IButton {
    icon: JSX.Element;
    value: string;
    label: string;
    roles: Role[];
    path: string;
};

export type navBarElements = "root" | "navItem" | "navItemClosed" | "navDrawerBody" | "rootClosed" | "navDrawerBodyClosed" | "labelMargin" | "hamburgerContainer" | "hamburgerContainerClosed" | "navDrawerHeader" | "navDrawer" | "navDrawerHeaderClosed";