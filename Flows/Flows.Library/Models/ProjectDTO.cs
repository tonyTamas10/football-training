using Flows.Library.Enums;

namespace Flows.Library.Models
{
    public class ProjectDTO
    {
        #region Properties
        public Guid ProjectUid { get; set; }

        public string Name { get; set; }

        public string? Description { get; set; }

        public DateTime StartDate { get; set; }

        public DateTime EndDate { get; set; }

        public List<UserDTO>? Members { get; set; }

        public StageDTO CurrentStage { get; set; }

        public UserDTO Owner { get; set; }

        public Status Status { get; set; }

        public string? Comments { get; set; }
        #endregion Properties
    }
}