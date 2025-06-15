using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Models;
using Microsoft.Extensions.Configuration;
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

        //public async Task<TrajectoryClusterResultDTO> GetTrajectoryClusterAsync(Guid playerUid)
        //{
        //    try
        //    {
        //        // 1. Fetch the last 30 days for this player (DAL call)
        //        var sessions = _bLContext.DALContext.PlayerTrainingResultsDAL
        //            .FetchLast30DaysSessionsByPlayerUid(playerUid);

        //        if (sessions == null || sessions.Count < 2)
        //            return null; // or throw a specific NotEnoughData exception

        //        // 2. Build arrays for slope computation
        //        int n = sessions.Count;
        //        double[] xs = Enumerable.Range(0, n).Select(i => (double)i).ToArray();
        //        double[] ysTD = sessions.Select(r => r.TotalDistance).ToArray();
        //        double[] ysMS = sessions.Select(r => r.MaxSpeed).ToArray();
        //        double[] ysVO = sessions.Select(r => r.Vo2Max).ToArray();

        //        double slopeTD = ComputeSlope(xs, ysTD);
        //        double slopeMS = ComputeSlope(xs, ysMS);
        //        double slopeVO = ComputeSlope(xs, ysVO);

        //        // 3. Call the Python service via HttpClient
        //        //    Assume you have "PythonService:BaseUrl" in appsettings.json
        //        using var http = new HttpClient();
        //        http.BaseAddress = new Uri(_bLContext.Configuration["PythonService:BaseUrl"]);

        //        var payload = new
        //        {
        //            SlopeTotalDistance = (float)slopeTD,
        //            SlopeMaxSpeed = (float)slopeMS,
        //            SlopeVo2Max = (float)slopeVO
        //        };

        //        var response = await http.PostAsJsonAsync(
        //            "/predict-trajectory-cluster", payload);

        //        response.EnsureSuccessStatusCode();
        //        var clusterResponse = await response.Content
        //            .ReadFromJsonAsync<ClusterResponse>();

        //        int clusterId = clusterResponse.ClusterId;
        //        string clusterName = MapClusterToName(clusterId);

        //        return new MetricClusterPointDTO
        //        {
        //            ClusterId = clusterId,
        //            ClusterName = clusterName
        //        };
        //    }
        //    catch (Exception ex)
        //    {
        //        LogAndThrowError(ex, $"Error computing trajectory cluster for player {playerUid}");
        //        return null;
        //    }
        //}

        //private static double ComputeSlope(double[] x, double[] y)
        //{
        //    int m = x.Length;
        //    double sumX = x.Sum();
        //    double sumY = y.Sum();
        //    double sumXY = x.Zip(y, (xi, yi) => xi * yi).Sum();
        //    double sumXX = x.Select(xi => xi * xi).Sum();

        //    double num = (m * sumXY) - (sumX * sumY);
        //    double den = (m * sumXX) - (sumX * sumX);
        //    return Math.Abs(den) < 1e-6 ? 0 : num / den;
        //}

        //private static string MapClusterToName(int id)
        //{
        //    return id switch
        //    {
        //        0 => "Rapid Improver",
        //        1 => "Flat Performer",
        //        2 => "Regressing",
        //        _ => "Unknown"
        //    };
        //}

        // Reuse or add this small private class for deserializing the Python response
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

        public async Task<List<MetricClusterPointDTO>> GetMetricClustersAsync(string metricKey, int nClusters = 3)
        {
            // 1) get all players & latest session
            var players = _bLContext.DALContext.PlayersDAL.GetAll();
            var sessions = _bLContext.DALContext.PlayerTrainingResultsDAL.FetchLatestTrainingResultsForAllPlayers();
            var sessionByPlayer = sessions.ToDictionary(r => r.PlayerGUID);

            // 2) build payload list + metadata
            var values = new List<float>();
            var metadata = new List<(Guid uid, string name)>();
            foreach (var p in players)
            {
                if (!sessionByPlayer.TryGetValue(p.PlayerGUID, out var s))
                    continue;
                double raw = metricKey switch
                {
                    nameof(s.MaxSpeed) => s.MaxSpeed,
                    nameof(s.MaxHeartRate) => s.MaxHeartRate,
                    nameof(s.TotalDistance) => s.TotalDistance,
                    nameof(s.AverageSpeed) => s.AverageSpeed,
                    nameof(s.AverageHeartRate) => s.AverageHeartRate,
                    nameof(s.CaloriesBurned) => s.CaloriesBurned,
                    nameof(s.Vo2Max) => s.Vo2Max,
                    nameof(s.BodyTemperature) => s.BodyTemperature,
                    _ => throw new ArgumentException($"Unknown metric: {metricKey}")
                };
                values.Add((float)raw);
                metadata.Add((p.PlayerGUID, p.Name));
            }

            // 3) call Python
            var pythonUrl = _bLContext.Configuration["PythonService:BaseUrl"];
            using var http = new HttpClient { BaseAddress = new Uri(pythonUrl) };
            var req = new { Values = values.ToArray(), NClusters = nClusters };
            var resp = await http.PostAsJsonAsync("/predict-metric-cluster", req);
            resp.EnsureSuccessStatusCode();
            var body = await resp.Content.ReadFromJsonAsync<MetricClusterResponse>();

            // 4) assemble DTOs
            var outList = new List<MetricClusterPointDTO>();
            for (int i = 0; i < body.Labels.Length; i++)
            {
                outList.Add(new MetricClusterPointDTO
                {
                    PlayerUid = metadata[i].uid,
                    PlayerName = metadata[i].name,
                    Value = values[i],
                    ClusterId = body.Labels[i],
                    Centroid = body.Centroids[body.Labels[i]]
                });
            }
            return outList;
        }

        // helper types
        private class MetricClusterResponse
        {
            public int[] Labels { get; set; }
            public float[] Centroids { get; set; }
        }
    }
}