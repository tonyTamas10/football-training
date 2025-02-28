import { mergeStyles } from '@fluentui/react';
import { HEADER_COLOR } from '../../Library/styleConstants';

export const containerClassName: string = mergeStyles({
    display: 'flex',
    flexDirection: 'column',
    gap: "2rem",
    margin: "2rem 2vw 2rem 2vw",
    boxSizing: "boder-box",
    height: "calc(100% - 4rem)",
    overflow: 'hidden'
});

export const titleClassName: string = mergeStyles({
    color: HEADER_COLOR
});