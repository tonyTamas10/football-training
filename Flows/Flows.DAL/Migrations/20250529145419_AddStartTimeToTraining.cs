using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flows.DAL.Migrations
{
    /// <inheritdoc />
    public partial class AddStartTimeToTraining : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<TimeSpan>(
                name: "StartTime",
                table: "TrainingResults",
                type: "time",
                nullable: false,
                defaultValue: new TimeSpan(0, 0, 0, 0, 0));
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropColumn(
                name: "StartTime",
                table: "TrainingResults");
        }
    }
}
