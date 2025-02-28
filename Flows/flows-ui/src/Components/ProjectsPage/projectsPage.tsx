import { TableRowId, Title2, Toaster, useId, useToastController } from "@fluentui/react-components";
import { QueryClient, useMutation, UseMutationResult, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { NavigateFunction, useNavigate, useOutletContext } from "react-router-dom";
import { JSX } from "react/jsx-runtime";
import { ADD_BUTTON_LABEL, CANCEL_BUTTON_LABEL, DELETE_BUTTON_LABEL, DELETE_CONFIRMATION_MESSAGE, EDIT_BUTTON_LABEL, ERROR_TITLE, PROJECT_ADD_SUCCESS_MESSAGE, PROJECT_DELETE_DEFAULT_ERROR_MESSAGE, PROJECT_INFO_NAVIGATION_PATH, PROJECT_PAGE_TOASTER_ID, PROJECTS_NAVIGATION_PATH, TOAST_POSITION, TOAST_TIMEOUT_VALUE } from "../../Library/constants";
import { Role } from "../../Library/Enums/Role";
import { ToastIntentValues } from "../../Library/Enums/ToastIntentValues";
import { ADD_BUTTON_ICON, DELETE_BUTTON_ICON, EDIT_BUTTON_ICON } from "../../Library/styleConstants";
import { notifyMessage } from "../../Library/Utils/toastMessageUtils";
import { IProject } from "../../Models/IProject";
import { IUser } from "../../Models/IUser";
import { useFetchQuery } from "../../Services/Hooks/hooks";
import { useServicesContext } from "../../Services/ServicesContext/servicesContext";
import { IServices } from "../../Services/ServicesContext/servicesContext.types";
import { AddProjectPopup } from "../AddProjectPopup/addProjectPopup";
import { ConfirmationDialog } from "../ConfirmationDialog/confirmationDialog";
import { IconLabelButton } from "../IconLabelButton/iconLabelButton";
import ProjectsList from "../ProjectsList/projectsList";
import { ToolBar } from "../ToolBar/toolBar";
import { elementsContainerClassName } from "./projectsPage.style";

export const ProjectsPage = (): JSX.Element => {
	const toasterId: string = useId(PROJECT_PAGE_TOASTER_ID);
	const { dispatchToast } = useToastController(toasterId);

	const queryClient: QueryClient = useQueryClient();
	const context: IServices = useServicesContext();
	const currentUser: IUser = useOutletContext();

	const [selectedProjects, setSelectedProjects] = useState<IProject[]>([]);
	const [selectedProject, setSelectedProject] = useState<IProject>(selectedProjects[0]);
	const [isAddPopupOpen, setIsAddPopupOpen] = useState<boolean>(false);
	const [shouldClearSelection, setShouldClearSelection] = useState<boolean>(false);

	const { data: projects = [], queryKey: getProjectsQueryKey, isLoading, error } = useFetchQuery(context.projectsService.GetAll());

	const navigate: NavigateFunction = useNavigate();

	useEffect((): void => {
		if (!error)
			return;

		notifyMessage({
			intent: ToastIntentValues.Error,
			title: ERROR_TITLE,
			messages: [error.response!.data],
			dispatchToast: dispatchToast
		});
	}, [error]);

	const projectsDeleteMutation: UseMutationResult<void, AxiosError<string, any>, string[], unknown> = useMutation({
		...context.projectsService.BulkDelete(),
		onSuccess: (): void => {
			queryClient.invalidateQueries({
				queryKey: getProjectsQueryKey
			});
		},
		onError: (error: AxiosError<string>): void => {
			const errorMessage: string | undefined = error.response?.data;

			notifyMessage({
				intent: ToastIntentValues.Error,
				title: ERROR_TITLE,
				messages: [errorMessage ?? PROJECT_DELETE_DEFAULT_ERROR_MESSAGE],
				dispatchToast: dispatchToast
			});
		}
	});

	const toggleAddPopup = (): void => {
		setIsAddPopupOpen(!isAddPopupOpen);
	};

	const onAddProject = (): void => {
		toggleAddPopup();

		notifyMessage({
			intent: ToastIntentValues.Success,
			title: PROJECT_ADD_SUCCESS_MESSAGE,
			messages: [],
			dispatchToast: dispatchToast
		});
	};

	const onSelectionChange = (selectedItemsIds: Set<TableRowId>): void => {
		const selectedProjectFromList: IProject[] = (projects ?? []).filter((project: IProject): boolean => selectedItemsIds.has(project.ProjectUid));
		setSelectedProjects(selectedProjectFromList);
		setSelectedProject(selectedProjectFromList[0]);
		setShouldClearSelection(false);
	};

	const onEdit = (): void => {
		navigate(`${PROJECTS_NAVIGATION_PATH}${PROJECT_INFO_NAVIGATION_PATH}/${selectedProject.ProjectUid}`);
	};

	const handleDelete = async (): Promise<void> => {
		projectsDeleteMutation.mutate(selectedProjects.map((selectedProject: IProject): string => selectedProject.ProjectUid));
		setShouldClearSelection(true);
	};

	const isButtonDisabled = (buttonName: string): boolean => {
		switch (buttonName) {
			case ADD_BUTTON_LABEL:
				return currentUser.Role !== Role.Administrator;
			case EDIT_BUTTON_LABEL:
				return selectedProjects.length !== 1;
			case DELETE_BUTTON_LABEL:
				return selectedProjects.length === 0 || currentUser.Role !== Role.Administrator;
			default:
				return true;
		};
	};

	const toolbarButtons: JSX.Element[] = [
		<IconLabelButton label={ADD_BUTTON_LABEL} iconName={ADD_BUTTON_ICON} onClick={toggleAddPopup} isDisabled={isButtonDisabled(ADD_BUTTON_LABEL)} />,
		<IconLabelButton label={EDIT_BUTTON_LABEL} iconName={EDIT_BUTTON_ICON} onClick={onEdit} isDisabled={isButtonDisabled(EDIT_BUTTON_LABEL)} />,
		<ConfirmationDialog
			content={DELETE_CONFIRMATION_MESSAGE}
			confirmButtonLabel={DELETE_BUTTON_LABEL}
			cancelButtonLabel={CANCEL_BUTTON_LABEL}
			onConfirm={handleDelete}
			trigger={<IconLabelButton label={DELETE_BUTTON_LABEL} iconName={DELETE_BUTTON_ICON} isDisabled={isButtonDisabled(DELETE_BUTTON_LABEL)} />}
		/>
	];

	return (
		<div className={elementsContainerClassName}>
			<Toaster
				toasterId={toasterId}
				position={TOAST_POSITION}
				timeout={TOAST_TIMEOUT_VALUE}
			/>
			<Title2>Projects</Title2>
			<ToolBar items={toolbarButtons}></ToolBar>
			<ProjectsList
				projects={projects}
				isLoading={isLoading}
				onSelectionChange={onSelectionChange}
				shouldClearSelection={shouldClearSelection}
			/>
			{isAddPopupOpen &&
				<AddProjectPopup
					onClose={toggleAddPopup}
					onSuccess={onAddProject}
					loadQueryKey={getProjectsQueryKey}
				/>
			}
		</div>
	);
};