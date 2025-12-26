namespace AnalyticsService.Models;

public class UserAnalytics
{
    public long UserId { get; set; }
    public string Name { get; set; } = string.Empty;
    public int TotalSessions { get; set; }
    public int CompletedSessions { get; set; }
    public double AverageRating { get; set; }
    public int TotalPoints { get; set; }
    public int Level { get; set; }
    public double CompletionRate { get; set; }
    public List<string> TopSkills { get; set; } = new();
}

public class SessionAnalytics
{
    public long SessionId { get; set; }
    public string SkillName { get; set; } = string.Empty;
    public DateTime ScheduledTime { get; set; }
    public string Status { get; set; } = string.Empty;
    public int Duration { get; set; }
    public bool FeedbackGiven { get; set; }
}

public class LearningScore
{
    public long UserId { get; set; }
    public double OverallScore { get; set; }
    public double LearningRate { get; set; }
    public double TeachingRate { get; set; }
    public double EngagementScore { get; set; }
    public string PerformanceTier { get; set; } = string.Empty;
    public List<SkillProgress> SkillsProgress { get; set; } = new();
}

public class SkillProgress
{
    public string SkillName { get; set; } = string.Empty;
    public int SessionsCompleted { get; set; }
    public double AverageRating { get; set; }
    public double Proficiency { get; set; }
}
