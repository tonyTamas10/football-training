using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;
using Flows.Library.Utils;
using Microsoft.IdentityModel.Tokens;

namespace Flows.BLL
{
    public class UsersBL : BLObject
    {
        #region Constructor
        public UsersBL(BLContext bLContext) : base(bLContext) { }
        #endregion Constructor

        #region Methods
        public List<UserDTO> GetAll()
        {
            try
            {
                return _mapper.Map<List<UserDTO>>(_bLContext.DALContext.UsersDAL.GetAll());
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while retrieving all users.");
                return null;
            }
        }

        public UserDTO GetById(Guid userUid)
        {
            User? user = null;
            try
            {
                user = _bLContext.DALContext.UsersDAL.GetById(userUid);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while retrieving user with uid: {userUid}.");
            }

            if (user == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving user with uid: {userUid}.");
            }

            try
            {
                return _mapper.Map<UserDTO>(user);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while converting from user to userDTO.",
                    $"There was an error while retrieving user with uid: {userUid}.");
                return null;
            }
        }

        public UserDTO GetCurrentUser()
        {
            User user = GetLoggedUser();

            try
            {
                return _mapper.Map<UserDTO>(user);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while converting from user to userDTO.",
                    $"There was an error while retrieving user with username: {user.Username}.");
                return null;
            }
        }

        public Dictionary<Role, int> GetUsersPerRole()
        {
            List<User> users = _bLContext.DALContext.UsersDAL.GetAll();
            return new Dictionary<Role, int>
            {
                { Role.Administrator, users.Count(user => user.Role == Role.Administrator) },
                { Role.Coach, users.Count(user => user.Role == Role.Coach) },
                { Role.StaffMember, users.Count(user => user.Role == Role.StaffMember) }
            };
        }

        public void Add(UserDTO userDTO)
        {
            ValidateUserDTOFields(userDTO);

            if (_bLContext.DALContext.UsersDAL.GetByUsername(userDTO.Username) != null)
            {
                LogAndThrowValidationException($"There was an error while adding the user, username is already in use.");
            }

            try
            {
                User user = _mapper.Map<User>(userDTO);
                user.UserGUID = new Guid();
                _bLContext.DALContext.UsersDAL.AddUser(user);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while adding user with uid: {userDTO.UserUid}");
            }
        }

        public void Update(UserDTO userDTO)
        {
            ValidateUserDTOFields(userDTO);
            ValidateUserUpdate(userDTO);

            User? userToUpdate = _bLContext.DALContext.UsersDAL.GetById(userDTO.UserUid);
            if (userToUpdate == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving user with uid: {userDTO.UserUid}.");
            }

            if (userDTO.Username != userToUpdate.Username)
            {
                User? existingUserSameUsername = _bLContext.DALContext.UsersDAL.GetByUsername(userDTO.Username);
                if (existingUserSameUsername != null)
                {
                    LogAndThrowValidationException($"There was an error while updating the user, username is already in use.");
                }
            }

            if (userDTO.Role != userToUpdate.Role)
            {
                LogAndThrowValidationException($"There was an error while updating the user, the user role cannot be changed.");
            }

            try
            {
                User user = _mapper.Map<User>(userDTO);
                _bLContext.DALContext.UsersDAL.UpdateUser(user);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while updating user with uid: {userDTO.UserUid}.");
            }
        }

        public void Delete(Guid userUid)
        {
            User? user = _bLContext.DALContext.UsersDAL.GetById(userUid);
            if (user == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving user with uid: {userUid}.");
            }

            ValidateUserDeletion(new List<Guid> { userUid });

            try
            {
                _bLContext.DALContext.UsersDAL.DeleteUser(user);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while deleting user with uid: {userUid}.");
            }
        }

        public void BulkDelete(List<Guid> userUids)
        {
            ValidateUserDeletion(userUids);

            try
            {
                _bLContext.DALContext.UsersDAL.DeleteBulkUsers(userUids);
            }
            catch (Exception ex)
            {
                string uidsString = string.Join(", ", userUids.Select(uid => uid.ToString()));
                LogAndThrowError(ex, $"There was an error while deleting users with uids: {uidsString}.");
            }
        }

        public UserDTO? GetByUsername(string username)
        {
            UserDTO? user = null;
            try
            {
                user = _mapper.Map<UserDTO>(_bLContext.DALContext.UsersDAL.GetByUsername(username));
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while retrieving user with username: {username}.");
            }

            if (user == null)
            {
                LogAndThrowValidationException($"No user exists with the specified username: {username}.");
            }

            return user;
        }
        public User GetLoggedUser()
        {
            User currentUser = null;
            string username = _bLContext.HttpContextAccessor.HttpContext.User.Identity.Name ?? "tonyt";

            try
            {
                currentUser = _bLContext.DALContext.UsersDAL.GetByUsername(username);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while retrieving user with username: {username}.");
            }

            if (currentUser == null)
            {
                LogAndThrowValidationException($"No user exists with the specified username: {username}.");
            }

            return currentUser;
        }

        protected override void ConfigureMapper()
        {
            MapperConfiguration mapperConfig = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<UserMapperProfile>();
            });

            _mapper = mapperConfig.CreateMapper();
        }

        private void ValidateUserDTOFields(UserDTO userDTO)
        {
            if (userDTO.Name.IsNullOrEmpty())
            {
                LogAndThrowValidationException($"The Name of the user is required.");
            }

            if (userDTO.Username.IsNullOrEmpty())
            {
                LogAndThrowValidationException($"The Username of the user is required.");
            }

            if (userDTO.Role == null)
            {
                LogAndThrowValidationException($"The Role of the user is required.");
            }

            if (userDTO.Username.Length > 255)
            {
                LogAndThrowValidationException($"User's username should not exceed 255 characters.");
            }

            if (userDTO.Name.Length > 255)
            {
                LogAndThrowValidationException($"User's name should not exceed 255 characters.");
            }
        }

        private void ValidateUserUpdate(UserDTO updatedUser)
        {
            User currentUser = GetLoggedUser();
            if (updatedUser.UserUid != currentUser.UserGUID)
            {
                return;
            }

            if (currentUser.Role != updatedUser.Role)
            {
                LogAndThrowValidationException($"You cannot change your own Role.");
            }

            if (currentUser.Username != updatedUser.Username)
            {
                LogAndThrowValidationException($"You cannot change your own Username.");
            }
        }

        private void ValidateUserDeletion(List<Guid> userUids)
        {
            User currentUser = GetLoggedUser();

            if (userUids.Contains(currentUser.UserGUID))
            {
                LogAndThrowValidationException($"You cannot delete yourself.");
            }
        }
        #endregion Methods
    }
}