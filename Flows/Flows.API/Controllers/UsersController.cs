using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [Route("api/[controller]")]
    public class UsersController : ControllerBase
    {
        #region Members
        private BLContext _blContext;
        #endregion Members

        #region Constructor
        public UsersController(BLContext blContext)
        {
            _blContext = blContext;
        }
        #endregion Constructor

        #region Methods
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER)]   
        public IActionResult GetAll()
        {
            try
            {
                return Ok(_blContext.UsersBL.GetAll());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [Route("{userUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER)]
        public IActionResult GetUser([FromRoute] Guid userUid)
        {
            try
            {
                return Ok(_blContext.UsersBL.GetById(userUid));
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpGet]
        [Route("GetCurrentUser")]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public IActionResult GetCurrentUser()
        {
            try
            {
                return Ok(_blContext.UsersBL.GetCurrentUser());
            }
            catch (Exception ex)
            {
                return Unauthorized(ex.Message);
            }
        }

        [HttpGet]
        [Route("GetUsersPerRole")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetUsersPerRole()
        {
            try
            {
                return Ok(_blContext.UsersBL.GetUsersPerRole());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [Route("OwnersAndMembers")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER)]
        public IActionResult GetOwnersAndMembers()
        {
            try
            {
                return Ok(_blContext.UsersBL.GetOwnersAndMembers());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult AddUser([FromBody] UserDTO user)
        {
            try
            {
                _blContext.UsersBL.Add(user);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult UpdateUser([FromBody] UserDTO user)
        {
            try
            {
                _blContext.UsersBL.Update(user);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete]
        [Route("{userUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult DeleteUser([FromRoute] Guid userUid)
        {
            try
            {
                _blContext.UsersBL.Delete(userUid);
                return Ok();
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPost]
        [Route("DeleteUsers")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult DeleteBulkUsers([FromBody] List<Guid> userUids)
        {
            try
            {
                _blContext.UsersBL.BulkDelete(userUids);
                return Ok();
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }
        #endregion Methods
    }
}