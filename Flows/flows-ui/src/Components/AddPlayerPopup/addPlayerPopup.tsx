import { Button, Combobox, Dialog, DialogActions, DialogBody, DialogContent, DialogSurface, DialogTitle, DialogTrigger, Field, Input, InputOnChangeData, Label, Option, OptionOnSelectData } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { ForwardedRef, forwardRef, useEffect, useImperativeHandle, useState } from "react";
import { v4 as uuidv4 } from "uuid";
import { popupContentContainerClassName, popupContentItemClassName } from "../../Library/classNameConstants";
import { ADD_PLAYER_POPUP_TITLE, CLOSE_BUTTON_TEXT, DEFAULT_SAVE_BUTTON_TEXT, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELD_NAME_MESSAGE, REQUIRED_FIELD_NATIONALITY_MESSAGE, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE, UPDATE_ERROR_KEY } from "../../Library/constants";
import { BaseFoot } from "../../Library/Enums/BaseFoot";
import { Position } from "../../Library/Enums/Position";
import { renderErrorMessageBar } from "../../Library/Utils/errorUtils/errorUtils";
import { IPlayer } from "../../Models/IPlayer";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { IAddPlayerPopupProps } from "./addPlayerPopup.types";

export const AddPlayerPopup = forwardRef((props: IAddPlayerPopupProps, ref: ForwardedRef<any>): JSX.Element => {
    const context: IServices = useServicesContext();
    const queryClient: QueryClient = useQueryClient();

    const [playerToAdd, setPlayerToAdd] = useState<IPlayer>({
        PlayerUid: uuidv4(),
        Name: "",
        Age: 21,
        Nationality: "",
        Position: Position.Midfielder,
        BaseFoot: BaseFoot.RightFoot,
        Height: 180,
        Weight: 75
    });
    const [errors, setErrors] = useState<Map<string, string[]>>(new Map<string, string[]>());
    const [isDirty, setIsDirty] = useState<boolean>(false);

    const playerAddMutation: UseMutationResult<string, AxiosError<string>, IPlayer> = useMutation({
        ...context.playersService.AddPlayer(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({ queryKey: props.loadQueryKey });
            props.onSuccess();
        },
        onError: (error: AxiosError<string>): void => {
            setErrors((prev: Map<string, string[]>): Map<string, string[]> => {
                prev.set(UPDATE_ERROR_KEY, [error.response?.data ?? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE]);
                return prev;
            });
        }
    });

    useEffect((): void => {
        setIsDirty(playerToAdd.Name !== "");
    }, [playerToAdd]);

    useImperativeHandle(ref, (): { getPlayer: () => IPlayer } => ({
        getPlayer: (): IPlayer => playerToAdd
    }));

    const handleInputChange = (field: keyof IPlayer, data: InputOnChangeData | OptionOnSelectData): void => {
        const inputValue: string | undefined = (data as InputOnChangeData).value;
        const optionValue: unknown = (data as OptionOnSelectData).optionValue;
        const newValue: string | unknown = inputValue !== undefined ? inputValue : optionValue;
        setPlayerToAdd((prev: IPlayer): IPlayer => ({ ...prev, [field]: newValue as any }));
    };

    const onPositionChange = (_: any, data: OptionOnSelectData): void => {
        if (!data.optionValue)
            return;

        setPlayerToAdd(prev => ({
            ...prev,
            Position: Position[data.optionValue as keyof typeof Position]
        }));
    };

    const onBaseFootChange = (_: any, data: OptionOnSelectData): void => {
        if (!data.optionValue)
            return;

        setPlayerToAdd(prev => ({
            ...prev,
            BaseFoot: BaseFoot[data.optionValue as keyof typeof BaseFoot]
        }));
    };

    const validateInputs = (): boolean => {
        const newErrors: Map<string, string[]> = new Map<string, string[]>();
        const requiredMessages: string[] = [];

        if (playerToAdd.Name === "") {
            requiredMessages.push(REQUIRED_FIELD_NAME_MESSAGE);
        }

        if (playerToAdd.Nationality === "") {
            requiredMessages.push(REQUIRED_FIELD_NATIONALITY_MESSAGE);
        }

        if (requiredMessages.length > 0) {
            newErrors.set(REQUIRED_FIELD_ERRORS_TITLE, requiredMessages);
        }

        setErrors(newErrors);
        return newErrors.size === 0;
    };

    const onSubmit = (): void => {
        if (!validateInputs())
            return;

        playerAddMutation.mutate(playerToAdd);
    };

    return (
        <Dialog modalType="alert" open={true}>
            <DialogSurface>
                <DialogBody>
                    <DialogTitle>{ADD_PLAYER_POPUP_TITLE}</DialogTitle>
                    <DialogContent>
                        <div className={popupContentContainerClassName}>
                            <div className={popupContentItemClassName}>
                                {renderErrorMessageBar(errors, REQUIRED_FIELD_ERRORS_TITLE, true, REQUIRED_FIELD_ERRORS_TITLE)}
                                {renderErrorMessageBar(errors, UPDATE_ERROR_KEY)}
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{NAME_LABEL}</Label>
                                <Field validationMessage={playerToAdd.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH ? TEXT_INPUT_LENGTH_EXCEEDED_ERROR_MESSAGE : ''}>
                                    <Input value={playerToAdd.Name} onChange={(_, data) => handleInputChange('Name', data)} />
                                </Field>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{AGE_LABEL}</Label>
                                <Input type="number" value={playerToAdd.Age.toString()} onChange={(_, data) => handleInputChange('Age', data)} />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{NATIONALITY_LABEL}</Label>
                                <Input value={playerToAdd.Nationality} onChange={(_, data) => handleInputChange('Nationality', data)} />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{POSITION_LABEL}</Label>
                                <Combobox id="positionCombo" value={Position[playerToAdd.Position]} selectedOptions={[Position[playerToAdd.Position] ?? Position.Goalkeeper]} onOptionSelect={onPositionChange}>
                                    {Object.keys(Position).filter(key => isNaN(Number(key))).map(option => (
                                        <Option key={option}>{option}</Option>
                                    ))}
                                </Combobox>
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{HEIGHT_LABEL}</Label>
                                <Input type="number" value={playerToAdd.Height.toString()} onChange={(_, data) => handleInputChange('Height', data)} />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{WEIGHT_LABEL}</Label>
                                <Input type="number" value={playerToAdd.Weight.toString()} onChange={(_, data) => handleInputChange('Weight', data)} />
                            </div>
                            <div className={popupContentItemClassName}>
                                <Label required>{BASE_FOOT_LABEL}</Label>
                                <Combobox id="baseFootCombo" value={BaseFoot[playerToAdd.BaseFoot]} selectedOptions={[BaseFoot[playerToAdd.BaseFoot] ?? BaseFoot.LeftFoot]} onOptionSelect={onBaseFootChange}>
                                    {Object.keys(BaseFoot).filter(key => isNaN(Number(key))).map(option => (
                                        <Option key={option}>{option}</Option>
                                    ))}
                                </Combobox>
                            </div>
                        </div>
                    </DialogContent>
                    <DialogActions>
                        {isDirty ? (
                            <DialogTrigger>
                                <Button appearance="secondary">{CLOSE_BUTTON_TEXT}</Button>
                            </DialogTrigger>
                        ) : (
                            <DialogTrigger>
                                <Button appearance="secondary" onClick={props.onClose}>{CLOSE_BUTTON_TEXT}</Button>
                            </DialogTrigger>
                        )}
                        <Button appearance="primary" onClick={onSubmit}>{DEFAULT_SAVE_BUTTON_TEXT}</Button>
                    </DialogActions>
                </DialogBody>
            </DialogSurface>
        </Dialog>
    );
});

const NAME_LABEL: string = "Name";
const AGE_LABEL: string = "Age";
const NATIONALITY_LABEL: string = "Nationality";
const POSITION_LABEL: string = "Position";
const HEIGHT_LABEL: string = "Height";
const WEIGHT_LABEL: string = "Weight";
const BASE_FOOT_LABEL: string = "Base Foot";
