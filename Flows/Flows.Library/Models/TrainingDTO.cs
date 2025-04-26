using Flows.Library.Enums;

namespace Flows.Library.Models
{
    public class TrainingDTO
    {
        #region Properties

        public Guid TrainingUid { get; set; }

        public string Name { get; set; }

        public string Description { get; set; }

        public int Duration { get; set; }

        public TrainingType TrainingType { get; set; }

        public Position Position { get; set; }

        #endregion
    }
}
