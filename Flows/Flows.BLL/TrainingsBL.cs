using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL
{
    public class TrainingsBL : BLObject
    {
        public TrainingsBL(BLContext bLContext) : base(bLContext) { }

        public List<TrainingDTO> GetAll()
        {
            try
            {
                return _mapper.Map<List<TrainingDTO>>(_bLContext.DALContext.TrainingsDAL.GetAll());
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while retrieving all trainings.");
                return null;
            }
        }

        public TrainingDTO GetById(Guid trainingUid)
        {
            Training training;
            try
            {
                training = _bLContext.DALContext.TrainingsDAL.GetById(trainingUid);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while retrieving training with GUID: {trainingUid}.");
                return null;
            }

            if (training == null)
            {
                LogAndThrowValidationException($"No training exists with the specified GUID: {trainingUid}.");
            }

            try
            {
                return _mapper.Map<TrainingDTO>(training);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    "There was an error while converting from Training to TrainingDTO.",
                    $"There was an error while retrieving training with GUID: {trainingUid}.");
                return null;
            }
        }

        public void Add(TrainingDTO trainingDTO)
        {
            ValidateTrainingDTOFields(trainingDTO);

            if (_bLContext.DALContext.TrainingsDAL.GetByName(trainingDTO.Name) != null)
            {
                LogAndThrowValidationException("A training with this name already exists.");
            }

            try
            {
                var training = _mapper.Map<Training>(trainingDTO);
                training.TrainingGUID = Guid.NewGuid();
                _bLContext.DALContext.TrainingsDAL.AddTraining(training);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while adding training \"{trainingDTO.Name}\".");
            }
        }

        public void Update(TrainingDTO trainingDTO)
        {
            ValidateTrainingDTOFields(trainingDTO);

            var existing = _bLContext.DALContext.TrainingsDAL.GetById(trainingDTO.TrainingUid);
            if (existing == null)
            {
                LogAndThrowValidationException($"Training with GUID {trainingDTO.TrainingUid} not found.");
            }

            if (trainingDTO.Name != existing.Name)
            {
                var clash = _bLContext.DALContext.TrainingsDAL.GetByName(trainingDTO.Name);
                if (clash != null)
                {
                    LogAndThrowValidationException("A training with this name already exists.");
                }
            }

            try
            {
                var training = _mapper.Map<Training>(trainingDTO);
                _bLContext.DALContext.TrainingsDAL.UpdateTraining(training);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while updating training with GUID: {trainingDTO.TrainingUid}.");
            }
        }

        public void Delete(Guid trainingGuid)
        {
            var training = _bLContext.DALContext.TrainingsDAL.GetById(trainingGuid);
            if (training == null)
            {
                LogAndThrowValidationException($"Training with GUID {trainingGuid} not found.");
            }

            try
            {
                _bLContext.DALContext.TrainingsDAL.DeleteTraining(training);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while deleting training with GUID: {trainingGuid}.");
            }
        }

        public void BulkDelete(List<Guid> trainingGuids)
        {
            try
            {
                _bLContext.DALContext.TrainingsDAL.DeleteBulkTrainings(trainingGuids);
            }
            catch (Exception ex)
            {
                var list = string.Join(", ", trainingGuids);
                LogAndThrowError(ex, $"There was an error while deleting trainings with GUIDs: {list}.");
            }
        }

        protected override void ConfigureMapper()
        {
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<TrainingMapperProfile>();
            });
            _mapper = config.CreateMapper();
        }

        private void ValidateTrainingDTOFields(TrainingDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
            {
                LogAndThrowValidationException("The Name of the training is required.");
            }
            if (dto.Name.Length > 255)
            {
                LogAndThrowValidationException("Training name must not exceed 255 characters.");
            }
        }

        private void ValidateTrainingOrder(List<TrainingDTO> dtos)
        {
            if (dtos == null || !dtos.Any())
            {
                LogAndThrowValidationException("At least one training must be provided for bulk update.");
            }
        }
    }
}
