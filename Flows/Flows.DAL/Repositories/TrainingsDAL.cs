using Flows.DAL.Context;
using Flows.DAL.Models;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class TrainingsDAL : DALObject
    {
        #region Constructor
        public TrainingsDAL(DatabaseContext databaseContext) : base(databaseContext) { }
        #endregion Constructor

        #region Methods
        public List<Training> GetAll()
        {
            return DatabaseContext.Trainings.OrderBy(t => t.Name).ToList();
        }

        public Training? GetById(Guid trainingGUID)
        {
            return DatabaseContext.Trainings
                .FirstOrDefault(t => t.TrainingGUID == trainingGUID);
        }

        public Training? GetByName(string name)
        {
            return DatabaseContext.Trainings
                .FirstOrDefault(t => t.Name == name);
        }

        public List<Training> GetTrackedTrainings(List<Training> untrackedTrainings)
        {
            var tracked = new List<Training>();
            foreach (var training in untrackedTrainings)
            {
                var trackedTraining = DatabaseContext.Trainings
                    .FirstOrDefault(t => t.TrainingGUID == training.TrainingGUID);
                if (trackedTraining != null)
                    tracked.Add(trackedTraining);
            }
            return tracked;
        }

        public void AddTraining(Training training)
        {
            DatabaseContext.Trainings.Add(training);
            DatabaseContext.SaveChanges();
        }

        public void UpdateTraining(Training training)
        {
            var existing = DatabaseContext.Trainings
                .FirstOrDefault(t => t.TrainingGUID == training.TrainingGUID);
            if (existing == null)
                throw new Exception($"Training with GUID {training.TrainingGUID} not found.");

            existing.Name = training.Name;
            existing.Description = training.Description;
            existing.Duration = training.Duration;
            existing.TrainingType = training.TrainingType;
            existing.Position = training.Position;
            DatabaseContext.SaveChanges();
        }

        public void DeleteTraining(Training training)
        {
            DatabaseContext.Trainings.Remove(training);
            DatabaseContext.SaveChanges();
        }

        public void DeleteBulkTrainings(List<Guid> trainingGuids)
        {
            var guidsString = string.Join(",", trainingGuids.Select(g => $"'{g}'"));
            var sql = $"DELETE FROM Trainings WHERE TrainingGUID IN ({guidsString})";
            DatabaseContext.Database.ExecuteSqlRaw(sql);
        }
        #endregion Methods
    }
}
