import { Skeleton, SkeletonItem } from "@fluentui/react-components";
import { useSkeletonClusterStyles } from "./skeletonCluster.styles";

export const SkeletonCluster = (): JSX.Element => {
    const skeletonStyles = useSkeletonClusterStyles();

    return (
        <Skeleton appearance="translucent" animation="wave">
            <SkeletonItem className={skeletonStyles.skeletonRow} />
            <SkeletonItem className={skeletonStyles.skeletonRow} />
        </Skeleton>
    );
};