import { TagPickerOnOptionSelectData, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { FC, Fragment, ReactElement, useEffect, useState } from "react";
import { NavigateFunction, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { ACCES_DENIED_ERROR_CODE, ACCESS_DENIED_NAVIGATION_PATH, APPROVE_BUTTON_ICON, APPROVE_BUTTON_LABEL, DATE_ERROR_TITLE, END_DATE_ERROR_MESSAGE, END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE, ERROR_LENGTH_MESSAGE_PLAYER_NAME, ERROR_TITLE, LENGTH_ERROR_TITLE, LOAD_PLAYER_DEFAULT_ERROR_MESSAGE, MEMBERS_TABLE_HEADER, OWNER_TABLE_HEADER, PLAYER_UPDATE_SUCCESS_MESSAGE, REJECT_BUTTON_ICON, REJECT_BUTTON_LABEL, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELD_NAME_MESSAGE, REQUIRED_FIELD_OWNER_MESSAGE, SAVE_PLAYER_BUTTON_ICON, SAVE_PLAYER_BUTTON_LABEL, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_ERROR_MESSAGE, SUBMIT_BUTTON_ICON, SUBMIT_BUTTON_LABEL, TOAST_POSITION, UPDATE_PLAYER_DEFAULT_ERROR_MESSAGE, UPDATE_PLAYER_PAGE_TOASTER_ID } from "../../Library/constants";
import { ProjectStatus } from "../../Library/Enums/ProjectStatus";
import { Role } from "../../Library/Enums/Role";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { getDate, isSameDate } from "../../Library/Utils/dateUtils";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IEditProjectData } from "../../Models/IEditProjectData";
import { FieldValue, IFieldsWithValue } from "../../Models/IFieldsWithValue";
import { IProjectStatusShallow } from "../../Models/IProjectStatusShallow";
import { IUpdateProjectOrFieldValues } from "../../Models/IUpdateProjectOrFieldValues";
import { IUser } from "../../Models/IUser";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import { ProjectDetails } from "../ProjectDetails/projectDetails";
import { ProjectStageInfo } from "../ProjectStageInfo/projectStageInfo";
import { ToolBar } from "../ToolBar/toolBar";
import { displayStatusClassName, editProjectContainerClassName, editProjectPageClassName, toolBarContainerClassName } from "./editProjectPage.style";
import { IFieldDisabledState, InputDataTypes, IPageState, statusIconsList } from "./editProjectPage.types";
import { isNullUndefinedOrEmpty } from "../../Library/Utils/validationUtils";
import { IPlayer } from "../../Models/IPlayer";

export const EditProjectPage = (): JSX.Element => {
    const { projectUid } = useParams();
    const navigate: NavigateFunction = useNavigate();
    const currentUser: IUser = useOutletContext();

    const toasterId: string = useId(UPDATE_PLAYER_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context: IServices = useServicesContext();
    const queryClient: QueryClient = useQueryClient();

    const [fieldsDisabledState, setFieldsDisabledState] = useState<IFieldDisabledState>({
        isProjectDetailsEditingDisabled: false,
        areFieldsDisabled: true,
        isCommentFieldDisabled: true
    });
    const [project, setProject] = useState<IPlayer>();
    const [fieldsValues, setFieldsValues] = useState<IFieldsWithValue[]>([]);
    const [pageState, setPageState] = useState<IPageState>({
        isProjectDirty: false,
        areFieldsDirty: false,
        isFieldsError: false
    });

    const { data: projectData, queryKey, isLoading, isError, error } = useFetchQuery<IEditProjectData>(context.playersService.GetEditProject(projectUid!));

    useEffect((): void => {
        if (!error)
            return;

        if (error.response?.status === ACCES_DENIED_ERROR_CODE) {
            navigate(ACCESS_DENIED_NAVIGATION_PATH);
            return;
        }

        notifyMessage({
            intent: ToastIntentValues.Error,
            title: ERROR_TITLE,
            messages: [error.response?.data ?? LOAD_PLAYER_DEFAULT_ERROR_MESSAGE],
            dispatchToast: dispatchToast
        });
    }, [error]);

    useEffect((): void => {
        if (!project)
            return;

        if (!projectData?.Project)
            return;

        setPageState((prevState: IPageState): IPageState => ({
            ...prevState,
            isProjectDirty: isProjectChanged()
        }));
    }, [project]);

    useEffect((): void => {
        if (!projectData?.StageFieldValues)
            return;

        setPageState((prevState: IPageState): IPageState => ({
            ...prevState,
            areFieldsDirty: areFieldsChanged()
        }));
    }, [fieldsValues]);

    const isProjectChanged = (): boolean => {
        return project?.Name !== projectData?.Project.Name;
    };

    const areMembersDifferent = (firstMembers: IUser[], secondMembers: IUser[]): boolean => {
        if (firstMembers.length !== secondMembers.length)
            return true;

        const membersExistenceDifference: boolean[] = firstMembers.map((user: IUser): boolean => secondMembers.some((secondUser: IUser): boolean => secondUser.UserUid === user.UserUid));
        return membersExistenceDifference.some((isSame: boolean): boolean => !isSame);
    };

    const areFieldsChanged = (): boolean => {
        if (fieldsValues.length !== projectData?.StageFieldValues.length) {
            return true;
        }

        const fieldsExistenceDifference: boolean[] = fieldsValues.map((field: IFieldsWithValue): boolean =>
            projectData.StageFieldValues.some((projectField: IFieldsWithValue): boolean =>
                projectField.FieldUid === field.FieldUid &&
                projectField.Name === field.Name &&
                projectField.Type === field.Type &&
                isSameFieldValues(projectField.Value, field.Value)
            )
        );

        return fieldsExistenceDifference.some((isSame: boolean): boolean => !isSame);
    };

    const isSameFieldValues = (first: FieldValue, second: FieldValue): boolean => {
        first = first ?? "";
        second = second ?? "";

        return first == second || isSameDate(new Date(first!), new Date(second!));
    };

    const onSave = (onSuccess?: () => void, isSubmitting: boolean = false): void => {
        if (!validateFields(isSubmitting)) {
            return;
        }

        if (!validateInputs()) {
            return;
        }

        let updateProjectOrFieldValues: IUpdateProjectOrFieldValues = {};

        if (pageState.isProjectDirty) {
            updateProjectOrFieldValues.Project = project;
        }

        if (pageState.areFieldsDirty) {
            updateProjectOrFieldValues.FieldValues = fieldsValues;
        }
        else {
            if (onSuccess) {
                onSuccess();
            }
        }
    };

    const validateFields = (isSubmitting: boolean): boolean => {
        const missingFieldNames: string[] = fieldsValues
            .filter((fieldValue: IFieldsWithValue): boolean => isSubmitting && isNullUndefinedOrEmpty(fieldValue.Value))
            .map((fieldValue: IFieldsWithValue): string => fieldValue.Name);

        if (missingFieldNames.length !== 0) {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: REQUIRED_FIELD_ERRORS_TITLE,
                messages: missingFieldNames,
                dispatchToast: dispatchToast
            });
        }

        return missingFieldNames.length === 0;
    };

    const validateInputs = (): boolean => {
        let isProjectValid: boolean = true;

        const requiredFieldErrors: string[] = [];
        const dateErrors: string[] = [];
        const lenghtErrors: string[] = [];

        const today: Date = getDate(new Date());

        if (!project!.Name) {
            requiredFieldErrors.push(REQUIRED_FIELD_NAME_MESSAGE);
        }

        if (requiredFieldErrors.length) {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: REQUIRED_FIELD_ERRORS_TITLE,
                messages: requiredFieldErrors,
                dispatchToast: dispatchToast
            });

            isProjectValid = false;
        }

        if (dateErrors.length) {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: DATE_ERROR_TITLE,
                messages: dateErrors,
                dispatchToast: dispatchToast
            });

            isProjectValid = false;
        }

        if (lenghtErrors.length) {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: LENGTH_ERROR_TITLE,
                messages: lenghtErrors,
                dispatchToast: dispatchToast
            });

            isProjectValid = false;
        }

        return isProjectValid;
    };

    const onProjectFieldChange = (value: InputDataTypes, fieldName: string): void => {
        if (fieldName === MEMBERS_TABLE_HEADER) {
            if (typeof value === 'object' && value !== null && 'selectedOptions' in value) {
                const tagPickerData: TagPickerOnOptionSelectData = value as TagPickerOnOptionSelectData;
                if (!tagPickerData.selectedOptions) {
                    return;
                }

                setProject((prevProject: IPlayer | undefined): IPlayer => ({
                    ...prevProject!,
                    [fieldName]: tagPickerData.selectedOptions.map((memberId: string): IUser => projectData!.Members.find((user: IUser): boolean => user.UserUid === memberId)!)
                }));
                return;
            }
        }

        if (fieldName === OWNER_TABLE_HEADER) {
            setProject((prevProject: IPlayer | undefined): IPlayer => ({
                ...prevProject!,
                [fieldName]: projectData!.Owners.find((owner: IUser): boolean => owner.UserUid == value)!
            }));
            return;
        }

        setProject((prevProject: IPlayer | undefined): IPlayer => ({
            ...prevProject!,
            [fieldName]: value
        }));
    };

    const onFieldValueChange = (stageFieldValueUid: string, value: FieldValue): void => {
        setFieldsValues((prevFields: IFieldsWithValue[]): IFieldsWithValue[] => {
            const fieldIndex: number = prevFields.findIndex((field: IFieldsWithValue): boolean => field.FieldUid === stageFieldValueUid);
            if (fieldIndex !== -1) {
                const updatedFields: IFieldsWithValue[] = [...prevFields];
                updatedFields[fieldIndex] = {
                    ...updatedFields[fieldIndex],
                    Value: value
                };
                return updatedFields;
            }

            return prevFields;
        });
    };

    const onFieldError = (isError: boolean): void => {
        setPageState((prevState: IPageState): IPageState => ({
            ...prevState,
            isFieldsError: isError
        }));
    };

    const toolbarButton: JSX.Element[] = [
        <IconLabelButton label={SAVE_PLAYER_BUTTON_LABEL} iconName={SAVE_PLAYER_BUTTON_ICON} onClick={(): void => onSave()} />,
        <IconLabelButton label={SUBMIT_BUTTON_LABEL} iconName={SUBMIT_BUTTON_ICON} onClick={(): void => onSave(() => {})} />,
        <IconLabelButton label={APPROVE_BUTTON_LABEL} iconName={APPROVE_BUTTON_ICON} onClick={(): void => {}} />,
        <IconLabelButton label={REJECT_BUTTON_LABEL} iconName={REJECT_BUTTON_ICON} onClick={(): void => {}} />
    ];

    const filteredToolbarButton: JSX.Element[] = currentUser.Role === Role.StaffMember
        ? toolbarButton.filter((button: JSX.Element): boolean => button.props.label === SUBMIT_BUTTON_LABEL || button.props.label === SAVE_PLAYER_BUTTON_LABEL)
        : toolbarButton;

    const getStatusIcon = (status: ProjectStatus): ReactElement | undefined => {
        if (status === undefined)
            return;

        const Icon: FC = statusIconsList[status];
        return <Icon />;
    };

    return (
        <div className={editProjectPageClassName}>
            <Toaster
                toasterId={toasterId}
                position={TOAST_POSITION}
                timeout={2000}
            />
            {!isError &&
                <div className={editProjectContainerClassName}>
                    <ProjectStageInfo project={project ?? undefined} stages={projectData?.Stages} isLoading={isLoading} />
                    <div className={toolBarContainerClassName}>
                        <ToolBar items={filteredToolbarButton} />
                    </div>
                    <ProjectDetails
                        project={project ?? undefined}
                        members={projectData?.Members}
                        owners={projectData?.Owners}
                        stageFieldValues={fieldsValues}
                        isCommentsFieldDisabled={fieldsDisabledState.isCommentFieldDisabled}
                        isOwnerDisabled={currentUser.Role !== Role.Administrator}
                        isEditingDisabled={fieldsDisabledState.isProjectDetailsEditingDisabled}
                        areFieldsDisabled={fieldsDisabledState.areFieldsDisabled}
                        isLoading={isLoading}
                        onFieldChange={onProjectFieldChange}
                        onFieldValueChange={onFieldValueChange}
                        onFieldError={onFieldError} />
                </div>
            }
        </div>
    );
};