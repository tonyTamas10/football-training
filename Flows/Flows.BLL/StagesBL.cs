using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;
using static System.Runtime.InteropServices.JavaScript.JSType;

namespace Flows.BLL
{
    public class StagesBL : BLObject
    {
        #region Constructor
        public StagesBL(BLContext bLContext) : base(bLContext) { }
        #endregion Constructor

        #region Methods
        public IEnumerable<StageDTO> GetAll()
        {
            try
            {
                IEnumerable<Stage> stages = _bLContext.DALContext.StagesDAL.GetAll();
                return _mapper.Map<IEnumerable<StageDTO>>(stages);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, "There was an error while retrieving all stages.");
                return null;
            }
        }

        public void Add(StageDTO stageDTO)
        {
            ValidateStageDTOFields(stageDTO);

            Stage stage;
            try
            {
                stage = _mapper.Map<Stage>(stageDTO);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"There was an error while adding stage with uid: {stageDTO.StageUid}");
                return;
            }

            if (_bLContext.DALContext.StagesDAL.GetByNameShallow(stage.Name) != null)
            {
                LogAndThrowValidationException($"There was an error while adding the stage, a stage with the same name already exists.");
            }

            int maxOrder = 1;
            List<Stage> allStages = _bLContext.DALContext.StagesDAL.GetAll();
            if (allStages.Count != 0)
            {
                maxOrder = allStages.Max(s => s.Order) + 1;
            }

            stage.StageGUID = Guid.NewGuid();
            stage.Order = maxOrder;

            try
            {
                _bLContext.DALContext.StagesDAL.Add(stage);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"There was an error while adding stage with uid: {stageDTO.StageUid}");
            }
        }

        public void Update(StageDTO stageDTO)
        {
            ValidateStageDTOFields(stageDTO);

            Stage? stage = _bLContext.DALContext.StagesDAL.GetById(stageDTO.StageUid);
            if (stage == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving stage with uid: {stageDTO.StageUid}");
            }

            if (stageDTO.Name != stage.Name)
            {
                Stage? existingStageSameName = _bLContext.DALContext.StagesDAL.GetByNameShallow(stageDTO.Name);
                if (existingStageSameName != null)
                {
                    LogAndThrowValidationException($"There was an error while updating the stage, a stage with the same name already exists.");
                }
            }

            try
            {
                _bLContext.DALContext.StagesDAL.Update(_mapper.Map<Stage>(stageDTO));
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"There was an error while updating stage with uid: {stageDTO.StageUid}");
            }
        }

        public void BulkUpdate(List<StageDTO> stageDTOs)
        {
            foreach (StageDTO stageDTO in stageDTOs)
            {
                ValidateStageDTOFields(stageDTO);
            }

            List<string> stageDTONames = stageDTOs.Select(dto => dto.Name).ToList();
            List<string> duplicateStageDTONames = stageDTONames
                            .GroupBy(name => name)
                            .Where(group => group.Count() > 1)
                            .Select(group => group.Key)
                            .ToList();
            if (duplicateStageDTONames.Count > 0)
            {
                LogAndThrowValidationException("An error occurred while updating stages in bulk, stage names are not unique.");
            }

            List<Stage> existingStages = _bLContext.DALContext.StagesDAL.GetStagesByNameShallow(stageDTONames);
            List<string> duplicateNamesInDatabase = stageDTOs
                                                    .Where(dto => existingStages.Any(stage => stage.Name == dto.Name && stage.StageGUID != dto.StageUid))
                                                    .Select(dto => dto.Name)
                                                    .Distinct()
                                                    .ToList();
            if (duplicateNamesInDatabase.Count > 0)
            {
                LogAndThrowValidationException("An error occurred while updating stages in bulk, stage names are not unique.");
            }

            try
            {
                _bLContext.DALContext.StagesDAL.BulkUpdate(_mapper.Map<List<Stage>>(stageDTOs));
            }
            catch (Exception ex)
            {
                _bLContext.Logger.Error(ex);
                throw new Exception("An error occurred while updating stages in bulk.");
            }
        }

        public void Delete(Guid stageGUID)
        {
            Stage? stage = _bLContext.DALContext.StagesDAL.GetById(stageGUID);

            if (stage == null)
            {
                LogAndThrowValidationException($"There was an error while retrieving stage with uid: {stageGUID}");
            }

            try
            {
                _bLContext.DALContext.StagesDAL.Delete(stage);
                List<Stage> stagesToUpdate = new List<Stage>();
                stagesToUpdate = _bLContext.DALContext.StagesDAL.GetStagesWithOrderGrater(stage.Order);
                foreach (Stage s in stagesToUpdate)
                {
                    s.Order -= 1;
                }

                _bLContext.DALContext.StagesDAL.BulkUpdate(stagesToUpdate);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"There was an error while deleting stage with uid: {stageGUID}");
            }
        }

        public void BulkDelete(List<Guid> stageUids)
        {
            try
            {
                _bLContext.DALContext.StagesDAL.BulkDelete(stageUids);
            }
            catch (Exception ex)
            {
                string uidsString = string.Join(", ", stageUids.Select(uid => uid.ToString()));
                LogAndThrowError(ex, $"There was an error while deleting stages with uids: {uidsString}.");
            }
        }

        protected override void ConfigureMapper()
        {
            MapperConfiguration mapperConfig = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<FieldMapperProfile>();
                cfg.AddProfile<StageMapperProfile>();
            });

            _mapper = mapperConfig.CreateMapper();
        }

        private void ValidateStageDTOFields(StageDTO stageDTO)
        {
            if (string.IsNullOrEmpty(stageDTO.Name))
            {
                LogAndThrowValidationException($"The Name of the stage is required.");
            }
            if (stageDTO.Order == null)
            {
                LogAndThrowValidationException($"The Order of the stage is required.");
            }
            if (stageDTO.Fields == null)
            {
                LogAndThrowValidationException($"The Fields of the stage are required.");
            }

            if (stageDTO.Fields.Count < 1)
            {
                LogAndThrowValidationException($"A stage must have at least one field.");
            }

            if (stageDTO.Name.Length > 255)
            {
                LogAndThrowValidationException($"Stage's name should not exceed 255 characters.");
            }
        }
        #endregion Methods
    }
}