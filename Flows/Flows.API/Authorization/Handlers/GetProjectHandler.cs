using Flows.API.Authorization.Requirements;
using Flows.BLL.Context;
using Microsoft.AspNetCore.Authorization;

namespace Flows.API.Authorization.Handlers
{
    public class GetProjectHandler : AuthorizationHandler<GetProjectRequirement>
    {
        #region Member
        private readonly BLContext _bLContext;
        #endregion Member

        #region Constructor
        public GetProjectHandler(BLContext bLContext)
        {
            _bLContext = bLContext;
        }
        #endregion Cosntructor

        #region Method
        protected override Task HandleRequirementAsync(AuthorizationHandlerContext context, GetProjectRequirement requirement)
        {   
            return Task.CompletedTask;
        }
        #endregion Method
    }
}