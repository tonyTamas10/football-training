import { Image } from "@fluentui/react-components";
import { ILandingPageImageProps } from "./landingPageImage.types";
import { IMAGE_HEIGHT, IMAGE_SHAPE, IMAGE_WIDTH } from "../../Library/styleConstants";

export const LandingPageImage = (props: ILandingPageImageProps): JSX.Element => {
    return (
        <Image
            src={props.source}
            height={IMAGE_HEIGHT}
            width={IMAGE_WIDTH}
            shape={IMAGE_SHAPE}
        />
    );
};