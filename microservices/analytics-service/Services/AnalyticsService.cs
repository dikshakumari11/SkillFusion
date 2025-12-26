using AnalyticsService.Models;
using MySql.Data.MySqlClient;

namespace AnalyticsService.Services;

public class AnalyticsService
{
    private readonly string _connectionString;
    private readonly LearningScoreCalculator _scoreCalculator;

    public AnalyticsService(string connectionString)
    {
        _connectionString = connectionString;
        _scoreCalculator = new LearningScoreCalculator(connectionString);
    }

    public async Task<UserAnalytics> GetUserAnalytics(long userId)
    {
        using var connection = new MySqlConnection(_connectionString);
        await connection.OpenAsync();

        var cmd = new MySqlCommand(@"
            SELECT 
                u.id, u.name, u.total_sessions, u.rating,
                (SELECT COUNT(*) FROM sessions WHERE (teacher_id = u.id OR learner_id = u.id) AND status = 'COMPLETED') as completed,
                (SELECT COALESCE(SUM(points), 0) FROM rewards WHERE user_id = u.id) as total_points,
                (SELECT COALESCE(MAX(level), 1) FROM rewards WHERE user_id = u.id) as level
            FROM users u
            WHERE u.id = @userId
        ", connection);
        cmd.Parameters.AddWithValue("@userId", userId);

        UserAnalytics analytics = new UserAnalytics();
        
        using (var reader = await cmd.ExecuteReaderAsync())
        {
            if (await reader.ReadAsync())
            {
                analytics.UserId = reader.GetInt64("id");
                analytics.Name = reader.GetString("name");
                analytics.TotalSessions = reader.GetInt32("total_sessions");
                analytics.CompletedSessions = reader.GetInt32("completed");
                analytics.AverageRating = reader.GetDouble("rating");
                analytics.TotalPoints = reader.GetInt32("total_points");
                analytics.Level = reader.GetInt32("level");
                analytics.CompletionRate = analytics.TotalSessions > 0 
                    ? (double)analytics.CompletedSessions / analytics.TotalSessions * 100 
                    : 0;
            }
        }

        return analytics;
    }

    public async Task<LearningScore> GetLearningScore(long userId)
    {
        return await _scoreCalculator.CalculateScore(userId);
    }
}
