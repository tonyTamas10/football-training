using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flows.DAL.Migrations
{
    /// <inheritdoc />
    public partial class ChangePrimaryKeyForPlayerTrainingResults : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_TrainingResults",
                table: "TrainingResults");

            migrationBuilder.AddColumn<Guid>(
                name: "PlayerTrainingResultsGUID",
                table: "TrainingResults",
                type: "uniqueidentifier",
                nullable: false,
                defaultValueSql: "NEWID()");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TrainingResults",
                table: "TrainingResults",
                column: "PlayerTrainingResultsGUID");

            migrationBuilder.CreateIndex(
                name: "UX_PlayerTrainingResults_Player_Training_StartTime",
                table: "TrainingResults",
                columns: new[] { "PlayerGUID", "TrainingGUID", "StartTime" },
                unique: true);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropPrimaryKey(
                name: "PK_TrainingResults",
                table: "TrainingResults");

            migrationBuilder.DropIndex(
                name: "UX_PlayerTrainingResults_Player_Training_StartTime",
                table: "TrainingResults");

            migrationBuilder.DropColumn(
                name: "PlayerTrainingResultsGUID",
                table: "TrainingResults");

            migrationBuilder.AddPrimaryKey(
                name: "PK_TrainingResults",
                table: "TrainingResults",
                columns: new[] { "PlayerGUID", "TrainingGUID" });
        }
    }
}
