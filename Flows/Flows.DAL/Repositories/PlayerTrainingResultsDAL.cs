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

        public List<PlayerTrainingResults> FetchLast30DaysSessionsForAllPlayers()
        {
            DateTime cutoff = DateTime.UtcNow.Date.AddDays(-30);
            return DatabaseContext.TrainingResults
                .Where(r => r.StartTime >= cutoff)
                .OrderBy(r => r.PlayerGUID)
                .ThenBy(r => r.StartTime)
                .ToList();
        }

        public List<PlayerTrainingResults> FetchLast30DaysSessionsByPlayerUid(Guid playerUid)
        {
            DateTime cutoff = DateTime.UtcNow.Date.AddDays(-30);
            return DatabaseContext.TrainingResults
                .Where(r => r.PlayerGUID == playerUid && r.StartTime >= cutoff)
                .OrderBy(r => r.StartTime.Date)
                .Select(r => new PlayerTrainingResults
                {
                    PlayerGUID = r.PlayerGUID,
                    StartTime = r.StartTime,
                    TotalDistance = r.TotalDistance,
                    MaxSpeed = r.MaxSpeed,
                    Vo2Max = r.Vo2Max
                })
                .ToList();
        }

        public List<PlayerTrainingResults> GetAll()
        {
            //ExportPlayerTrajectoriesCsv("D:\\Facultate Tony\\Licenta\\player_trajectories.csv");
            //SeedLast7DaysOfTrainingResults();
            return DatabaseContext.TrainingResults.ToList();
        }

        public void SeedLast7DaysOfTrainingResults()
        {
            var allPlayerGuids = DatabaseContext.Players
                                           .Select(p => p.PlayerGUID)
                                           .ToList();

            var allTrainingGuids = DatabaseContext.Trainings
                                             .Select(t => t.TrainingGUID)
                                             .ToList();

            if (!allPlayerGuids.Any() || !allTrainingGuids.Any())
            {
                return;
            }

            var random = new Random();
            var syntheticResults = new List<PlayerTrainingResults>();

            for (int daysAgo = 0; daysAgo < 30; daysAgo++)
            {
                DateTime sessionDate = DateTime.Today.AddDays(-daysAgo)
                                                     .AddHours(7)
                                                     .AddMinutes(30);

                foreach (Guid playerGuid in allPlayerGuids)
                {
                    Guid chosenTraining = allTrainingGuids[
                        random.Next(0, allTrainingGuids.Count)
                    ];

                    int durationMinutes = random.Next(60, 121);
                    TimeSpan duration = TimeSpan.FromMinutes(durationMinutes);

                    double rawTotalDistance = RandomDouble(random, 8000, 12000);
                    double totalDistance = Math.Round(rawTotalDistance, 2);

                    double rawAverageSpeed = totalDistance / (duration.TotalMinutes / 60.0);
                    double averageSpeed = Math.Round(rawAverageSpeed, 2);

                    double rawMaxSpeed = RandomDouble(random, 25.0, 33.0);
                    double maxSpeed = Math.Round(rawMaxSpeed, 2);

                    double rawAverageHR = RandomDouble(random, 120.0, 160.0);
                    double averageHeartRate = Math.Round(rawAverageHR, 2);

                    double rawMaxHR = averageHeartRate + random.Next(5, 21);
                    double maxHeartRate = Math.Round(rawMaxHR, 2);

                    double rawCalories = (totalDistance * 0.12)
                                         + RandomDouble(random, -100, 100);
                    double caloriesBurned = Math.Round(rawCalories, 2);

                    double rawVo2Max = RandomDouble(random, 50.0, 65.0);
                    double vo2Max = Math.Round(rawVo2Max, 2);

                    double rawBodyTemp = RandomDouble(random, 36.5, 38.0);
                    double bodyTemp = Math.Round(rawBodyTemp, 2);

                    var result = new PlayerTrainingResults
                    {
                        PlayerGUID = playerGuid,
                        TrainingGUID = chosenTraining,
                        StartTime = sessionDate,
                        Duration = duration,
                        TotalDistance = totalDistance,
                        AverageSpeed = averageSpeed,
                        MaxSpeed = maxSpeed,
                        AverageHeartRate = (int)averageHeartRate,
                        MaxHeartRate = (int)maxHeartRate,
                        CaloriesBurned = caloriesBurned,
                        Vo2Max = vo2Max,
                        BodyTemperature = bodyTemp,

                        PlayerTrainingResultsGUID = Guid.NewGuid()
                    };

                    syntheticResults.Add(result);
                }
            }

            DatabaseContext.TrainingResults.AddRange(syntheticResults);
            DatabaseContext.SaveChanges();
        }

        private static double RandomDouble(Random rng, double min, double max)
        {
            return min + rng.NextDouble() * (max - min);
        }

        public void ExportPlayerTrajectoriesCsv(string outputPath)
        {
            var points = FetchLast30DaysSessionsByPlayerUid(Guid.NewGuid());
            var grouped = points
                .GroupBy(p => p.PlayerGUID)
                .ToList();

            using var writer = new StreamWriter(outputPath);
            writer.WriteLine("PlayerGUID,SlopeTotalDistance,SlopeMaxSpeed,SlopeVo2Max");

            foreach (var group in grouped)
            {
                var ordered = group
                    .OrderBy(p => p.StartTime)
                    .ToList();

                int n = ordered.Count;
                if (n < 2) 
                    continue;

                var xs = Enumerable.Range(0, n).Select(i => (double)i).ToArray();
                var ysTD = ordered.Select(p => p.TotalDistance).ToArray();
                var ysMS = ordered.Select(p => p.MaxSpeed).ToArray();
                var ysVO = ordered.Select(p => p.Vo2Max).ToArray();

                double slopeTD = LinearSlope(xs, ysTD);
                double slopeMS = LinearSlope(xs, ysMS);
                double slopeVO = LinearSlope(xs, ysVO);

                writer.WriteLine($"{group.Key},{slopeTD},{slopeMS},{slopeVO}");
            }
        }

        private static double LinearSlope(double[] x, double[] y)
        {
            int n = x.Length;
            double sumX = x.Sum();
            double sumY = y.Sum();
            double sumXY = x.Zip(y, (xi, yi) => xi * yi).Sum();
            double sumXX = x.Select(xi => xi * xi).Sum();

            double numerator = (n * sumXY) - (sumX * sumY);
            double denominator = (n * sumXX) - (sumX * sumX);
            return denominator == 0 ? 0 : numerator / denominator;
        }

        public List<PlayerTrainingResults> FetchLatestTrainingResultsForAllPlayers()
        {
            return DatabaseContext.TrainingResults
                .GroupBy(r => r.PlayerGUID)
                .Select(g => g.OrderByDescending(r => r.StartTime).First())
                .ToList();
        }
    }
}