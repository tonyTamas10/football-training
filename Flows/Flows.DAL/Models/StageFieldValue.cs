using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations.Schema;

namespace Flows.DAL.Models
{
    [PrimaryKey(nameof(ProjectGUID), nameof(FieldGUID))]
    public class StageFieldValue
    {
        #region Properties
        [ForeignKey(nameof(ProjectGUID))]
        public Guid ProjectGUID { get; set; }

        public Project? Project { get; set; }

        [ForeignKey(nameof(FieldGUID))]
        public Guid FieldGUID { get; set; }

        public Field? Field { get; set; }

        [Column(TypeName = "sql_variant")]
        public Object? Value { get; set; }
        #endregion Properties
    }
}