export interface IVerticalBarState {
  selectedCallout: string;
  barWidthEnabled: boolean;
  xAxisInnerPaddingEnabled: boolean;
  xAxisOuterPaddingEnabled: boolean;
  barWidth: number;
  maxBarWidth: number;
  xAxisInnerPadding: number;
  xAxisOuterPadding: number;
  width: number;
  height: number;
  enableGradient: boolean;
  roundCorners: boolean;
}

export type ProjectsPerStage = Map<string, number>;