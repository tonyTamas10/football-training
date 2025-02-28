using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;

namespace Flows.BLL
{
    public class ProjectsBL : BLObject
    {
        #region Constructor
        public ProjectsBL(BLContext bLContext) : base(bLContext) { }
        #endregion Constructor

        #region Methods
        public List<ProjectDTO> GetAll()
        {
            try
            {
                User currentUser = _bLContext.UsersBL.GetLoggedUser();
                switch (currentUser.Role)
                {
                    case Role.Administrator:
                        return _mapper.Map<List<ProjectDTO>>(_bLContext.DALContext.ProjectsDAL.GetAll());
                    default:
                        return _mapper.Map<List<ProjectDTO>>(_bLContext.DALContext.ProjectsDAL.GetProjectsByUserUid(currentUser.UserGUID));
                }
            }
            catch (Exception e)
            {
                LogAndThrowError(e, "There was an error while retrieving all projects");
                return null;
            }
        }

        public ProjectDTO? GetById(Guid projectUid)
        {
            try
            {
                return _mapper.Map<ProjectDTO>(_bLContext.DALContext.ProjectsDAL.GetById(projectUid));
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while retrieving project with ProjectGUID {projectUid}");
                return null;
            }
        }

        public Dictionary<Status, int> GetProjectStatusCount()
        {
            List<ProjectDTO> currentProjects = GetAll();

            Dictionary<Status, int> projectStautsChartData = new Dictionary<Status, int>();
            foreach (Status status in Enum.GetValues(typeof(Status)))
            {
                projectStautsChartData.Add(status, currentProjects.Count(project => project.Status == status));
            }

            return projectStautsChartData;
        }

        public List<ProjectDTO> GetProjectsByUserUid(Guid userUid)
        {
            try
            {
                return _mapper.Map<List<ProjectDTO>>(_bLContext.DALContext.ProjectsDAL.GetProjectsByUserUid(userUid));
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while searching for a project by UserGUID, UserGUID : {userUid}");
                return null;
            }
        }

        public EditProjectDTO GetEditProjectData(Guid projectUid)
        {
            Project? project = _bLContext.DALContext.ProjectsDAL.GetProjectByUid(projectUid);
            if (project == null)
            {
                LogAndThrowValidationException($"There was an error while searching for a project by its GUID (ProjectGUID : {projectUid}");
            }

            List<Stage> stages;
            List<StageFieldValue> fields;
            if (project.Status == Status.Approved)
            {
                stages = _bLContext.DALContext.StagesDAL.GetAll()
                            .TakeWhile(stage => stage.Order <= project.CurrentStage.Order)
                            .ToList();
                fields = _bLContext.DALContext.StageFieldValuesDAL.GetAllFieldValuesByProject(project);
            }
            else
            {
                stages = _bLContext.DALContext.StagesDAL.GetAll();
                fields = _bLContext.DALContext.StageFieldValuesDAL.GetCurrentStageFieldValuesByProjectUid(projectUid);
            }

            try
            {
                return new EditProjectDTO
                {
                    Project = _mapper.Map<ProjectDTO>(project),
                    Stages = _mapper.Map<List<StageDTO>>(stages),
                    Members = _mapper.Map<List<UserDTO>>(_bLContext.DALContext.UsersDAL.GetUsersByRole(Role.ProjectMember)),
                    Owners = _mapper.Map<List<UserDTO>>(_bLContext.DALContext.UsersDAL.GetUsersByRole(Role.ProjectOwner)),
                    StageFieldValues = _mapper.Map<List<StageFieldValueDTO>>(fields)
                };
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while retrieving edit project data for project with Uid: {projectUid}");
                return null;
            }
        }

        public void Add(ProjectDTO projectDTO)
        {
            ValidateProjectDTO(projectDTO);

            Project? project = null;
            try
            {
                project = _mapper.Map<Project>(projectDTO);
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while mapping from ProjectDTO to Project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}");
            }

            if (_bLContext.DALContext.ProjectsDAL.GetByNameShallow(project.Name) != null)
            {
                LogAndThrowValidationException($"There was an error while adding the project, a project with the same name already exists.");
            }

            Stage? firstStage = _bLContext.DALContext.StagesDAL.GetFirstStage();
            if (firstStage == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving the first stage.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}, there are currently no project stages.");
            }

            User? owner = _bLContext.DALContext.UsersDAL.GetById(projectDTO.Owner.UserUid);
            if (owner == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving the owner of the project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}, the owner is not an existing user.");
            }

            List<User> existingMembers = _bLContext.DALContext.UsersDAL.GetTrackedUsers(project.Members);
            if (existingMembers.Count != project.Members.Count)
            {
                LogAndThrowValidationException($"There was an error while retrieving the members of the project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}, not all members are existing users.");
            }

            project.ProjectGUID = Guid.NewGuid();
            project.CurrentStage = firstStage;
            project.CurrentStageGUID = firstStage.StageGUID;
            project.Members = existingMembers;

            try
            {
                _bLContext.DALContext.ProjectsDAL.Add(project);
            }
            catch (Exception e)
            {
                LogAndThrowError(e, e.Message, $"There was an error while adding the project with uid {projectDTO.ProjectUid}");
            }
        }

        public void Update(ProjectDTO projectDTO)
        {
            ValidateProjectDTO(projectDTO);

            Project? projectToUpdate = null;
            try
            {
                projectToUpdate = _mapper.Map<Project>(projectDTO);
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while mapping from ProjectDTO to Project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}");
            }

            User? currentOwner = _bLContext.DALContext.ProjectsDAL.GetProjectOwner(projectDTO.ProjectUid);
            User? loggedUser = _bLContext.UsersBL.GetLoggedUser();
            if (currentOwner == null)
            {
                LogAndThrowValidationException($"There was an error while updating the project, Owner is null");
            }

            if(currentOwner.UserGUID != projectDTO.Owner.UserUid && loggedUser.Role != Role.Administrator)
            {
                LogAndThrowValidationException($"There was an error while updating the project, Owner can only be modified by someone with Administrator role.");
            }

            Project? existingProjectWithSameName = _bLContext.DALContext.ProjectsDAL.GetByNameShallow(projectDTO.Name);
            if (existingProjectWithSameName != null && existingProjectWithSameName.ProjectGUID != projectDTO.ProjectUid)
            {
                LogAndThrowValidationException($"There was an error while updating the project, a project with the same name already exists.");
            }

            Stage? stage = _bLContext.DALContext.StagesDAL.GetById(projectToUpdate.CurrentStageGUID);
            if (stage == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving stage for project with uid: {projectToUpdate.ProjectGUID}");
            }

            User? owner = _bLContext.DALContext.UsersDAL.GetById(projectDTO.Owner.UserUid);
            if (owner == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving the owner of the project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}, the owner is not an existing user.");
            }

            List<User> existingMembers = _bLContext.DALContext.UsersDAL.GetTrackedUsers(projectToUpdate.Members);
            if (existingMembers.Count != projectToUpdate.Members.Count)
            {
                LogAndThrowValidationException($"There was an error while retrieving the members of the project.",
                    $"There was an error while adding the project with uid {projectDTO.ProjectUid}, not all members are existing users.");
            }

            projectToUpdate.CurrentStage = stage;
            projectToUpdate.Members = existingMembers;

            try
            {
                _bLContext.DALContext.ProjectsDAL.Update(projectToUpdate);
            }
            catch (Exception e)
            {
                LogAndThrowError(e, $"There was an error while updating project with uid: {projectDTO.ProjectUid}");
            }
        }

        public string UpdateProjectStatus(ProjectStatusShallowDTO projectStatusShallow)
        {
            Project? project = _bLContext.DALContext.ProjectsDAL.GetProjectByUid(projectStatusShallow.ProjectUid);
            if (project == null)
            {
                LogAndThrowValidationException($"There was an error while changing project status with ProjectGUID {projectStatusShallow.ProjectUid}, project is null",
                    $"There was an error while changing project status with uid: {projectStatusShallow.ProjectUid}");
            }

            if ((project.Status == Status.Draft || project.Status == Status.Rejected) && projectStatusShallow.Status == Status.Submitted)
            {
                UpdateProjectStatus(project, Status.Submitted);
                return "Project status was successfully changed to: submitted";
            }

            if (project.Status == Status.Submitted && projectStatusShallow.Status == Status.Rejected)
            {
                project.Comments = projectStatusShallow.Comments;
                UpdateProjectStatus(project, Status.Rejected);
                return "Project status was successfully changed to: rejected";
            }

            if (project.Status == Status.Submitted && projectStatusShallow.Status == Status.Approved)
            {
                project.Comments = projectStatusShallow.Comments;
                SubmitToNextStage(project);
                return "Project has been successfully submitted to the next stage.";
            }

            LogAndThrowValidationException($"Invalid project status change from ${project.Status} to ${projectStatusShallow.Status}",
                $"There was an error while changing project status with uid: {projectStatusShallow.ProjectUid}");
            return null;
        }

        public void UpdateProjectAndFieldValues(ProjectAndFieldValuesDTO projectAndFieldValues)
        {
            if (projectAndFieldValues.Project != null)
            {
                Update(projectAndFieldValues.Project);
            }

            if (projectAndFieldValues.FieldValues != null)
            {
                _bLContext.StageFieldValuesBL.BulkUpdate(projectAndFieldValues.FieldValues);
            }
        }

        public void Delete(Guid projectUid)
        {
            Project? project = _bLContext.DALContext.ProjectsDAL.GetProjectByUid(projectUid);
            if (project == null)
            {
                LogAndThrowValidationException($"There was an error while deleting project with ProjectGUID {projectUid}, project is null",
                    $"There was an error while deleting project with uid: {projectUid}");
            }

            try
            {
                _bLContext.DALContext.ProjectsDAL.Delete(project);
            }
            catch (Exception e)
            {
                LogAndThrowError(e, e.Message, $"There was an error while deleting project with ProjectGUID {projectUid}");
            }
        }

        public void DeleteBulkProjects(List<Guid> projectIds)
        {
            try
            {
                _bLContext.DALContext.ProjectsDAL.DeleteBulkProjects(projectIds);
            }
            catch (Exception e)
            {
                string uidsString = string.Join(", ", projectIds.Select(uid => uid.ToString()));
                LogAndThrowError(e, e.Message, $"There was an error while deleting projects with uids: {uidsString}.");
            }
        }

        protected override void ConfigureMapper()
        {
            MapperConfiguration mapperConfig = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<UserMapperProfile>();
                cfg.AddProfile<FieldMapperProfile>();
                cfg.AddProfile<StageMapperProfile>();
                cfg.AddProfile<ProjectMapperProfile>();
                cfg.AddProfile<UserMapperProfile>();
                cfg.AddProfile<StageMapperProfile>();
                cfg.AddProfile<StageFieldValuesMapperProfile>();
            });

            _mapper = mapperConfig.CreateMapper();
        }

        private void ValidateProjectDTO(ProjectDTO projectDTO)
        {
            if (projectDTO.ProjectUid == Guid.Empty)
            {
                LogAndThrowValidationException($"There was an error while validating the project with Uid {projectDTO.ProjectUid}, Uid is null");
            }

            if (string.IsNullOrEmpty(projectDTO.Name))
            {
                LogAndThrowValidationException($"There was an error while validating the project with Uid {projectDTO.ProjectUid}, Name is null");
            }

            if (projectDTO.CurrentStage == null)
            {
                LogAndThrowValidationException($"There was an error while validating the project with Uid {projectDTO.ProjectUid}, CurrentStage is null");
            }

            if (projectDTO.Name.Length > 255)
            {
                LogAndThrowValidationException($"Project's name should not exceed 255 characters.");
            }
        }

        private void SubmitToNextStage(Project project)
        {
            Stage? nextStage = _bLContext.DALContext.StagesDAL.GetByOrder(project.CurrentStage.Order + 1);
            if (nextStage == null)
            {
                UpdateProjectStatus(project, Status.Approved);
                return;
            }

            project.CurrentStage = nextStage;
            UpdateProjectStatus(project, Status.Draft);
        }

        private void UpdateProjectStatus(Project project, Status status)
        {
            project.Status = status;
            try
            {
                _bLContext.DALContext.ProjectsDAL.Update(project);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while changing project status with uid: {project.ProjectGUID}");
            }
        }

        public Dictionary<string, int> GetProjectCountByStage()
        {
            Dictionary<string, int> allStagesWithCount = _bLContext.DALContext.StagesDAL.GetAll()
                .ToDictionary(stage => stage.Name, stage => 0);

            Dictionary<string, int> projectCounts = _bLContext.DALContext.ProjectsDAL.GetAll()
                .GroupBy(p => p.CurrentStage.Name)
                .Select(group => new
                {
                    StageName = group.Key,
                    ProjectCount = group.Count()
                })
                .ToDictionary(x => x.StageName, x => x.ProjectCount);

            foreach (var project in projectCounts)
            {
                allStagesWithCount[project.Key] = project.Value;
            }

            return allStagesWithCount;
        }
        #endregion Methods
    }
}