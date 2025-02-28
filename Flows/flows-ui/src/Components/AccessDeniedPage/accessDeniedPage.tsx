import { ACCESS_DENIED_PAGE_SUBTITLE, ACCESS_DENIED_PAGE_SUBTITLE2, ACCESS_DENIED_PAGE_TITLE } from "../../Library/constants";
import { pageContainerClassName, subtitle2ClassName, subtitleClassName, titleClassName } from "./accessDeniedPage.styles";

export const AccessDeniedPage = (): JSX.Element => {

    return (
        <div className={pageContainerClassName}>
            <h1 className={titleClassName}>{ACCESS_DENIED_PAGE_TITLE}</h1>
            <p className={subtitleClassName}>{ACCESS_DENIED_PAGE_SUBTITLE}</p>
            <p className={subtitle2ClassName}>{ACCESS_DENIED_PAGE_SUBTITLE2}</p>
        </div>
    );
};