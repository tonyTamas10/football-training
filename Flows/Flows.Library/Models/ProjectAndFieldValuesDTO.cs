namespace Flows.Library.Models
{
    public class ProjectAndFieldValuesDTO
    {
        #region Properties
        public ProjectDTO? Project { get; set; }

        public List<StageFieldValueDTO>? FieldValues { get; set; }
        #endregion Properties
    }
}
