using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Flows.DAL.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Field
    {
        #region Properties
        [Key]
        public Guid FieldGUID { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public string? Description { get; set; }

        public FieldType Type { get; set; }

        public List<Stage> Stages { get; set; }
        #endregion Properties
    }
}