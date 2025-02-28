import { Spinner } from "@fluentui/react-components";
import { loadingSpinnerClassName } from "./loadingSpinner.styles";
import { DEFAULT_SPINNER_SIZE, SPINNER_LABEL, SPINNER_LABEL_POSITION } from "../../Library/constants";
import { ILoadingSpinnerProps } from "./loadingSpinner.types";

export const LoadingSpinner = (props: ILoadingSpinnerProps): JSX.Element => {

    return (
        <div className={props.className ?? loadingSpinnerClassName}>
            <Spinner labelPosition={SPINNER_LABEL_POSITION} label={props.message ?? SPINNER_LABEL} size={props.size ?? DEFAULT_SPINNER_SIZE} />
        </div>
    );
};