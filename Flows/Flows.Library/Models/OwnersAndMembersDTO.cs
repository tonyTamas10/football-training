namespace Flows.Library.Models
{
    public class OwnersAndMembersDTO
    {
        #region Properties
        public List<UserDTO> Owners { get; set; }

        public List<UserDTO> Members { get; set; }
        #endregion Properties
    }
}
