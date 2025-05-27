using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flows.DAL.Migrations
{
    /// <inheritdoc />
    public partial class AddMetricsForTrainingResults : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "AverageHeartRate",
                table: "TrainingResults",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<decimal>(
                name: "AverageSpeed",
                table: "TrainingResults",
                type: "decimal(5,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "BodyTemperature",
                table: "TrainingResults",
                type: "decimal(4,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "CaloriesBurned",
                table: "TrainingResults",
                type: "decimal(7,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<int>(
                name: "MaxHeartRate",
                table: "TrainingResults",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<decimal>(
                name: "MaxSpeed",
                table: "TrainingResults",
                type: "decimal(5,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "TotalDistance",
                table: "TrainingResults",
                type: "decimal(9,2)",
                nullable: false,
                defaultValue: 0m);

            migrationBuilder.AddColumn<decimal>(
                name: "Vo2Max",
                table: "TrainingResults",
                type: "decimal(5,2)",
                nullable: false,
                defaultValue: 0m);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "AverageHeartRate",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "AverageSpeed",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "BodyTemperature",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "CaloriesBurned",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "MaxHeartRate",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "MaxSpeed",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "TotalDistance",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "Vo2Max",
                table: "TrainingResults");
        }
    }
}
