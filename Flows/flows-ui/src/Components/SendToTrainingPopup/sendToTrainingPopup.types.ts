export interface ISendToTrainingPopupProps {
    playersUids: string[];
    loadQueryKey: unknown;
    onClose: () => void;
    onSendToTrainingSuccess: () => void;
}