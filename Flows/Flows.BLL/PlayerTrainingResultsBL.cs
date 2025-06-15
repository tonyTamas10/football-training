using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;
using System.Net.Http.Json;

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
        private class ClusterResponse
        {
            public int ClusterId { get; set; }
        }

        protected override void ConfigureMapper()
        {
            var config = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<PlayerTrainingResultsMapperProfile>();
            });
            _mapper = config.CreateMapper();
        }

        public async Task<TrajectoryClusterResultDTO> GetTrajectoryClustersAsync(string metricKey, int nClusters = 3)
        {
            var allPlayers = _bLContext.DALContext.PlayersDAL.GetAll().ToDictionary(p => p.PlayerGUID);
            var allSessions = _bLContext.DALContext.PlayerTrainingResultsDAL.FetchLast30DaysSessionsForAllPlayers();

            var trajectories = allSessions
                .GroupBy(s => s.PlayerGUID)
                .ToDictionary(
                    g => g.Key.ToString(),
                    g => g.Select(s => GetMetricValue(s, metricKey)).ToList()
                );

            var pythonUrl = _bLContext.Configuration["PythonService:BaseUrl"]; // e.g., "http://localhost:5000"
            using var http = new HttpClient { BaseAddress = new Uri(pythonUrl) };

            var payload = new { player_data = trajectories, nClusters };
            var response = await http.PostAsJsonAsync("/predict-trajectory-cluster", payload);
            response.EnsureSuccessStatusCode();

            var clusterData = await response.Content.ReadFromJsonAsync<TrajectoryClusterResultDTO>();

            foreach (var point in clusterData.PlayerPoints)
            {
                if (Guid.TryParse(point.PlayerUid, out Guid playerGuid) && allPlayers.TryGetValue(playerGuid, out var player))
                {
                    point.PlayerName = player.Name;
                    point.PlayerUid = player.PlayerGUID.ToString();
                }
            }

            return clusterData;
        }

        private static double GetMetricValue(PlayerTrainingResults session, string metricKey)
        {
            return metricKey.ToLower() switch
            {
                "maxspeed" => session.MaxSpeed,
                "maxheartrate" => session.MaxHeartRate,
                "totaldistance" => session.TotalDistance,
                "averagespeed" => session.AverageSpeed,
                "averageheartrate" => session.AverageHeartRate,
                "caloriesburned" => session.CaloriesBurned,
                "vo2max" => session.Vo2Max,
                "bodytemperature" => session.BodyTemperature,
                _ => throw new ArgumentException($"Unknown metric: {metricKey}")
            };
        }

        private class MetricClusterResponse
        {
            public int[] Labels { get; set; }
            public float[] Centroids { get; set; }
        }

        public class TrajectoryClusterResultDTO
        {
            public List<TrajectoryPoint> PlayerPoints { get; set; }
            public List<List<double>> Centroids { get; set; }
        }

        public class TrajectoryPoint
        {
            public string PlayerUid { get; set; }
            public string PlayerName { get; set; }
            public int ClusterId { get; set; }
            public double X_Component { get; set; }
            public double Y_Component { get; set; }
        }
    }
}