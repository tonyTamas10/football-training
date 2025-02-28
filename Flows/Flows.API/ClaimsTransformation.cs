using Flows.BLL.Context;
using Flows.Library.Enums;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authentication;
using System.Security.Claims;

namespace Flows.API
{

    public class ClaimsTransformation : IClaimsTransformation
    {
        #region Member
        private readonly BLContext _blContext;
        #endregion Member

        #region Constructor
        public ClaimsTransformation(BLContext blContext)
        {
            _blContext = blContext;
        }
        #endregion Constructor

        #region Method
        public async Task<ClaimsPrincipal> TransformAsync(ClaimsPrincipal principal)
        {
            ClaimsIdentity identity = (ClaimsIdentity)principal.Identity;
            if (!identity.IsAuthenticated)
            {
                return await Task.FromResult(principal);
            }
            
            string? username = identity.Name;
            if (username == null)
            {
                return await Task.FromResult(principal);
            }

            UserDTO? currentUser = _blContext.UsersBL.GetByUsername(username);
            if (currentUser == null)
            {
                return await Task.FromResult(principal);
            }

            Claim claim;
            if (currentUser.Role == Role.Administrator)
            {
                claim = new Claim(ClaimTypes.Role, Role.Administrator.ToString());
            }
            else if (currentUser.Role == Role.ProjectMember)
            {
                claim = new Claim(ClaimTypes.Role, Role.ProjectMember.ToString());
            }
            else
            {
                claim = new Claim(ClaimTypes.Role, Role.ProjectOwner.ToString());
            }
            identity.AddClaim(claim);            

            return await Task.FromResult(principal);
        }
        #endregion Method
    }
}