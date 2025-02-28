namespace Flows.Library.Models
{
    public class FieldDTO
    {
        #region Properties
        public Guid FieldUid { get; set; }

        public string Name { get; set; }

        public string? Description { get; set; }

        public string Type { get; set; }
        #endregion Properties
    }
}