import { Label, Slider } from '@fluentui/react-components';
import { ForwardedRef, forwardRef, useCallback, useEffect, useImperativeHandle, useState } from 'react';
import { popupContentItemClassName } from '../classNameConstants';

export interface TrainingDurationHandle {
	getDuration: () => number;
}

export interface ITrainingDurationSliderProps {
	shouldDisplaySeconds?: boolean;
	hours?: number;
	minutes?: number;
	seconds?: number;
	onDurationChange?: (duration: number) => void;
}

export const TrainingDurationSlider = forwardRef(function TrainingDurationSlider(props: ITrainingDurationSliderProps, ref: ForwardedRef<TrainingDurationHandle>): JSX.Element {
	const initialHours: number = props.hours ?? 0;
	const initialMinutes: number = props.minutes ?? 0;
	const initialSeconds: number = props.seconds ?? 0;

	const [hours, setHours] = useState<number>(initialHours);
	const [minutes, setMinutes] = useState<number>(initialMinutes);
	const [seconds, setSeconds] = useState<number>(initialSeconds);

	useEffect(() => {
		setHours(props.hours ?? 0);
		setMinutes(props.minutes ?? 0);
		setSeconds(props.seconds ?? 0);
	}, [props.hours, props.minutes, props.seconds]);

	const getDuration = useCallback((): number => {
		return hours * 3600 + minutes * 60 + seconds;
	}, [hours, minutes, seconds]);

	useImperativeHandle(ref, (): TrainingDurationHandle => ({ getDuration }), [getDuration]);

	useEffect(() => {
		if (!props.onDurationChange)
			return;

		props.onDurationChange(getDuration());
	}, [hours, minutes, seconds, props.onDurationChange, getDuration]);

	return (
		<div className={popupContentItemClassName}>
			<Label>Hours: {hours}</Label>
			<Slider min={0} max={8} step={1} value={hours} onChange={(_, data) => setHours(data.value)} />
			<Label>Minutes: {minutes}</Label>
			<Slider min={0} max={59} step={1} value={minutes} onChange={(_, data) => setMinutes(data.value)} />
			{props.shouldDisplaySeconds && (
				<>
					<Label>Seconds: {seconds}</Label>
					<Slider min={0} max={59} step={1} value={seconds} onChange={(_, data) => setSeconds(data.value)} />
				</>
			)}
		</div>
	);
});