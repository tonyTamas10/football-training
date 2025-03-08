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

        public DbSet<Project> Projects { get; set; }

        public DbSet<ProjectMember> ProjectMembers { get; set; }

        public DbSet<Stage> Stages { get; set; }

        public DbSet<StageField> StageFields { get; set; }

        public DbSet<StageFieldValue> StageFieldValues { get; set; }

        public DbSet<Field> Fields { get; set; }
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
            modelBuilder.Entity<Project>()
                 .HasMany(p => p.Members)
                 .WithMany(u => u.Projects)
                 .UsingEntity<ProjectMember>();

            modelBuilder.Entity<Stage>()
                 .HasMany(s => s.Fields)
                 .WithMany(f => f.Stages)
                 .UsingEntity<StageField>();

            modelBuilder.Entity<Project>()
                .HasOne(p => p.CurrentStage)
                .WithMany()
                .HasForeignKey(p => p.CurrentStageGUID);
        }
        #endregion Methods
    }
}