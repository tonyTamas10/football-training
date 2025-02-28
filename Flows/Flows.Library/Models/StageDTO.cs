namespace Flows.Library.Models
{
    public class StageDTO
    {
        #region Properties
        public Guid StageUid { get; set; }

        public string Name { get; set; }

        public string? Description { get; set; }

        public int Order { get; set; }

        public List<FieldDTO> Fields { get; set; }
        #endregion Properties
    }
}