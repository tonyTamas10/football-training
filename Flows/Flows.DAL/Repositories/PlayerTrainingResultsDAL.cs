using Flows.DAL.Context;
using Flows.DAL.Models;

namespace Flows.DAL.Repositories
{
    public class PlayerTrainingResultsDAL : DALObject
    {
        public PlayerTrainingResultsDAL(DatabaseContext databaseContext)
            : base(databaseContext)
        { }

        public void AddTrainingResult(List<PlayerTrainingResults> trainingResult)
        {
            DatabaseContext.TrainingResults.AddRange(trainingResult);
            DatabaseContext.SaveChanges();
        }

        public List<PlayerTrainingResults> GetAll()
        {
            return DatabaseContext.TrainingResults.ToList();
        }
    }
}