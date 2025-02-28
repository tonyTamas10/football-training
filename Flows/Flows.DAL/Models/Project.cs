using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Flows.DAL.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Project
    {
        #region Properties
        [Key]
        public Guid ProjectGUID { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public string? Description { get; set; }

        [Required]
        public DateTime StartDate { get; set; }

        [Required]
        public DateTime EndDate { get; set; }

        [ForeignKey(nameof(CurrentStage))]
        public Guid CurrentStageGUID { get; set; }

        public Stage CurrentStage { get; set; }

        public List<User>? Members { get; set; }

        public Status Status { get; set; }

        public string? Comments { get; set; }
        #endregion Properties
    }
}