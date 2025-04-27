using Flows.DAL.Context;
using Flows.DAL.Models;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class PlayersDAL : DALObject
    {
        public PlayersDAL(DatabaseContext databaseContext) : base(databaseContext) { }

        public List<Player> GetAll()
        {
            return DatabaseContext.Players
                .OrderBy(p => p.Name)
                .ToList();
        }

        public Player? GetById(Guid playerGUID)
        {
            return DatabaseContext.Players
                .FirstOrDefault(p => p.PlayerGUID == playerGUID);
        }

        public Player? GetByName(string name)
        {
            return DatabaseContext.Players
                .FirstOrDefault(p => p.Name == name);
        }

        public List<Player> GetTrackedPlayers(List<Player> untrackedPlayers)
        {
            var tracked = new List<Player>();

            foreach (var player in untrackedPlayers)
            {
                var trackedPlayer = DatabaseContext.Players
                    .FirstOrDefault(p => p.PlayerGUID == player.PlayerGUID);

                if (trackedPlayer != null)
                {
                    tracked.Add(trackedPlayer);
                }
            }

            return tracked;
        }

        public void AddPlayer(Player player)
        {
            DatabaseContext.Players.Add(player);
            DatabaseContext.SaveChanges();
        }

        public void UpdatePlayer(Player player)
        {
            var existing = DatabaseContext.Players
                .FirstOrDefault(p => p.PlayerGUID == player.PlayerGUID);

            if (existing == null)
            {
                throw new Exception($"Player with GUID {player.PlayerGUID} not found.");
            }

            existing.Name = player.Name;
            existing.Age = player.Age;
            existing.Nationality = player.Nationality;
            existing.Position = player.Position;
            existing.BaseFoot = player.BaseFoot;
            existing.Height = player.Height;
            existing.Weight = player.Weight;

            DatabaseContext.SaveChanges();
        }

        public void DeletePlayer(Player player)
        {
            DatabaseContext.Players.Remove(player);
            DatabaseContext.SaveChanges();
        }

        public void DeleteBulkPlayers(List<Guid> playerGUIDs)
        {
            var guidsString = string.Join(",", playerGUIDs.Select(g => $"'{g}'"));
            var sql = $"DELETE FROM Players WHERE PlayerGUID IN ({guidsString})";
            DatabaseContext.Database.ExecuteSqlRaw(sql);
        }
    }
}
