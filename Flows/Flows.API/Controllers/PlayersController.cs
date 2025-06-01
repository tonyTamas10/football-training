using Flows.BLL.Context;
using Flows.Library.Models;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [ApiController]
    [Route("api/Players")]
    public class PlayersController : ControllerBase
    {
        private readonly BLContext _blContext;

        public PlayersController(BLContext blContext)
        {
            _blContext = blContext;
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetAll()
        {
            try
            {
                var players = _blContext.PlayersBL.GetAll();
                return Ok(players);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{playerGuid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult GetById([FromRoute] Guid playerGuid)
        {
            try
            {
                var player = _blContext.PlayersBL.GetById(playerGuid);
                return Ok(player);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpGet("EditPlayer/{playerGuid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult GetEditPlayer([FromRoute] Guid playerGuid)
        {
            try
            {
                var player = _blContext.PlayersBL.GetById(playerGuid);
                return Ok(player);
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPost]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status201Created)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult Add([FromBody] PlayerDTO player)
        {
            try
            {
                _blContext.PlayersBL.Add(player);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPut]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult Update([FromBody] PlayerDTO player)
        {
            try
            {
                _blContext.PlayersBL.Update(player);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{playerGuid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult Delete([FromRoute] Guid playerGuid)
        {
            try
            {
                _blContext.PlayersBL.Delete(playerGuid);
                return Ok();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPost("DeletePlayers")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult BulkDelete([FromBody] List<Guid> playerGuids)
        {
            try
            {
                _blContext.PlayersBL.BulkDelete(playerGuids);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpPost("AssignToTraining")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult AssignToTraining([FromBody] PlayersTrainingDTO playersTrainingDTO)
        {
            try
            {
                _blContext.PlayersBL.SendToTraining(playersTrainingDTO);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
