export interface IConfirmationDialogProps {
    content: string;
    confirmButtonLabel: string;
    cancelButtonLabel: string;
    trigger:JSX.Element;
    onConfirm?: () => void;
    onCancel?: () => void;
};