using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;

namespace Flows.DAL.Models
{
    public class PlayerTrainingResults
    {
        #region Properties
        public Guid PlayerTrainingResultsGUID { get; set; }
        public Guid PlayerGUID { get; set; }

        public Player Player { get; set; }

        public Guid TrainingGUID { get; set; }

        public Training Training { get; set; }

        public DateTime StartTime { get; set; }

        [Column(TypeName = "decimal(9,2)")]
        public decimal TotalDistance { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal MaxSpeed { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal AverageSpeed { get; set; }

        public int AverageHeartRate { get; set; }

        public int MaxHeartRate { get; set; }

        [Column(TypeName = "decimal(7,2)")]
        public decimal CaloriesBurned { get; set; }

        [Column(TypeName = "decimal(4,2)")]
        public decimal BodyTemperature { get; set; }

        [Column(TypeName = "decimal(5,2)")]
        public decimal Vo2Max { get; set; }

        public TimeSpan Duration { get; set; }
        #endregion Properties
    }
}