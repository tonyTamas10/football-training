using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Flows.DAL.Models
{
    [Index(nameof(Username), IsUnique = true)]
    public class User
    {
        #region Properties
        [Key]
        public Guid UserGUID { get; set; }

        [MaxLength(255)]
        public string Username { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public Role Role { get; set; }

        public List<Project> Projects { get; set; }
        #endregion Properties
    }
}