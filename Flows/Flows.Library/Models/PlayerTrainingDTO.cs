namespace Flows.Library.Models
{
    public class PlayerTrainingDTO
    {
        #region Properties
        public List<Guid> PlayerUids { get; set; }
        public Guid TrainingUid { get; set; }
        public DateTime StartTime { get; set; }
        #endregion Properties
    }
}