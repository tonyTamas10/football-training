namespace Flows.Library.Models
{
    public class PlayersTrainingDTO
    {
        #region Properties
        public List<Guid> PlayerUids { get; set; }
        public Guid TrainingUid { get; set; }
        public DateTime StartTime { get; set; }
        #endregion Properties
    }
}
