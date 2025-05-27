export interface ISendToTrainingPopupProps {
    playersUids: string[];
    loadQueryKey: unknown;
    onClose: () => void;
    onSuccess: () => void;
}