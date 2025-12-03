using ChatASP.Server.Data;
using Microsoft.EntityFrameworkCore;
using ChatASP.Server.Hubs;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddDbContext<ChatDbContext>(options =>
    options.UseSqlServer(builder.Configuration.GetConnectionString("DefaultConnection")));


// Add services to the container.

builder.Services.AddControllers();

builder.Services.AddOpenApi();

builder.Services.AddSignalR();
var app = builder.Build();

app.MapGet("/", () => "Chat server is running");

app.MapHub<chatHub>("/chatHub");
app.Run();


app.UseDefaultFiles(); 
app.MapStaticAssets();

// Configure the HTTP request pipeline.
if (app.Environment.IsDevelopment())
{
    app.MapOpenApi();
}

app.UseHttpsRedirection();

app.UseAuthorization();

app.MapControllers();

app.MapFallbackToFile("/index.html");

app.Run();
