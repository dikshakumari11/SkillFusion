using AnalyticsService.Services;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

// Add CORS
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
    {
        policy.WithOrigins(builder.Configuration["Cors:AllowedOrigins"]?.Split(',') ?? new[] { "http://localhost:3000" })
              .AllowAnyMethod()
              .AllowAnyHeader();
    });
});

// Register Analytics Service
var connectionString = builder.Configuration.GetConnectionString("MySQL") 
    ?? "Server=localhost;Database=skillfusion;User=root;Password=root;";
builder.Services.AddSingleton(new AnalyticsService.Services.AnalyticsService(connectionString));

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseCors();
app.UseAuthorization();
app.MapControllers();

app.Run();

Console.WriteLine("🚀 Analytics Service running on http://localhost:5000");
