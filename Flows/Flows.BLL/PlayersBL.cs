using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL
{
    public class PlayersBL : BLObject
    {
        public PlayersBL(BLContext bLContext) : base(bLContext) { }

        public List<PlayerDTO> GetAll()
        {
            try
            {
                return _mapper.Map<List<PlayerDTO>>(
                    _bLContext.DALContext.PlayersDAL.GetAll());
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while retrieving all players.");
                return null;
            }
        }

        public PlayerDTO GetById(Guid PlayerGUID)
        {
            Player player;
            try
            {
                player = _bLContext.DALContext.PlayersDAL.GetById(PlayerGUID);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    $"There was an error while retrieving player with GUID: {PlayerGUID}.");
                return null;
            }

            if (player == null)
            {
                LogAndThrowValidationException(
                    $"No player exists with the specified GUID: {PlayerGUID}.");
            }

            try
            {
                return _mapper.Map<PlayerDTO>(player);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    "There was an error while converting from Player to PlayerDTO.",
                    $"There was an error while retrieving player with GUID: {PlayerGUID}.");
                return null;
            }
        }

        public void Add(PlayerDTO playerDTO)
        {
            ValidatePlayerDTOFields(playerDTO);

            try
            {
                var player = _mapper.Map<Player>(playerDTO);
                player.PlayerGUID = Guid.NewGuid();
                _bLContext.DALContext.PlayersDAL.AddPlayer(player);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    $"There was an error while adding player \"{playerDTO.Name}\".");
            }
        }

        public void Update(PlayerDTO playerDTO)
        {
            ValidatePlayerDTOFields(playerDTO);

            var existing = _bLContext.DALContext.PlayersDAL.GetById(playerDTO.PlayerUid);
            if (existing == null)
            {
                LogAndThrowValidationException(
                    $"Player with GUID {playerDTO.PlayerUid} not found.");
            }

            try
            {
                var player = _mapper.Map<Player>(playerDTO);
                _bLContext.DALContext.PlayersDAL.UpdatePlayer(player);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    $"There was an error while updating player with GUID: {playerDTO.PlayerUid}.");
            }
        }

        public void Delete(Guid PlayerGUID)
        {
            var player = _bLContext.DALContext.PlayersDAL.GetById(PlayerGUID);
            if (player == null)
            {
                LogAndThrowValidationException(
                    $"Player with GUID {PlayerGUID} not found.");
            }

            try
            {
                _bLContext.DALContext.PlayersDAL.DeletePlayer(player);
            }
            catch (Exception ex)
            {
                LogAndThrowError(
                    ex,
                    $"There was an error while deleting player with GUID: {PlayerGUID}.");
            }
        }

        public void BulkDelete(List<Guid> playerGuids)
        {
            try
            {
                _bLContext.DALContext.PlayersDAL.DeleteBulkPlayers(playerGuids);
            }
            catch (Exception ex)
            {
                var list = string.Join(", ", playerGuids);
                LogAndThrowError(
                    ex,
                    $"There was an error while deleting players with GUIDs: {list}.");
            }
        }

        public void SendToTraining(PlayersTrainingDTO playersTrainingDto)
        {
            if (playersTrainingDto. PlayerUids.Count() == 0 || playersTrainingDto.TrainingUid == Guid.Empty)
            {
                LogAndThrowValidationException("Both PlayerUid and TrainingUid must be specified.");
            }

            try
            {
                var results = playersTrainingDto.PlayerUids
                .Select(playerUid => new PlayerTrainingResults
                {
                    PlayerGUID = playerUid,
                    Player = _bLContext.DALContext.PlayersDAL.GetById(playerUid),
                    TrainingGUID = playersTrainingDto.TrainingUid,
                    Training = _bLContext.DALContext.TrainingsDAL.GetById(playersTrainingDto.TrainingUid),
                    StartTime = playersTrainingDto.StartTime.ToLocalTime()
                })
                .ToList();

                _bLContext.DALContext.PlayerTrainingResultsDAL.AddTrainingResult(results);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex,
                    $"A player has already been assigned to this training.");
            }
        }

        protected override void ConfigureMapper()
        {
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<PlayerMapperProfile>();
            });
            _mapper = config.CreateMapper();
        }

        private void ValidatePlayerDTOFields(PlayerDTO dto)
        {
            if (string.IsNullOrWhiteSpace(dto.Name))
            {
                LogAndThrowValidationException("The name of the player is required.");
            }
            if (dto.Name.Length > 255)
            {
                LogAndThrowValidationException("Player name must not exceed 255 characters.");
            }
            if (dto.Age <= 0)
            {
                LogAndThrowValidationException("Player age must be a positive integer.");
            }
            if (string.IsNullOrWhiteSpace(dto.Nationality))
            {
                LogAndThrowValidationException("Player nationality is required.");
            }
            if (dto.Position.Equals(""))
            {
                LogAndThrowValidationException("Player position is required.");
            }
            if (dto.BaseFoot.Equals(""))
            {
                LogAndThrowValidationException("Player base foot is required.");
            }
            if (dto.Height <= 0)
            {
                LogAndThrowValidationException("Player height must be a positive number.");
            }
            if (dto.Weight <= 0)
            {
                LogAndThrowValidationException("Player weight must be a positive number.");
            }
        }
    }
}
