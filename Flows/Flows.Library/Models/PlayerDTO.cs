using Flows.Library.Enums;

namespace Flows.Library.Models
{
    public class PlayerDTO
    {
        #region Properties

        public Guid PlayerUid { get; set; }

        public string Name { get; set; }

        public int Age { get; set; }

        public string Nationality { get; set; }

        public Position Position { get; set; }

        public BaseFoot BaseFoot { get; set; }

        public int Height { get; set; }

        public int Weight { get; set; }

        #endregion
    }
}
