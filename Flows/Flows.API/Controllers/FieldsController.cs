using Flows.BLL.Context;
using Flows.Library.Constants;
using Flows.Library.Models;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class FieldsController : ControllerBase
    {
        #region Members
        private readonly BLContext _blContext;
        #endregion Members

        #region Constructor
        public FieldsController(BLContext blContext)
        {
            _blContext = blContext;
        }
        #endregion Constructor
        
        #region Methods
        [HttpPost]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Add([FromBody] FieldDTO fieldDTO)
        {
            try
            {
                _blContext.FieldsBL.Add(fieldDTO);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public ActionResult<IEnumerable<FieldDTO>> GetAll()
        {
            try
            {
                return Ok(_blContext.FieldsBL.GetAll());
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet]
        [Route("{fieldUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        [Authorize(Policy = PolicyName.ADMIN_OWNER_MEMBER)]
        public ActionResult<FieldDTO> GetById([FromRoute] Guid fieldUid)
        {
            try
            {
                return Ok(_blContext.FieldsBL.GetById(fieldUid));
            }
            catch (Exception ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPut]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Update([FromBody] FieldDTO fieldDTO)
        {
            try
            {
                _blContext.FieldsBL.Update(fieldDTO);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete]
        [Route("{fieldUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult Delete([FromRoute] Guid fieldUid)
        {
            try
            {
                _blContext.FieldsBL.Delete(fieldUid);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost]
        [Route("DeleteFields")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        [Authorize(Policy = PolicyName.ADMIN)]
        public IActionResult DeleteBulkFields([FromBody] List<Guid> fieldsUids)
        {
            try
            {
                _blContext.FieldsBL.DeleteBulkFields(fieldsUids);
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