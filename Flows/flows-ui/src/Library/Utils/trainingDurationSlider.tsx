import { Slider, Label } from '@fluentui/react-components';
import { ForwardedRef, useState } from 'react';
import { popupContentItemClassName } from '../classNameConstants';
import React from 'react';

interface ITrainingDurationSliderProps {
    shouldDisplaySeconds?: boolean;
    hours?: number;
    minutes?: number;
    seconds?: number;
};

export const TrainingDurationSlider = React.forwardRef((props: ITrainingDurationSliderProps, ref: ForwardedRef<any>): JSX.Element => {
    const [hours, setHours] = useState(props.hours ?? 0);
    const [minutes, setMinutes] = useState(props.minutes ?? 0);
    const [seconds, setSeconds] = useState(props.seconds ?? 0);

    React.useEffect(() => {
        setHours(props.hours ?? 0);
        setMinutes(props.minutes ?? 0);
        setSeconds(props.seconds ?? 0);
    }, [props.hours, props.minutes, props.seconds]);

    React.useImperativeHandle(ref, () => ({
        getDuration: () => {
            return (hours * 3600) + (minutes * 60) + seconds;
        }
    }));

    return (
        <div className={popupContentItemClassName}>
            <Label>Hours: {hours}</Label>
            <Slider min={0} max={8} step={1} value={hours} onChange={(_, data) => setHours(data.value)} />
            <Label>Minutes: {minutes}</Label>
            <Slider min={0} max={59} step={1} value={minutes} onChange={(_, data) => setMinutes(data.value)} />
            {props.shouldDisplaySeconds &&
                <>
                    <Label>Seconds: {seconds}</Label>
                    <Slider min={0} max={59} step={1} value={seconds} onChange={(_, data) => setSeconds(data.value)} />
                </>
            }
        </div>
    );
});
