using Flows.DAL.Context;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class UsersDAL : DALObject
    {
        #region Constructor
        public UsersDAL(DatabaseContext databaseContext) : base(databaseContext) { }
        #endregion Constructor

        #region Methods
        public List<User> GetAll()
        {
            return DatabaseContext.Users.OrderBy(u => u.Name).ToList();
        }

        public List<User> GetUsersByRole(Role role)
        {
            return DatabaseContext.Users.Where(user => user.Role == role).ToList();
        }

        public User? GetById(Guid userGUID)
        {
            return DatabaseContext.Users.FirstOrDefault(u => u.UserGUID == userGUID);
        }

        public User? GetByUsername(string username)
        {
            return DatabaseContext.Users.FirstOrDefault(u => u.Username == username);
        }

        public List<User> GetAssignedProjectOwners()
        {
            return DatabaseContext.ProjectMembers
                .Select(pm => pm.User)
                .Where(user => user.Role == Role.ProjectOwner)
                .ToList();
        }

        public List<User> GetTrackedUsers(List<User> untrackedUsers)
        {
            List<User> trackedUsers = new List<User>();

            foreach (User user in untrackedUsers)
            {
                User? trackedUser = DatabaseContext.Users.FirstOrDefault(u => u.UserGUID == user.UserGUID);
                if (trackedUser == null)
                    continue;

                trackedUsers.Add(trackedUser);
            }

            return trackedUsers;
        }

        public void AddUser(User user)
        {
            DatabaseContext.Users.Add(user);
            DatabaseContext.SaveChanges();
        }

        public void UpdateUser(User user)
        {
            User? existingUser = DatabaseContext.Users.FirstOrDefault(u => u.UserGUID == user.UserGUID);
            if (existingUser == null)
            {
                throw new Exception($"The user with uid: {user.UserGUID} was not found.");
            }

            existingUser.Name = user.Name;
            existingUser.Username = user.Username;
            existingUser.Role = user.Role;
            DatabaseContext.SaveChanges();
        }

        public void DeleteUser(User user)
        {
            DatabaseContext.Users.Remove(user);
            DatabaseContext.SaveChanges();
        }

        public void DeleteBulkUsers(List<Guid> userGuids)
        {
            string userGuidsString = string.Join(",", userGuids.Select(guid => $"'{guid}'"));
            string deleteCommand = $"DELETE FROM Users WHERE UserGUID IN ({userGuidsString})";

            DatabaseContext.Database.ExecuteSqlRaw(deleteCommand);
        }
        #endregion Methods
    }
}