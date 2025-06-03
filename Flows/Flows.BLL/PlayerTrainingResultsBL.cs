using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL
{
    public class PlayerTrainingResultsBL : BLObject
    {
        public PlayerTrainingResultsBL(BLContext blContext) : base(blContext) { }

        public List<PlayerTrainingResultsDTO> GetTodayTrainings()
        {
            try
            {
                var date = DateTime.Today;
                var nextDate = date.AddDays(1);

                var results = _bLContext.DALContext.PlayerTrainingResultsDAL
                    .GetAll()
                    .Where(r => r.StartTime.Date >= date && r.StartTime.Date < nextDate)
                    .ToList();

                return _mapper.Map<List<PlayerTrainingResultsDTO>>(results);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "Error while retrieving today's schedule.");
                return null;
            }
        }

        public List<PlayerTrainingResultsDTO> GetByTrainingUid(Guid trainingUid)
        {
            try
            {
                var results = _bLContext.DALContext.PlayerTrainingResultsDAL
                    .GetAll()
                    .Where(r => r.TrainingGUID == trainingUid)
                    .ToList();

                return _mapper.Map<List<PlayerTrainingResultsDTO>>(results);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"Error while retrieving results for training with GUID: {trainingUid}.");
                return null;
            }
        }

        public List<PlayerTrainingResultsDTO> GetByPlayerUid(Guid playerUid)
        {
            try
            {
                var results = _bLContext.DALContext.PlayerTrainingResultsDAL
                    .GetAll()
                    .Where(r => r.PlayerGUID == playerUid)
                    .ToList();
                return _mapper.Map<List<PlayerTrainingResultsDTO>>(results);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"Error while retrieving results for player with GUID: {playerUid}.");
                return null;
            }
        }

        //public void AddResults(PlayerTrainingResultsDTO playerTrainingResultsDTO)
        //{
        //    if (playerTrainingResultsDTO.PlayerUids == null || !playerTrainingResultsDTO.PlayerUids.Any() || playerTrainingResultsDTO.TrainingUid == Guid.Empty)
        //        LogAndThrowValidationException("Player UIDs and Training GUID must be specified.");

            //    try
            //    {
            //        var entities = playerTrainingResultsDTO.PlayerUids.Select(uid => new PlayerTrainingResults
            //        {
            //            PlayerGUID = uid,
            //            TrainingGUID = playerTrainingResultsDTO.TrainingUid,
            //            TotalDistance = playerTrainingResultsDTO.TotalDistance,
            //            MaxSpeed = playerTrainingResultsDTO.MaxSpeed,
            //            AverageSpeed = playerTrainingResultsDTO.AverageSpeed,
            //            AverageHeartRate = playerTrainingResultsDTO.AverageHeartRate,
            //            MaxHeartRate = playerTrainingResultsDTO.MaxHeartRate,
            //            CaloriesBurned = playerTrainingResultsDTO.CaloriesBurned,
            //            BodyTemperature = playerTrainingResultsDTO.BodyTemperature,
            //            Vo2Max = playerTrainingResultsDTO.Vo2Max,
            //            Duration = playerTrainingResultsDTO.Duration,
            //            StartTime = playerTrainingResultsDTO.StartTime.ToLocalTime()
            //        }).ToList();

            //        _bLContext.DALContext.PlayerTrainingResultsDAL.AddTrainingResult(entities);
            //    }
            //    catch (Exception ex)
            //    {
            //        LogAndThrowError(ex, "Error while adding player training results.");
            //    }
            //}

        protected override void ConfigureMapper()
        {
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<PlayerTrainingResultsMapperProfile>();
            });
            _mapper = config.CreateMapper();
        }
    }
}