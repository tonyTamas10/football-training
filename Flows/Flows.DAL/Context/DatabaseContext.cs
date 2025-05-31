using Flows.DAL.Models;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Context
{
    public class DatabaseContext : DbContext
    {
        #region Members
        private static string ConnectionString = "Server=localhost\\SQLEXPRESS;Database=master;Trusted_Connection=True;TrustServerCertificate=true;";
        #endregion Members

        #region Properties
        public DbSet<User> Users { get; set; }

        public DbSet<Training> Trainings { get; set; }

        public DbSet<Player> Players { get; set; }

        public DbSet<PlayerStats> PlayerStats { get; set; }

        public DbSet<PlayerTrainingResults> TrainingResults { get; set; }
        #endregion Properties

        #region Constructor
        public DatabaseContext() : base() { }
        #endregion Constructor

        #region Methods
        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(ConnectionString);
        }

        protected override void OnModelCreating(ModelBuilder modelBuilder)
        {
            modelBuilder.Entity<PlayerStats>()
                .HasKey(ps => new { ps.PlayerStatsGUID, ps.PlayerGUID });

            modelBuilder.Entity<PlayerStats>()
                .HasOne(ps => ps.Player)
                .WithOne(p => p.PlayerStats)
                .HasForeignKey<PlayerStats>(ps => ps.PlayerGUID);

            modelBuilder.Entity<PlayerTrainingResults>(entity =>
            {
                entity.HasKey(e => e.PlayerTrainingResultsGUID);

                entity.Property(e => e.PlayerTrainingResultsGUID)
                      .HasColumnName("PlayerTrainingResultsGUID")
                      .HasColumnType("uniqueidentifier")
                      .HasDefaultValueSql("NEWID()");

                entity.HasIndex(e => new { e.PlayerGUID, e.TrainingGUID, e.StartTime })
                      .IsUnique()
                      .HasDatabaseName("UX_PlayerTrainingResults_Player_Training_StartTime");

                entity.HasOne(e => e.Player)
                      .WithMany()
                      .HasForeignKey(e => e.PlayerGUID)
                      .OnDelete(DeleteBehavior.Cascade);

                entity.HasOne(e => e.Training)
                      .WithMany()
                      .HasForeignKey(e => e.TrainingGUID)
                      .OnDelete(DeleteBehavior.Cascade);
            });
        }
        #endregion Methods
    }
}