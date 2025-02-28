import { mergeStyles } from "@fluentui/merge-styles";

//#region Combobox and tagpicker options
export const optionsDropdownListClassName: string = mergeStyles({
    maxHeight: "230px !important",
    overflow: "auto"
});
//#endregion Combobox and tagpicker options

//#region Popups
export const popupContentContainerClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "1rem",
    marginTop: "1rem",
    marginBottom: "1.5rem !important"
});

export const popupContentItemClassName: string = mergeStyles({
    display: "flex",
    flexDirection: "column",
    justifyContent: "left",
    gap: "0.3rem"
});
//#endregion Popups

//#region List column uitls
export const tooltipContainerClassName: string = mergeStyles({
    maxHeight: '30vh',
    overflowY: 'auto',
    marginRight: '0'
});

export const tooltipContentClassName: string = mergeStyles({
    padding: '5px'
});
//#endregion List column uitls