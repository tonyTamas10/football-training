using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Flows.DAL.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Training
    {
        [Key]
        public Guid TrainingGUID { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public string Description { get; set; }

        public int Duration { get; set; }

        public TrainingType TrainingType { get; set; }

        public Position Position { get; set; }
    }
}