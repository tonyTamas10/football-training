import { mergeStyles } from "@fluentui/merge-styles";

export const loadingScreenClassName: string = mergeStyles({
    display: 'flex', 
    justifyContent: 'center', 
    alignContent: 'center', 
    width: '100%', 
    height: '100vh'
});