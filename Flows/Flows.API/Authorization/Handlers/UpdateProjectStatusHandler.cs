using Flows.API.Authorization.Requirements;
using Flows.BLL.Context;
using Microsoft.AspNetCore.Authorization;

namespace Flows.API.Authorization.Handlers
{
    public class UpdateProjectStatusHandler : AuthorizationHandler<UpdateProjectStatusRequirement>
    {
        #region Member
        private readonly BLContext _bLContext;
        #endregion Member

        #region Constructor
        public UpdateProjectStatusHandler(BLContext bLContext)
        {
            _bLContext = bLContext;
        }
        #endregion Constructor

        #region Method
        protected override async Task HandleRequirementAsync(AuthorizationHandlerContext context, UpdateProjectStatusRequirement requirement)
        {
            HttpContext httpContext = _bLContext.HttpContextAccessor.HttpContext;
            httpContext.Request.EnableBuffering();

            if (await _bLContext.UsersBL.IsCurrentUserAuthorizedForProjectStatusChange())
            {
                context.Succeed(requirement);
            }
            else
            {
                context.Fail();
            }
        }
        #endregion Method
    }
}