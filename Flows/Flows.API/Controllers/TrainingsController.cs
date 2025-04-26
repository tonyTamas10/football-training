using Flows.BLL.Context;
using Flows.DAL.Models;
using Flows.Library.Models;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [ApiController]
    [Route("api/Trainings")]
    public class TrainingsController : ControllerBase
    {
        private readonly BLContext _blContext;

        public TrainingsController(BLContext blContext)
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
                var trainings = _blContext.TrainingsBL.GetAll();
                return Ok(trainings);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("{trainingGuid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult GetById([FromRoute] Guid trainingGuid)
        {
            try
            {
                var training = _blContext.TrainingsBL.GetById(trainingGuid);
                return Ok(training);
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
        public IActionResult Add([FromBody] TrainingDTO training)
        {
            try
            {
                _blContext.TrainingsBL.Add(training);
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
        public IActionResult Update([FromBody] TrainingDTO training)
        {
            try
            {
                _blContext.TrainingsBL.Update(training);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpDelete("{trainingGuid}")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status404NotFound)]
        public IActionResult Delete([FromRoute] Guid trainingGuid)
        {
            try
            {
                _blContext.TrainingsBL.Delete(trainingGuid);
                return Ok();
            }
            catch (KeyNotFoundException ex)
            {
                return NotFound(ex.Message);
            }
        }

        [HttpPost("DeleteTrainings")]
        [Consumes("application/json")]
        [ProducesResponseType(StatusCodes.Status204NoContent)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult BulkDelete([FromBody] List<Guid> trainingGuids)
        {
            try
            {
                _blContext.TrainingsBL.BulkDelete(trainingGuids);
                return Ok();
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }
    }
}
