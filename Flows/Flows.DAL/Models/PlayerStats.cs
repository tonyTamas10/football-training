using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;

namespace Flows.DAL.Models
{
    [PrimaryKey(nameof(PlayerStatsGUID), nameof(PlayerGUID))]
    public class PlayerStats
    {
        #region Properties
        public Guid PlayerStatsGUID { get; set; }

        [ForeignKey(nameof(Player))]
        public Guid PlayerGUID { get; set; }

        public Player Player { get; set; }

        public int GamesPlayed { get; set; }

        public int Goals { get; set; }

        public int Assists { get; set; }

        public int YellowCards { get; set; }

        public int RedCards { get; set; }

        public int MinutesPlayed { get; set; }

        public int MissedTrainings { get; set; }

        public double AverageRating { get; set; }

        #endregion Properties
    }
}