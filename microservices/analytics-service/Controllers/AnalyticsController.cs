using Microsoft.AspNetCore.Mvc;
using AnalyticsService.Models;
using AnalyticsService.Services;

namespace AnalyticsService.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnalyticsController : ControllerBase
{
    private readonly Services.AnalyticsService _analyticsService;

    public AnalyticsController(Services.AnalyticsService analyticsService)
    {
        _analyticsService = analyticsService;
    }

    [HttpGet("user/{userId}")]
    public async Task<ActionResult<UserAnalytics>> GetUserAnalytics(long userId)
    {
        try
        {
            var analytics = await _analyticsService.GetUserAnalytics(userId);
            return Ok(analytics);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("learning-score/{userId}")]
    public async Task<ActionResult<LearningScore>> GetLearningScore(long userId)
    {
        try
        {
            var score = await _analyticsService.GetLearningScore(userId);
            return Ok(score);
        }
        catch (Exception ex)
        {
            return BadRequest(new { error = ex.Message });
        }
    }

    [HttpGet("health")]
    public IActionResult Health()
    {
        return Ok(new { status = "OK", service = "Analytics Microservice" });
    }
}
