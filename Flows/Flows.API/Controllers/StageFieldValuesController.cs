using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
    [Route("api/[controller]")]
    public class StageFieldValuesController : ControllerBase
    {
        #region Members
        private BLContext _context;
        #endregion Members

        #region Constructor
        public StageFieldValuesController(BLContext bLContext)
        {
            _context = bLContext;
        }
        #endregion Constructor

        #region Methods
        [HttpPost]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult AddStageFieldValue([FromBody] StageFieldValueDTO stageFieldValueDTO)
        {
            try
            {
                return Ok(_context.StageFieldValuesBL.Add(stageFieldValueDTO));
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [Route("{projectUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult GetFieldValuesByProjectUid([FromRoute] Guid projectUid)
        {
            try
            {
                return Ok(_context.StageFieldValuesBL.GetFieldValuesByProjectUid(projectUid));
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete]
        [Route("{projectUid}/{fieldUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult DeleteStageFieldValue([FromRoute] Guid projectUid, [FromRoute] Guid fieldUid)
        {
            try
            {
                _context.StageFieldValuesBL.Delete(projectUid, fieldUid);
                return Ok();
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPut]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult UpdateStageFieldValue([FromBody] StageFieldValueDTO stageFieldValueDTO)
        {
            try
            {
                _context.StageFieldValuesBL.Update(stageFieldValueDTO);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
        #endregion Methods
    }
}