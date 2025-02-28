import { MessageBar, MessageBarBody, MessageBarTitle } from "@fluentui/react-components";
import { ERROR_MESSAGE_BAR_INTENT, ERROR_TITLE } from "../../constants";
import { errorBoxClassName, errorTextClassName } from "./errorUtils.styles";

export const renderErrorMessageBar = (errorsMap: Map<string, string[]>, errorKey: string, boldedErrorMessage: boolean = false, errorTitle: string = ERROR_TITLE, lengthError: boolean = false): JSX.Element | null => {
    const errorMessages: string[] | undefined = errorsMap.get(errorKey);
    if (!errorMessages) {
        return null;
    }

    if (boldedErrorMessage) {
        return (
            <MessageBar intent={ERROR_MESSAGE_BAR_INTENT} className={errorBoxClassName}>
                <MessageBarBody className={errorTextClassName}>
                    {`${errorTitle}: `}
                    <MessageBarTitle className={errorTextClassName}>
                        {errorsMap.get(errorKey)!.join(', ')}
                    </MessageBarTitle>
                </MessageBarBody>
            </MessageBar>
        );
    }

    return (
        <MessageBar intent={ERROR_MESSAGE_BAR_INTENT} className={errorBoxClassName} id={errorKey}>
            <MessageBarBody className={errorTextClassName}>
                {lengthError
                    ? `${errorMessages.join(', ')}: ${errorTitle}`
                    : errorsMap.get(errorKey)!.join(', ')
                }
            </MessageBarBody>
        </MessageBar>
    );
};