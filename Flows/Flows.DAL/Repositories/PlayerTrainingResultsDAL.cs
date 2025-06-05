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
            // 1. Fetch all players and trainings from the database
            var allPlayerGuids = DatabaseContext.Players
                                           .Select(p => p.PlayerGUID)
                                           .ToList();

            var allTrainingGuids = DatabaseContext.Trainings
                                             .Select(t => t.TrainingGUID)
                                             .ToList();

            if (!allPlayerGuids.Any() || !allTrainingGuids.Any())
            {
                // Nothing to seed if there are no players or no trainings in the DB.
                return;
            }

            var random = new Random();
            var syntheticResults = new List<PlayerTrainingResults>();

            // 2. Loop over the past 7 calendar days (including today)
            for (int daysAgo = 0; daysAgo < 30; daysAgo++)
            {
                DateTime sessionDate = DateTime.Today.AddDays(-daysAgo)
                                                     .AddHours(7)    // e.g., all sessions start at 07:00 local time
                                                     .AddMinutes(30);

                // 3. For each player, generate one synthetic session on this date
                foreach (Guid playerGuid in allPlayerGuids)
                {
                    // 3a. Randomly pick one of the trainings for this player/day
                    Guid chosenTraining = allTrainingGuids[
                        random.Next(0, allTrainingGuids.Count)
                    ];

                    // 3b. Generate a “professional” range of metrics
                    //    (Adjust ranges as needed for your own definitions.)
                    //    - Duration: between 60–120 minutes
                    // Duration: between 60–120 minutes
                    int durationMinutes = random.Next(60, 121);
                    TimeSpan duration = TimeSpan.FromMinutes(durationMinutes);

                    // TotalDistance: 8,000–12,000 meters
                    double rawTotalDistance = RandomDouble(random, 8000, 12000);
                    double totalDistance = Math.Round(rawTotalDistance, 2);

                    // AverageSpeed (km/h): totalDistance / (duration in hours)
                    double rawAverageSpeed = totalDistance / (duration.TotalMinutes / 60.0);
                    double averageSpeed = Math.Round(rawAverageSpeed, 2);

                    // MaxSpeed (km/h): 25–33
                    double rawMaxSpeed = RandomDouble(random, 25.0, 33.0);
                    double maxSpeed = Math.Round(rawMaxSpeed, 2);

                    // AverageHeartRate (bpm): 120–160
                    double rawAverageHR = RandomDouble(random, 120.0, 160.0);
                    double averageHeartRate = Math.Round(rawAverageHR, 2);

                    // MaxHeartRate (bpm): averageHeartRate + (5–20)
                    double rawMaxHR = averageHeartRate + random.Next(5, 21);
                    double maxHeartRate = Math.Round(rawMaxHR, 2);

                    // CaloriesBurned (kcal): roughly 0.12 × totalDistance ± 100
                    double rawCalories = (totalDistance * 0.12)
                                         + RandomDouble(random, -100, 100);
                    double caloriesBurned = Math.Round(rawCalories, 2);

                    // VO2Max (ml/kg/min): 50–65
                    double rawVo2Max = RandomDouble(random, 50.0, 65.0);
                    double vo2Max = Math.Round(rawVo2Max, 2);

                    // BodyTemperature (°C): 36.5–38.0
                    double rawBodyTemp = RandomDouble(random, 36.5, 38.0);
                    double bodyTemp = Math.Round(rawBodyTemp, 2);

                    // 3c. Compose the synthetic entity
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

                        // If your entity has a GUID primary key, set it to a new GUID.
                        // Otherwise EF will generate it automatically on insert.
                        PlayerTrainingResultsGUID = Guid.NewGuid()
                    };

                    syntheticResults.Add(result);
                }
            }

            // 4. Insert all synthetic rows in one batch, then save changes
            DatabaseContext.TrainingResults.AddRange(syntheticResults);
            DatabaseContext.SaveChanges();
        }

        /// <summary>
        /// Returns a random double between min (inclusive) and max (inclusive)
        /// </summary>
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
                if (n < 2) continue; // skip players with fewer than 2 sessions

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

        // Compute slope via least‐squares fit of y = m·x + b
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
    }
}