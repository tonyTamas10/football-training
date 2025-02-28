using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class StagesController : ControllerBase
    {
        #region Members
        private BLContext _blContext;
        #endregion Members

        #region Constructor
        public StagesController(BLContext blContext)
        {
            _blContext = blContext;
        }
        #endregion Constructor

        #region Methods
        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Produces("application/json")]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public ActionResult<IEnumerable<StageDTO>> GetAll()
        {
            try
            {
                return Ok(_blContext.StagesBL.GetAll());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Consumes("application/json")]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Add([FromBody] StageDTO stageDto)
        {
            try
            {
                _blContext.StagesBL.Add(stageDto);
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
        [Consumes("application/json")]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Update([FromBody] StageDTO stageDto)
        {
            try
            {
                _blContext.StagesBL.Update(stageDto);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut]
        [Route("UpdateStages")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Consumes("application/json")]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult BulkUpdate([FromBody] List<StageDTO> stageDTOs)
        {
            try
            {
                _blContext.StagesBL.BulkUpdate(stageDTOs);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Consumes("application/json")]
        [Route("{stageUid}")]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Delete([FromRoute] Guid stageUid)
        {
            try
            {
                _blContext.StagesBL.Delete(stageUid);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        [Route("DeleteStages")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult BulkDelete([FromBody] List<Guid> stageUids)
        {
            try
            {
                _blContext.StagesBL.BulkDelete(stageUids);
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