using Flows.Library.Enums;

namespace Flows.Library.Models
{
    public class UserDTO
    {
        #region Properties
        public Guid UserUid { get; set; }

        public string Username { get; set; }

        public string Name { get; set; }

        public Role? Role { get; set; }
        #endregion Properties
    }
}