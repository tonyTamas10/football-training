import { Avatar, Label, Title1 } from "@fluentui/react-components";
import { iconSpacingClassName, labelAvatarClassName, topBarClassName } from "./topBar.styles";
import { ITopBarProps } from "./topBar.types";
import { AVATAR_COLOR_PROP_COLORFUL } from "../../Library/styleConstants";

export const TopBar = (props: ITopBarProps): JSX.Element => {
    return (
        <div className={topBarClassName}>
            <Title1>{props.title}</Title1>
            <div className={labelAvatarClassName}>
                <Label>
                    <Avatar
                        aria-label={props.currentUser.Name}
                        name={props.currentUser.Name}
                        color={AVATAR_COLOR_PROP_COLORFUL}
                        className={iconSpacingClassName}
                    />
                    {props.currentUser.Name}
                </Label>
            </div>
        </div>
    );
};