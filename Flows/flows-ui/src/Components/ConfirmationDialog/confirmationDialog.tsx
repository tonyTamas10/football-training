import { Button, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger } from "@fluentui/react-components";
import { BUTTON_APPEARANCE_PRIMARY, BUTTON_APPEARANCE_SECONDARY, CONFIRMATION_DIALOG_POPUP_MODAL_TYPE, CONFIRMATION_DIALOG_TITLE } from "../../Library/constants";
import { confirmationPopupClassName } from "./confirmationDialog.styles";
import { IConfirmationDialogProps } from "./confirmationDialog.types";

export const ConfirmationDialog = (props: IConfirmationDialogProps): JSX.Element => {
    return (
        <Dialog modalType={CONFIRMATION_DIALOG_POPUP_MODAL_TYPE}>
            <DialogTrigger disableButtonEnhancement>
                {props.trigger}
            </DialogTrigger>
            <DialogSurface className={confirmationPopupClassName}>
                <DialogTitle>
                    {CONFIRMATION_DIALOG_TITLE}
                </DialogTitle>
                <DialogBody>
                    <DialogContent>
                        {props.content}
                    </DialogContent>
                    <DialogActions>
                        <DialogTrigger disableButtonEnhancement>
                            <Button appearance={BUTTON_APPEARANCE_SECONDARY} onClick={props.onCancel}>{props.cancelButtonLabel}</Button>
                        </DialogTrigger>
                        <DialogTrigger>
                            <Button appearance={BUTTON_APPEARANCE_PRIMARY} onClick={props.onConfirm}>
                                {props.confirmButtonLabel}
                            </Button>
                        </DialogTrigger>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog >
    );
};