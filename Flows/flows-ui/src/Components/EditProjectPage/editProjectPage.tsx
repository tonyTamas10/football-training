import { TagPickerOnOptionSelectData, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { FC, Fragment, ReactElement, useEffect, useState } from "react";
import { NavigateFunction, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { ACCES_DENIED_ERROR_CODE, ACCESS_DENIED_NAVIGATION_PATH, APPROVE_BUTTON_ICON, APPROVE_BUTTON_LABEL, DATE_ERROR_TITLE, END_DATE_ERROR_MESSAGE, END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE, ERROR_LENGTH_MESSAGE_PROJECT_NAME, ERROR_TITLE, LENGTH_ERROR_TITLE, LOAD_PROJECT_DEFAULT_ERROR_MESSAGE, MEMBERS_TABLE_HEADER, OWNER_TABLE_HEADER, PROJECT_UPDATE_SUCCESS_MESSAGE, REJECT_BUTTON_ICON, REJECT_BUTTON_LABEL, REQUIRED_FIELD_ERRORS_TITLE, REQUIRED_FIELD_NAME_MESSAGE, REQUIRED_FIELD_OWNER_MESSAGE, SAVE_PROJECT_BUTTON_ICON, SAVE_PROJECT_BUTTON_LABEL, SINGLE_LINE_TEXT_FIELD_MAX_LENGTH, START_DATE_ERROR_MESSAGE, SUBMIT_BUTTON_ICON, SUBMIT_BUTTON_LABEL, TOAST_POSITION, UPDATE_PROJECT_DEFAULT_ERROR_MESSAGE, UPDATE_PROJECT_PAGE_TOASTER_ID } from "../../Library/constants";
import { ProjectStatus } from "../../Library/Enums/ProjectStatus";
import { Role } from "../../Library/Enums/Role";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { getDate, isSameDate } from "../../Library/Utils/dateUtils";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IEditProjectData } from "../../Models/IEditProjectData";
import { FieldValue, IFieldsWithValue } from "../../Models/IFieldsWithValue";
import { IProject } from "../../Models/IProject";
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

export const EditProjectPage = (): JSX.Element => {
    const { projectUid } = useParams();
    const navigate: NavigateFunction = useNavigate();
    const currentUser: IUser = useOutletContext();

    const toasterId: string = useId(UPDATE_PROJECT_PAGE_TOASTER_ID);
    const { dispatchToast } = useToastController(toasterId);

    const context: IServices = useServicesContext();
    const queryClient: QueryClient = useQueryClient();

    const [fieldsDisabledState, setFieldsDisabledState] = useState<IFieldDisabledState>({
        isProjectDetailsEditingDisabled: false,
        areFieldsDisabled: true,
        isCommentFieldDisabled: true
    });
    const [project, setProject] = useState<IProject>();
    const [fieldsValues, setFieldsValues] = useState<IFieldsWithValue[]>([]);
    const [pageState, setPageState] = useState<IPageState>({
        isProjectDirty: false,
        areFieldsDirty: false,
        isFieldsError: false
    });

    const { data: projectData, queryKey, isLoading, isError, error } = useFetchQuery<IEditProjectData>(context.projectsService.GetEditProject(projectUid!));

    const updatePageMutation: UseMutationResult<string, AxiosError<string, any>, IUpdateProjectOrFieldValues> = useMutation({
        ...context.projectsService.UpdateProjectAndFieldValues(),
        onSuccess: (): void => {
            queryClient.invalidateQueries({
                queryKey: queryKey
            });

            notifyMessage({
                intent: ToastIntentValues.Success,
                title: PROJECT_UPDATE_SUCCESS_MESSAGE,
                messages: [],
                dispatchToast: dispatchToast
            });
        },
        onError: (error: AxiosError<string>): void => {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: ERROR_TITLE,
                messages: [error.response?.data ?? UPDATE_PROJECT_DEFAULT_ERROR_MESSAGE],
                dispatchToast: dispatchToast
            });
        }
    });

    const updateProjectStatusMutation: UseMutationResult<string, AxiosError<string, any>, IProjectStatusShallow> = useMutation({
        ...context.projectsService.UpdateProjectStatus(),
        onSuccess: (response: string): void => {
            queryClient.invalidateQueries({
                queryKey: queryKey
            });

            notifyMessage({
                intent: ToastIntentValues.Success,
                title: response,
                messages: [],
                dispatchToast: dispatchToast
            });
        },
        onError: (error: AxiosError<string>): void => {
            notifyMessage({
                intent: ToastIntentValues.Error,
                title: ERROR_TITLE,
                messages: [error.response?.data ?? UPDATE_PROJECT_DEFAULT_ERROR_MESSAGE],
                dispatchToast: dispatchToast
            });
        }
    });

    const canEditProjectDetails = (): boolean => {
        switch (currentUser.Role) {
            case Role.Administrator:
                return true;
            case Role.ProjectOwner:
                return currentUser.UserUid === projectData?.Project.Owner?.UserUid;
            case Role.ProjectMember:
                return false;
            default:
                return false;
        }
    };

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
            messages: [error.response?.data ?? LOAD_PROJECT_DEFAULT_ERROR_MESSAGE],
            dispatchToast: dispatchToast
        });
    }, [error]);

    useEffect((): void => {
        if (isLoading || !projectData)
            return;

        setProject(projectData!.Project);
        setFieldsValues(projectData?.StageFieldValues ?? []);

        let disabledStates: IFieldDisabledState;
        switch (projectData.Project.Status) {
            case ProjectStatus.Approved:
                disabledStates = {
                    isProjectDetailsEditingDisabled: true,
                    areFieldsDisabled: true,
                    isCommentFieldDisabled: true
                };
                break;
            case ProjectStatus.Submitted:
                disabledStates = {
                    isProjectDetailsEditingDisabled: true,
                    areFieldsDisabled: true,
                    isCommentFieldDisabled: false || !canEditProjectDetails()
                };
                break;
            default:
                disabledStates = {
                    isProjectDetailsEditingDisabled: !canEditProjectDetails(),
                    areFieldsDisabled: false,
                    isCommentFieldDisabled: true
                };
                break;
        }

        setFieldsDisabledState(disabledStates);
    }, [projectData]);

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
        return project?.Name !== projectData?.Project.Name
            || project?.Description !== projectData?.Project.Description
            || !isSameDate(new Date(project?.StartDate!), new Date(projectData?.Project.StartDate!))
            || !isSameDate(new Date(project?.EndDate!), new Date(projectData?.Project.EndDate!))
            || project?.Owner?.UserUid !== projectData?.Project.Owner?.UserUid
            || areMembersDifferent(project?.Members!, projectData?.Project.Members!)
            || project?.CurrentStage.StageUid !== projectData?.Project.CurrentStage.StageUid;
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

        if (pageState.areFieldsDirty || pageState.isProjectDirty) {
            updatePageMutation.mutate(updateProjectOrFieldValues, onSuccess ? {
                onSuccess: onSuccess
            } : undefined);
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
        const startDate: Date = getDate(new Date(project!.StartDate));
        const endDate: Date = getDate(new Date(project!.EndDate));

        const originalStartDate: Date = getDate(new Date(projectData?.Project.StartDate!));
        const originalEndDate: Date = getDate(new Date(projectData?.Project.EndDate!));

        if (!project!.Name) {
            requiredFieldErrors.push(REQUIRED_FIELD_NAME_MESSAGE);
        }

        if (!project!.Owner?.UserUid) {
            requiredFieldErrors.push(REQUIRED_FIELD_OWNER_MESSAGE);
        }

        if (!isSameDate(startDate, originalStartDate) && startDate < today) {
            dateErrors.push(START_DATE_ERROR_MESSAGE);
        }

        if (!isSameDate(endDate, originalEndDate) && endDate < today) {
            dateErrors.push(END_DATE_LATER_THAN_TODAY_ERROR_MESSAGE);
        }

        if (endDate < startDate) {
            dateErrors.push(END_DATE_ERROR_MESSAGE);
        }

        if (project!.Name.length > SINGLE_LINE_TEXT_FIELD_MAX_LENGTH) {
            lenghtErrors.push(ERROR_LENGTH_MESSAGE_PROJECT_NAME);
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

                setProject((prevProject: IProject | undefined): IProject => ({
                    ...prevProject!,
                    [fieldName]: tagPickerData.selectedOptions.map((memberId: string): IUser => projectData!.Members.find((user: IUser): boolean => user.UserUid === memberId)!)
                }));
                return;
            }
        }

        if (fieldName === OWNER_TABLE_HEADER) {
            setProject((prevProject: IProject | undefined): IProject => ({
                ...prevProject!,
                [fieldName]: projectData!.Owners.find((owner: IUser): boolean => owner.UserUid == value)!
            }));
            return;
        }

        setProject((prevProject: IProject | undefined): IProject => ({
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

    const isButtonDisabled = (buttonName: string): boolean => {
        if (projectData?.Project.Status === ProjectStatus.Approved) {
            return true;
        }

        switch (buttonName) {
            case SAVE_PROJECT_BUTTON_LABEL || SUBMIT_BUTTON_LABEL:
                return (!pageState.isProjectDirty && !pageState.areFieldsDirty) || pageState.isFieldsError;
            case SUBMIT_BUTTON_LABEL:
                return projectData?.Project!.Status !== ProjectStatus.Draft && projectData?.Project!.Status !== ProjectStatus.Rejected;
            case APPROVE_BUTTON_LABEL:
            case REJECT_BUTTON_LABEL:
                return currentUser.Role !== Role.ProjectMember && projectData?.Project!.Status !== ProjectStatus.Submitted;
            default:
                return true;
        }
    };

    const updateProjectStatus = (newStatus: ProjectStatus, comments?: string | undefined): void => {
        updateProjectStatusMutation.mutate({
            ProjectUid: projectData?.Project.ProjectUid!,
            Status: newStatus,
            Comments: comments
        });
    };

    const toolbarButton: JSX.Element[] = [
        <IconLabelButton label={SAVE_PROJECT_BUTTON_LABEL} iconName={SAVE_PROJECT_BUTTON_ICON} onClick={(): void => onSave()} isDisabled={isButtonDisabled(SAVE_PROJECT_BUTTON_LABEL)} />,
        <IconLabelButton label={SUBMIT_BUTTON_LABEL} iconName={SUBMIT_BUTTON_ICON} onClick={(): void => onSave(() => updateProjectStatus(ProjectStatus.Submitted), true)} isDisabled={isButtonDisabled(SUBMIT_BUTTON_LABEL)} />,
        <IconLabelButton label={APPROVE_BUTTON_LABEL} iconName={APPROVE_BUTTON_ICON} onClick={(): void => updateProjectStatus(ProjectStatus.Approved, project!.Comments)} isDisabled={isButtonDisabled(APPROVE_BUTTON_LABEL)} />,
        <IconLabelButton label={REJECT_BUTTON_LABEL} iconName={REJECT_BUTTON_ICON} onClick={(): void => updateProjectStatus(ProjectStatus.Rejected, project!.Comments)} isDisabled={isButtonDisabled(REJECT_BUTTON_LABEL)} />
    ];

    const filteredToolbarButton: JSX.Element[] = currentUser.Role === Role.ProjectMember
        ? toolbarButton.filter((button: JSX.Element): boolean => button.props.label === SUBMIT_BUTTON_LABEL || button.props.label === SAVE_PROJECT_BUTTON_LABEL)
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
                        <div className={displayStatusClassName}>
                            {project
                                ? <Fragment>
                                    {getStatusIcon(project!.Status)}
                                    {ProjectStatus[project!.Status]}
                                </Fragment>
                                : ""
                            }
                        </div>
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