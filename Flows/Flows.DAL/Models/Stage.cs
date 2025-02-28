using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Flows.DAL.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Stage
    {
        #region Properties
        [Key]
        public Guid StageGUID { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public string? Description { get; set; }

        public int Order { get; set; }

        public List<Field> Fields { get; set; }
        #endregion Properties
    }
}