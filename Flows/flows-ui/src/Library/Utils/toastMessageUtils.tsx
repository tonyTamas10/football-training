import { mergeStyles } from "@fluentui/merge-styles";
import { Toast, ToastBody, ToastTitle } from "@fluentui/react-components";
import { ToastIntentValues } from "../Enums/ToastIntentValues";

export interface INotifyMessageProps {
    intent: ToastIntentValues | undefined;
    title: string;
    messages: string[];
    dispatchToast: Function;
};

const toastBodyClassName: string = mergeStyles({
    marginBottom: '0.5rem'
});

export const notifyMessage = (props: INotifyMessageProps): void => {
    props.dispatchToast(
        <Toast>
            <ToastTitle>
                {props.title}
            </ToastTitle>
            <ToastBody>
                {props.messages.map((message: string): JSX.Element => (
                    <div key={message}>{message}</div>
                ))}
            </ToastBody>
        </Toast>,
        { intent: props.intent }
    );
};