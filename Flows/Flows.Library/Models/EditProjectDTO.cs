namespace Flows.Library.Models
{
    public class EditProjectDTO
    {
        #region Properties
        public ProjectDTO Project { get; set; }

        public List<StageDTO> Stages { get; set; }

        public List<UserDTO> Members { get; set; }

        public List<UserDTO> Owners { get; set; }

        public List<StageFieldValueDTO> StageFieldValues { get; set; }
        #endregion Properties
    }
}