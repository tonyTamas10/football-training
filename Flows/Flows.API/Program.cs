using Flows.API;
using Flows.API.Authorization.Handlers;
using Flows.API.Authorization.Requirements;
using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Enums;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Authentication.Negotiate;
using Microsoft.AspNetCore.Authorization;
using NLog;
using NLog.Web;
using System.Security.Claims;

WebApplicationBuilder builder = WebApplication.CreateBuilder(args);
Logger logger = NLog.LogManager.Setup().LoadConfigurationFromAppSettings().GetCurrentClassLogger();
IConfigurationSection corsSettings = builder.Configuration.GetSection("CorsSettings");
string? allowedOrigins = corsSettings["AllowedOrigins"];

builder.Services.AddAuthentication(NegotiateDefaults.AuthenticationScheme)
        .AddNegotiate();
builder.Services.AddHttpContextAccessor();
builder.Services.AddHttpClient();
//builder.Services.AddScoped<IAuthorizationHandler, GetProjectHandler>();
//builder.Services.AddScoped<IAuthorizationHandler, UpdateFieldValuesHandler>();
//builder.Services.AddScoped<IAuthorizationHandler, UpdateProjectStatusHandler>();
//builder.Services.AddTransient<IClaimsTransformation, ClaimsTransformation>();
builder.Services.AddScoped<BLContext>();
builder.Services.AddControllers()
    .AddJsonOptions(opts => opts.JsonSerializerOptions.PropertyNamingPolicy = null);
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();
builder.Services.AddCors(options => options.AddPolicy("CorsPolicy",
        policy =>
        {
            policy
            .WithOrigins(allowedOrigins)
            .AllowAnyMethod()
            .AllowAnyHeader()
            .AllowCredentials();
        }));
//builder.Services.AddAuthorization(options =>
//{
//    options.AddPolicy(PolicyName.ADMIN, policy => policy.RequireClaim(ClaimTypes.Role, Role.Administrator.ToString()));
//    options.AddPolicy(PolicyName.ADMIN_OWNER, policy => policy.RequireClaim(ClaimTypes.Role, Role.Administrator.ToString(), Role.ProjectOwner.ToString()));
//    options.AddPolicy(PolicyName.ADMIN_OWNER_MEMBER, policy => policy.RequireClaim(ClaimTypes.Role, Role.Administrator.ToString(), Role.ProjectOwner.ToString(), Role.ProjectMember.ToString()));
//    options.AddPolicy(PolicyName.GET_PROJECT_MEMBERSHIP, policy => policy.AddRequirements(new GetProjectRequirement()));
//    options.AddPolicy(PolicyName.UPDATE_PROJECT_MEMBERSHIP, policy => policy.AddRequirements(new UpdateFieldValuesRequirement()));
//    options.AddPolicy(PolicyName.UPDATE_PROJECT_STATUS_POLICY, policy => policy.AddRequirements(new UpdateProjectStatusRequirement()));
//    options.FallbackPolicy = options.DefaultPolicy;
//});
builder.Logging.ClearProviders();
builder.Host.UseNLog();
builder.Services.AddHttpContextAccessor();

WebApplication app = builder.Build();

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors("CorsPolicy");
app.UseHttpsRedirection();
app.UseAuthentication();
//app.UseAuthorization();
app.MapControllers();
app.Run();