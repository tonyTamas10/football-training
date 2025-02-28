import { Image } from "@fluentui/react-components";
import { Planet } from "react-planet";
import { CENTER_IMAGE_HEIGHT, CENTER_IMAGE_SRC, CENTER_IMAGE_WIDTH, teamImagePaths } from "../../Library/constants";
import { LandingPageImage } from "../LandingPageImage/landingPageImage";
import { landingPageContainerClassName } from "./landingPage.styles";

export const LandingPage = (): JSX.Element => {
    return (
        <div className={landingPageContainerClassName}>
            <Planet
                centerContent={
                    <Image
                        src={CENTER_IMAGE_SRC}
                        height={CENTER_IMAGE_HEIGHT}
                        width={CENTER_IMAGE_WIDTH}
                    />
                }
                orbitRadius={CENTER_IMAGE_WIDTH}>
                {teamImagePaths.map((imagePath: string): JSX.Element => (
                    <LandingPageImage key={imagePath} source={imagePath} />
                ))}
            </Planet>
        </div>
    );
};