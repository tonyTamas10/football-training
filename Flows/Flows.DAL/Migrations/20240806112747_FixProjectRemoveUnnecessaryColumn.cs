using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flows.DAL.Migrations
{
    /// <inheritdoc />
    public partial class FixProjectRemoveUnnecessaryColumn : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Projects_Stages_CurrentStageStageGUID",
                table: "Projects");

            migrationBuilder.DropIndex(
                name: "IX_Projects_CurrentStageStageGUID",
                table: "Projects");

            migrationBuilder.DropColumn(
                name: "CurrentStageStageGUID",
                table: "Projects");

            migrationBuilder.CreateIndex(
                name: "IX_Projects_CurrentStageGUID",
                table: "Projects",
                column: "CurrentStageGUID");

            migrationBuilder.AddForeignKey(
                name: "FK_Projects_Stages_CurrentStageGUID",
                table: "Projects",
                column: "CurrentStageGUID",
                principalTable: "Stages",
                principalColumn: "StageGUID",
                onDelete: ReferentialAction.Cascade);
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Projects_Stages_CurrentStageGUID",
                table: "Projects");

            migrationBuilder.DropIndex(
                name: "IX_Projects_CurrentStageGUID",
                table: "Projects");

            migrationBuilder.AddColumn<Guid>(
                name: "CurrentStageStageGUID",
                table: "Projects",
                type: "uniqueidentifier",
                nullable: false,
                defaultValue: new Guid("00000000-0000-0000-0000-000000000000"));

            migrationBuilder.CreateIndex(
                name: "IX_Projects_CurrentStageStageGUID",
                table: "Projects",
                column: "CurrentStageStageGUID");

            migrationBuilder.AddForeignKey(
                name: "FK_Projects_Stages_CurrentStageStageGUID",
                table: "Projects",
                column: "CurrentStageStageGUID",
                principalTable: "Stages",
                principalColumn: "StageGUID",
                onDelete: ReferentialAction.Cascade);
        }
    }
}
