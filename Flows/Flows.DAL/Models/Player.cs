using Flows.Library.Enums;
using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;

namespace Flows.DAL.Models
{
    [Index(nameof(Name), IsUnique = true)]
    public class Player
    {
        #region Properties
        [Key]
        public Guid PlayerGUID { get; set; }

        [MaxLength(255)]
        public string Name { get; set; }

        public int Age { get; set; }

        [MaxLength(255)]
        public string Nationality { get; set; }

        public Position Position { get; set; }

        public int Height { get; set; }

        public int Weight { get; set; }

        public BaseFoot BaseFoot { get; set; }
        
        public PlayerStats PlayerStats { get; set; }
        #endregion Properties
    }
}