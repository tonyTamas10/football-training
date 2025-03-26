using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Models
{
    [PrimaryKey(nameof(PlayerGUID), nameof(TrainingGUID))]
    public class PlayerTrainingResult
    {
        #region Properties
        public Guid PlayerGUID { get; set; }

        public Player Player { get; set; }

        public Guid TrainingGUID { get; set; }

        public Training Training { get; set; }

        public TimeSpan Duration { get; set; }
        #endregion Properties
    }
}