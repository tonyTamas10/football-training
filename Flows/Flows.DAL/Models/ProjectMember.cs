using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Models
{
    [PrimaryKey(nameof(UserGUID), nameof(ProjectGUID))]
    public class ProjectMember
    {
        #region Properties
        public Guid UserGUID { get; set; }

        public User User { get; set; }

        public Guid ProjectGUID { get; set; }

        public Project Project { get; set; }
        #endregion Properties
    }
}