using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Flows.DAL.Migrations
{
    /// <inheritdoc />
    public partial class AddTables : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<string>(
                name: "Name",
                table: "Users",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.AddColumn<int>(
                name: "Role",
                table: "Users",
                type: "int",
                nullable: false,
                defaultValue: 0);

            migrationBuilder.AddColumn<string>(
                name: "Username",
                table: "Users",
                type: "nvarchar(max)",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateTable(
                name: "Fields",
                columns: table => new
                {
                    FieldGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Type = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Fields", x => x.FieldGUID);
                });

            migrationBuilder.CreateTable(
                name: "Stages",
                columns: table => new
                {
                    StageGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: true),
                    Order = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Stages", x => x.StageGUID);
                });

            migrationBuilder.CreateTable(
                name: "Projects",
                columns: table => new
                {
                    ProjectGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Name = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    Description = table.Column<string>(type: "nvarchar(max)", nullable: false),
                    StartDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    EndDate = table.Column<DateTime>(type: "datetime2", nullable: false),
                    CurrentStageGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    CurrentStageStageGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_Projects", x => x.ProjectGUID);
                    table.ForeignKey(
                        name: "FK_Projects_Stages_CurrentStageStageGUID",
                        column: x => x.CurrentStageStageGUID,
                        principalTable: "Stages",
                        principalColumn: "StageGUID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "StageFields",
                columns: table => new
                {
                    StageGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FieldGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StageFields", x => new { x.StageGUID, x.FieldGUID });
                    table.ForeignKey(
                        name: "FK_StageFields_Fields_FieldGUID",
                        column: x => x.FieldGUID,
                        principalTable: "Fields",
                        principalColumn: "FieldGUID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_StageFields_Stages_StageGUID",
                        column: x => x.StageGUID,
                        principalTable: "Stages",
                        principalColumn: "StageGUID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "ProjectMembers",
                columns: table => new
                {
                    UserGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    ProjectGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Role = table.Column<int>(type: "int", nullable: false)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_ProjectMembers", x => new { x.UserGUID, x.ProjectGUID });
                    table.ForeignKey(
                        name: "FK_ProjectMembers_Projects_ProjectGUID",
                        column: x => x.ProjectGUID,
                        principalTable: "Projects",
                        principalColumn: "ProjectGUID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_ProjectMembers_Users_UserGUID",
                        column: x => x.UserGUID,
                        principalTable: "Users",
                        principalColumn: "UserGUID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateTable(
                name: "StageFieldValues",
                columns: table => new
                {
                    ProjectGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    FieldGUID = table.Column<Guid>(type: "uniqueidentifier", nullable: false),
                    Value = table.Column<object>(type: "sql_variant", nullable: true)
                },
                constraints: table =>
                {
                    table.PrimaryKey("PK_StageFieldValues", x => new { x.ProjectGUID, x.FieldGUID });
                    table.ForeignKey(
                        name: "FK_StageFieldValues_Fields_FieldGUID",
                        column: x => x.FieldGUID,
                        principalTable: "Fields",
                        principalColumn: "FieldGUID",
                        onDelete: ReferentialAction.Cascade);
                    table.ForeignKey(
                        name: "FK_StageFieldValues_Projects_ProjectGUID",
                        column: x => x.ProjectGUID,
                        principalTable: "Projects",
                        principalColumn: "ProjectGUID",
                        onDelete: ReferentialAction.Cascade);
                });

            migrationBuilder.CreateIndex(
                name: "IX_ProjectMembers_ProjectGUID",
                table: "ProjectMembers",
                column: "ProjectGUID");

            migrationBuilder.CreateIndex(
                name: "IX_Projects_CurrentStageStageGUID",
                table: "Projects",
                column: "CurrentStageStageGUID");

            migrationBuilder.CreateIndex(
                name: "IX_StageFields_FieldGUID",
                table: "StageFields",
                column: "FieldGUID");

            migrationBuilder.CreateIndex(
                name: "IX_StageFieldValues_FieldGUID",
                table: "StageFieldValues",
                column: "FieldGUID");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropTable(
                name: "ProjectMembers");

            migrationBuilder.DropTable(
                name: "StageFields");

            migrationBuilder.DropTable(
                name: "StageFieldValues");

            migrationBuilder.DropTable(
                name: "Fields");

            migrationBuilder.DropTable(
                name: "Projects");

            migrationBuilder.DropTable(
                name: "Stages");

            migrationBuilder.DropColumn(
                name: "Name",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "Role",
                table: "Users");

            migrationBuilder.DropColumn(
                name: "Username",
                table: "Users");
        }
    }
}
