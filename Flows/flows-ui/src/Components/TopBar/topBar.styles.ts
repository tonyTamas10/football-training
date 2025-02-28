import { mergeStyles } from "@fluentui/merge-styles";
import { BORDER_FORMAT, BORDER_COLOR } from "../../Library/styleConstants";

export const topBarClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'row',
    height: 'fit-content',
    margin: '2rem 2rem 0 2vw',
    justifyContent: 'space-between'
});

export const labelAvatarClassName: string = mergeStyles({
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    border: `${BORDER_FORMAT} ${BORDER_COLOR}`,
    padding: '0.5rem 1rem',
    borderRadius: '0.2rem',
    height: 'fit-content',
    width: 'fit-content'
});

export const iconSpacingClassName: string = mergeStyles({
    marginRight: "0.5rem"
});