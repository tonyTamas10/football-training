using Flows.DAL.Context;
using Flows.DAL.Models;
using Flows.Library.Utils;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Storage;
using System.Data;

namespace Flows.DAL.Repositories
{
    public class StagesDAL : DALObject
    {
        #region Constructor
        public StagesDAL(DatabaseContext dbContext) : base(dbContext) { }
        #endregion Constructor

        #region Methods
        public List<Stage> GetAll()
        {
            return DatabaseContext.Stages
                          .Include(s => s.Fields)
                          .OrderBy(s => s.Order)
                          .ToList();
        }

        public Stage? GetFirstStage()
        {
            return DatabaseContext.Stages
                .OrderBy(s => s.Order)
                .Include(s => s.Fields)
                .FirstOrDefault();
        }

        public Stage? GetByOrder(int stageOrder)
        {
            return DatabaseContext.Stages
                .Include(s => s.Fields)
                .FirstOrDefault(s => s.Order == stageOrder);
        }

        public Stage? GetByNameShallow(string name)
        {
            return DatabaseContext.Stages
               .FirstOrDefault(s => s.Name == name);
        }

        public List<Stage> GetStagesByNameShallow(List<string> stageNames)
        {
            return DatabaseContext.Stages
                          .Where(stage => stageNames.Contains(stage.Name))
                          .ToList();
        }

        public void Add(Stage stage)
        {
            stage.Fields = GetFieldsForStage(stage);
            DatabaseContext.Stages.Add(stage);
            DatabaseContext.SaveChanges();
        }

        public void Update(Stage stage)
        {
            Stage existingStage = DatabaseContext.Stages.FirstOrDefault(s => s.StageGUID == stage.StageGUID);
            List<StageField> stageFields = DatabaseContext.StageFields.Where(sf => sf.StageGUID == stage.StageGUID).ToList();
            UpdateStageFields(stage, stageFields);
            stage.Fields = GetFieldsForStage(stage);

            existingStage.Name = stage.Name;
            existingStage.Description = stage.Description;
            existingStage.Order = stage.Order;
            existingStage.Fields = stage.Fields;

            DatabaseContext.SaveChanges();
        }

        public void BulkDelete(List<Guid> stageUids)
        { 
            List<SqlParameter> parametersForBulkDelete = new List<SqlParameter>();
            string parameterNames = SqlHelper.ConcatenateSqlParameters(stageUids, out parametersForBulkDelete);
            string deleteCommand = $"DELETE FROM Stages WHERE StageGUID IN ({parameterNames})";

            DatabaseContext.Database.ExecuteSqlRaw(deleteCommand, parametersForBulkDelete);

            EnsureStagesOrder();
        }

        public void Delete(Stage stage)
        {
            DatabaseContext.Stages.Remove(stage);
            DatabaseContext.SaveChanges();
        }

        public Stage? GetById(Guid stageUid)
        {
            return DatabaseContext.Stages.FirstOrDefault(s => s.StageGUID == stageUid);
        }

        private void UpdateStageFields(Stage stage, List<StageField> stageFields)
        {
            foreach (StageField stageField in stageFields)
            {
                if (!stage.Fields.Any(f => f.FieldGUID == stageField.FieldGUID))
                {
                    DatabaseContext.StageFields.Remove(stageField);
                }
            }

            foreach (Field field in stage.Fields)
            {
                if (!stageFields.Any(f => f.FieldGUID == field.FieldGUID))
                    DatabaseContext.StageFields.Add(new StageField { FieldGUID = field.FieldGUID, StageGUID = stage.StageGUID });
            }
        }

        private void EnsureStagesOrder()
        {
            List<Stage> stages = DatabaseContext.Stages.ToList();
            stages.Sort((Stage firstStage, Stage secondStage) => firstStage.Order - secondStage.Order);
            for (int i = 0; i < stages.Count; i++)
            {
                stages[i].Order = i + 1;
            }
            DatabaseContext.SaveChanges();
        }

        public void BulkUpdate(List<Stage> stages)
        {
            using (IDbContextTransaction transaction = DatabaseContext.Database.BeginTransaction())
            {
                try
                {
                    foreach (var stage in stages)
                    {
                        string updateCommand =
                            $"UPDATE Stages SET Name = @Name, Description = @Description, [Order] = @Order WHERE StageGUID = @StageGUID";

                        DatabaseContext.Database.ExecuteSqlRaw(updateCommand,
                            new SqlParameter("@Name", stage.Name),
                            new SqlParameter("@Description", stage.Description),
                            new SqlParameter("@Order", stage.Order),
                            new SqlParameter("@StageGUID", stage.StageGUID));
                    }

                    transaction.Commit();
                }
                catch (Exception ex)
                {
                    transaction.Rollback();
                    throw new Exception("An error occurred while updating stages in bulk.", ex);
                }
            }
        }

        public List<Stage> GetStagesWithOrderGrater(int order)
        {
            return DatabaseContext.Stages.Where(s => s.Order > order).ToList();
        }

        private List<Field> GetFieldsForStage(Stage stage)
        {
            List<Field> fieldsForStage = new List<Field>();
            foreach (Field field in stage.Fields)
            {
                fieldsForStage.Add(DatabaseContext.Fields.FirstOrDefault(f => f.FieldGUID == field.FieldGUID));
            }
            return fieldsForStage;
        }
        #endregion Methods
    }
}