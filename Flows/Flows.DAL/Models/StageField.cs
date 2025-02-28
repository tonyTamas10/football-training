using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Models
{
    [PrimaryKey(nameof(StageGUID), nameof(FieldGUID))]
    public class StageField
    {
        #region Properties
        public Guid StageGUID { get; set; }

        public Stage? Stage { get; set; }

        public Guid FieldGUID { get; set; }

        public Field? Field { get; set; }
        #endregion Properties
    }
}