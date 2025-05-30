namespace Flows.Library.Models
{
    public class PlayerTrainingResultsDTO
    {
        #region Properties
        public Guid PlayerUid { get; set; }
        public Guid TrainingUid { get; set; }
        public decimal TotalDistance { get; set; }
        public decimal MaxSpeed { get; set; }
        public decimal AverageSpeed { get; set; }
        public int AverageHeartRate { get; set; }
        public int MaxHeartRate { get; set; }
        public decimal CaloriesBurned { get; set; }
        public decimal BodyTemperature { get; set; }
        public decimal Vo2Max { get; set; }
        public TimeSpan Duration { get; set; }
        public DateTime StartTime { get; set; }
        #endregion Properties
    }
}