using AnalyticsService.Models;
using MySql.Data.MySqlClient;

namespace AnalyticsService.Services;

public class LearningScoreCalculator
{
    private readonly string _connectionString;

    public LearningScoreCalculator(string connectionString)
    {
        _connectionString = connectionString;
    }

    public async Task<LearningScore> CalculateScore(long userId)
    {
        var score = new LearningScore { UserId = userId };

        using var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync();

        // Get user sessions data
        var sessionStatsCmd = new MySqlCommand(@"
            SELECT 
                COUNT(*) as total_sessions,
                SUM(CASE WHEN status = 'COMPLETED' THEN 1 ELSE 0 END) as completed_sessions,
                SUM(CASE WHEN teacher_id = @userId THEN 1 ELSE 0 END) as teaching_sessions,
                SUM(CASE WHEN learner_id = @userId THEN 1 ELSE 0 END) as learning_sessions
            FROM sessions
            WHERE teacher_id = @userId OR learner_id = @userId
        ", connection);
        sessionStatsCmd.Parameters.AddWithValue("@userId", userId);

        int totalSessions = 0, completedSessions = 0, teachingSessions = 0, learningSessions = 0;
        
        using (var reader = await sessionStatsCmd.ExecuteReaderAsync())
        {
            if (await reader.ReadAsync())
            {
                totalSessions = reader.GetInt32("total_sessions");
                completedSessions = reader.GetInt32("completed_sessions");
                teachingSessions = reader.GetInt32("teaching_sessions");
                learningSessions = reader.GetInt32("learning_sessions");
            }
        }

        // Get average rating
        var ratingCmd = new MySqlCommand(@"
            SELECT COALESCE(AVG(rating), 0) as avg_rating
            FROM feedback
            WHERE target_user_id = @userId
        ", connection);
        ratingCmd.Parameters.AddWithValue("@userId", userId);
        var avgRating = Convert.ToDouble(await ratingCmd.ExecuteScalarAsync());

        // Get total points
        var pointsCmd = new MySqlCommand(@"
            SELECT COALESCE(SUM(points), 0) as total_points
            FROM rewards
            WHERE user_id = @userId
        ", connection);
        pointsCmd.Parameters.AddWithValue("@userId", userId);
        var totalPoints = Convert.ToInt32(await pointsCmd.ExecuteScalarAsync());

        // Calculate scores
        score.LearningRate = completedSessions > 0 
            ? (double)learningSessions / completedSessions * 100 
            : 0;
        
        score.TeachingRate = completedSessions > 0 
            ? (double)teachingSessions / completedSessions * 100 
            : 0;

        // Engagement score based on completion rate
        double completionRate = totalSessions > 0 
            ? (double)completedSessions / totalSessions * 100 
            : 0;
        score.EngagementScore = completionRate;

        // Overall score calculation
        score.OverallScore = (
            (avgRating / 5.0 * 30) +  // 30% from ratings
            (completionRate) +  // 30% from completion
            (Math.Min(totalPoints, 1000) / 10)  // 40% from points (capped at 1000)
        );

        // Determine performance tier
        score.PerformanceTier = score.OverallScore switch
        {
            >= 80 => "Elite",
            >= 60 => "Advanced",
            >= 40 => "Intermediate",
            >= 20 => "Beginner",
            _ => "Novice"
        };

        return score;
    }
}
