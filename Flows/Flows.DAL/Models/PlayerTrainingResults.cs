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

        public double TotalDistance { get; set; }

        public double MaxSpeed { get; set; }

        public double AverageSpeed { get; set; }

        public int AverageHeartRate { get; set; }

        public int MaxHeartRate { get; set; }

        public double CaloriesBurned { get; set; }

        public double BodyTemperature { get; set; }

        public double Vo2Max { get; set; }

        public TimeSpan Duration { get; set; }
        #endregion Properties
    }
}