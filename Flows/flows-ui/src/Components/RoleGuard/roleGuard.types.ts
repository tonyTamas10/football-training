import { Role } from "../../Library/Enums/Role";

export interface IRoleGuardProps {
    acceptedRoles : Role[],
    children: JSX.Element
}