namespace Flows.Library.Models
{
    public class StageFieldValueDTO : FieldDTO
    {
        #region Properties
        public Guid ProjectUid { get; set; }

        public Object? Value { get; set; }
        #endregion Properties
    }
}