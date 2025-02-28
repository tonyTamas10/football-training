using Flows.Library.Enums;

namespace Flows.Library.Models
{
    public class ProjectStatusShallowDTO
    {
        #region Properties
        public Guid ProjectUid { get; set; }

        public Status Status { get; set; }

        public string? Comments { get; set; }
        #endregion Properties
    }
}