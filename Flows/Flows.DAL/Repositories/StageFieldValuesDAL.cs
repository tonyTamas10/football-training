using Flows.DAL.Context;
using Flows.DAL.Models;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class StageFieldValuesDAL : DALObject
    {
        #region Constructor
        public StageFieldValuesDAL(DatabaseContext dbContext) : base(dbContext)
        {
        }
        #endregion Constructor

        #region Methods
        public StageFieldValue Add(StageFieldValue stageFieldValue)
        {
            StageFieldValue stageFieldValueReturned = DatabaseContext.StageFieldValues
                .Add(stageFieldValue).Entity;
            DatabaseContext.SaveChanges();
            return stageFieldValueReturned;
        }

        public void BulkAdd(List<StageFieldValue> stageFieldValues)
        {
            foreach (StageFieldValue stageFieldValue in stageFieldValues)
            {
                DatabaseContext.StageFieldValues.Add(stageFieldValue);
            }

            DatabaseContext.SaveChanges();
        }

        public StageFieldValue FindById(Guid projectUid, Guid fieldUid)
        {
            return DatabaseContext.StageFieldValues.FirstOrDefault(stageFieldValue => stageFieldValue.FieldGUID == fieldUid && stageFieldValue.ProjectGUID == projectUid);
        }

        public List<StageFieldValue> GetAllFieldValuesByProject(Project project)
        {
            return DatabaseContext.StageFieldValues
                .Include(sfv => sfv.Field)
                .Where(sfv => sfv.ProjectGUID == project.ProjectGUID)
                .ToList();
        }

        public void Delete(Guid projectUid, Guid fieldUid)
        {
            StageFieldValue? stageFieldValue = DatabaseContext.StageFieldValues
                            .Where(sf => sf.ProjectGUID == projectUid && sf.FieldGUID == fieldUid)
                            .FirstOrDefault();

            if (stageFieldValue == null)
            {
                return;
            }

            DatabaseContext.StageFieldValues
                .Remove(stageFieldValue);
            DatabaseContext.SaveChanges();
        }

        public void Update(StageFieldValue stageFieldValue)
        {
            DatabaseContext.StageFieldValues
                .Update(stageFieldValue);
            DatabaseContext.SaveChanges();
        }

        public List<StageFieldValue> GetCurrentStageFieldValuesByProjectUid(Guid projectUid)
        {
            Project currentProject = DatabaseContext.Projects.Where(p => p.ProjectGUID == projectUid).FirstOrDefault();

            List<StageField> stageFieldsForStage = DatabaseContext.StageFields.Where(stage => stage.StageGUID == currentProject.CurrentStageGUID).ToList();

            List<StageFieldValue> stageFieldValues = new List<StageFieldValue>();
            foreach (StageField stageField in stageFieldsForStage)
            {
                StageFieldValue currentStageFieldValue = FindById(projectUid, stageField.FieldGUID);
                if (currentStageFieldValue == null)
                {
                    stageFieldValues.Add(new StageFieldValue()
                    {
                        Project = currentProject,
                        Field = stageField.Field,
                        FieldGUID = stageField.FieldGUID,
                        ProjectGUID = currentProject.ProjectGUID,
                        Value = null
                    });
                }
                else
                {
                    stageFieldValues.Add(currentStageFieldValue);
                }

            }
            return stageFieldValues;
        }

        public void BulkUpdate(List<StageFieldValue> stageFieldValues)
        {
            foreach (StageFieldValue stageFieldValue in stageFieldValues)
            {
                DatabaseContext.StageFieldValues.Update(stageFieldValue);
            }

            DatabaseContext.SaveChanges();
        }
        #endregion Methods
    }
}