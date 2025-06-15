using Flows.BLL.Context;
using Microsoft.AspNetCore.Mvc;

namespace Flows.API.Controllers
{
    [ApiController]
    [Route("api/PlayerTrainingResults")]
    public class PlayerTrainingResultsController : ControllerBase
    {
        private readonly BLContext _blContext;

        public PlayerTrainingResultsController(BLContext blContext)
        {
            _blContext = blContext;
        }

        [HttpGet]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetTodayTrainings()
        {
            try
            {
                var results = _blContext.PlayerTrainingResultsBL.GetTodayTrainings();
                return Ok(results);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetByTrainingUid/{trainingUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetByTrainingUid([FromRoute] Guid trainingUid)
        {
            try
            {
                var results = _blContext.PlayerTrainingResultsBL.GetByTrainingUid(trainingUid);
                return Ok(results);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("GetByPlayerUid/{playerUid}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public IActionResult GetByPlayerUid([FromRoute] Guid playerUid)
        {
            try
            {
                var results = _blContext.PlayerTrainingResultsBL.GetByPlayerUid(playerUid);
                return Ok(results);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

        [HttpGet("MetricClusters/{metricKey}")]
        [ProducesResponseType(StatusCodes.Status200OK)]
        [ProducesResponseType(StatusCodes.Status400BadRequest)]
        public async Task<IActionResult> GetMetricClusters(string metricKey)
        {
            try
            {
                var list = await _blContext.PlayerTrainingResultsBL.GetTrajectoryClustersAsync(metricKey);
                return Ok(list);
            }
            catch (Exception ex)
            {
                return BadRequest(ex.Message);
            }
        }

    }
}
