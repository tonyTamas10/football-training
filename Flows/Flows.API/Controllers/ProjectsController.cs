using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Produces("application/json")]
    public class ProjectsController : ControllerBase
    {
        #region Members
        private readonly BLContext _blContext;
        #endregion Members

        #region Constructor
        public ProjectsController(BLContext bLContext)
        {
            _blContext = bLContext;
        }
        #endregion Constructor

        #region Methods
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public IActionResult GetAll()
        {
            try
            {
                return Ok(_blContext.ProjectsBL.GetAll());
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Route("GetProjectStatusCount")]
        public IActionResult GetProjectStatusCount()
        {
            try
            {
                return Ok(_blContext.ProjectsBL.GetProjectStatusCount());
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpGet]
        [Route("{projectUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public IActionResult GetProject([FromRoute] Guid projectUid)
        {
            try
            {
                return Ok(_blContext.ProjectsBL.GetById(projectUid));
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpGet]
        [Route("user/{userUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public IActionResult GetProjectsByUserUid([FromRoute] Guid userUid)
        {
            try
            {
                return Ok(_blContext.ProjectsBL.GetProjectsByUserUid(userUid));
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpGet]
        [Route("GetProjectsPerStage")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetProjectCountByStage()
        {
            try
             {
                 return Ok(_blContext.ProjectsBL.GetProjectCountByStage());
             }
             catch (Exception e)
             {
                 return BadRequest(e.Message);
             }
        }

        [HttpGet]
        [Route("EditProject/{projectUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        [Authorize(Policy = PolicyName.GET_PROJECT_MEMBERSHIP)]
        public IActionResult GetEditProjectData([FromRoute] Guid projectUid)
        {
            try
            {
                return Ok(_blContext.ProjectsBL.GetEditProjectData(projectUid));
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPost]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER)]
        public IActionResult Add([FromBody] ProjectDTO projectDTO)
        {
            try
            {
                _blContext.ProjectsBL.Add(projectDTO);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Update([FromBody] ProjectDTO projectDTO)
        {
            try
            {
                _blContext.ProjectsBL.Update(projectDTO);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPut]
        [Route("UpdateProjectAndFieldValues")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        [Authorize(Policy = PolicyName.UPDATE_PROJECT_MEMBERSHIP)]
        public IActionResult UpdateProjectAndFieldValues([FromBody] ProjectAndFieldValuesDTO projectAndFieldValues)
        {
            try
            {
                _blContext.ProjectsBL.UpdateProjectAndFieldValues(projectAndFieldValues);
                return Ok();
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpPost]
        [Route("UpdateProjectStatus")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        [Authorize(Policy = PolicyName.UPDATE_PROJECT_STATUS_POLICY)]
        public IActionResult UpdateProjectStatus([FromBody] ProjectStatusShallowDTO projectStatusShallow)
        {
            try
            {
                return Ok(_blContext.ProjectsBL.UpdateProjectStatus(projectStatusShallow));
            }
            catch (Exception e)
            {
                return BadRequest(e.Message);
            }
        }

        [HttpDelete]
        [Route("{projectUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public ActionResult Delete([FromRoute] Guid projectUid)
        {
            try
            {
                _blContext.ProjectsBL.Delete(projectUid);
                return Ok();
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }

        [HttpPost]
        [Route("DeleteProjects")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult DeleteBulkProjects([FromBody] List<Guid> projectUids)
        {
            try
            {
                _blContext.ProjectsBL.DeleteBulkProjects(projectUids);
                return Ok();
            }
            catch (Exception e)
            {
                return NotFound(e.Message);
            }
        }
        #endregion Methods
    }
}