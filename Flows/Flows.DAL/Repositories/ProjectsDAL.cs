using Flows.DAL.Context;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Utils;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class ProjectsDAL : DALObject
    {
        #region Constructor
        public ProjectsDAL(DatabaseContext dbContext) : base(dbContext) { }
        #endregion Constructor

        #region Methods
        public List<Project> GetAll()
        {
            return DatabaseContext.Projects
                 .Include(project => project.Members)
                 .Include(project => project.CurrentStage)
                 .OrderBy(project => project.Name)
                 .ToList();
        }

        public Project? GetById(Guid projectUid)
        {
            return DatabaseContext.Projects
                .Include(project => project.Members)
                .Include(project => project.CurrentStage)
                .FirstOrDefault(p => p.ProjectGUID == projectUid);
        }

        public List<Project> GetProjectsByUserUid(Guid userUid)
        {
            List<Project> userProjects = DatabaseContext.ProjectMembers
                .Where(pm => pm.UserGUID == userUid)
                .Select(pm => pm.Project)
                .ToList();

            return userProjects
                .Select(userProject =>
                    DatabaseContext.Projects
                        .Include(project => project.Members)
                        .Include(project => project.CurrentStage)
                        .FirstOrDefault(project => project.ProjectGUID == userProject.ProjectGUID)
                        )
                .ToList();
        }

        public Project? GetProjectByUid(Guid projectUid)
        {
            return DatabaseContext.Projects
                .Include(project => project.Members)
                .Include(project => project.CurrentStage)
                .FirstOrDefault(project => project.ProjectGUID.Equals(projectUid));
        }

        public void Add(Project project)
        {
            DatabaseContext.Projects.Add(project);
            DatabaseContext.SaveChanges();
        }

        public void Update(Project project)
        {
            Project? projectToUpdate = GetProjectByUid(project.ProjectGUID);
            if (projectToUpdate == null)
            {
                throw new Exception($"The project with uid: {project.ProjectGUID} was not found.");
            }

            projectToUpdate.Name = project.Name;
            projectToUpdate.Description = project.Description;
            projectToUpdate.StartDate = project.StartDate;
            projectToUpdate.EndDate = project.EndDate;
            projectToUpdate.Members = project.Members;
            projectToUpdate.CurrentStageGUID = project.CurrentStageGUID;
            projectToUpdate.CurrentStage = project.CurrentStage;
            projectToUpdate.Comments = project.Comments;

            DatabaseContext.SaveChanges();
        }

        public void Delete(Project project)
        {
            DatabaseContext.Projects.Remove(project);
            DatabaseContext.SaveChanges();
        }

        public void DeleteBulkProjects(List<Guid> projectsUids)
        {
            string projectsUidsString = SqlHelper.ConcatenateSqlParameters(projectsUids, out List<SqlParameter> parametersForDelete);
            string deleteCommand = $"DELETE FROM Projects WHERE ProjectGUID IN ({projectsUidsString})";

            DatabaseContext.Database.ExecuteSqlRaw(deleteCommand, parametersForDelete);
        }

        public User? GetProjectOwner(Guid projectUid)
        {
            return DatabaseContext.ProjectMembers
                .Where(pm => pm.ProjectGUID == projectUid && pm.User.Role == Role.ProjectOwner)
                .Select(pm => pm.User)
                .FirstOrDefault();
        }

        public Project? GetByNameShallow(string projectName)
        {
            return DatabaseContext.Projects
                .FirstOrDefault(project => project.Name == projectName);
        }

        private List<User> GetMembersForProject(Project project)
        {
            List<User> membersForProject = new List<User>();
            foreach (User member in project.Members)
            {
                membersForProject.Add(DatabaseContext.Users.FirstOrDefault(user => user.UserGUID == member.UserGUID));
            }
            return membersForProject;
        }
        #endregion Methods
    }
}