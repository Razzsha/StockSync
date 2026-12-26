using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using Microsoft.OpenApi;
using StockSync.Application.Auth;
using StockSync.Domain.Entities;
using StockSync.Infrastructure;

var builder = WebApplication.CreateBuilder(args);
var config = builder.Configuration;

// ---------- 1. Register services ----------
builder.Services.AddControllers();           // our API controllers
builder.Services.AddInfrastructure(config);  // database, repositories, JWT service

// Swagger: builds a test page for the API
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    // describes how our API is secured
    options.AddSecurityDefinition("bearer", new OpenApiSecurityScheme
    {
        Type = SecuritySchemeType.Http,
        Scheme = "bearer",
        BearerFormat = "JWT",
        Description = "Paste your token here"
    });
    // sends the token with requests from Swagger
    options.AddSecurityRequirement(document => new OpenApiSecurityRequirement
    {
        [new OpenApiSecuritySchemeReference("bearer", document)] = []
    });
});

// JWT: how the API checks a token
builder.Services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
    .AddJwtBearer(o => o.TokenValidationParameters = new TokenValidationParameters
    {
        ValidIssuer = config["Jwt:Issuer"],
        ValidAudience = config["Jwt:Audience"],
        IssuerSigningKey = new SymmetricSecurityKey(
            Encoding.UTF8.GetBytes(config["Jwt:Key"]!))
    });
builder.Services.AddAuthorization();

// CORS: allows Angular to call the API
builder.Services.AddCors(o => o.AddDefaultPolicy(p =>
    p.WithOrigins("http://localhost:4200").AllowAnyHeader().AllowAnyMethod()));

var app = builder.Build();

// ---------- 2. Create the first admin ----------
if (!Microsoft.EntityFrameworkCore.EF.IsDesignTime)
{
    using var scope = app.Services.CreateScope();
    var auth = scope.ServiceProvider.GetRequiredService<AuthService>();
    var password = config["SeedAdmin:Password"];
    if (!string.IsNullOrEmpty(password))
        await auth.RegisterAsync(new RegisterRequest("admin", password, Roles.Admin));
}

// ---------- 3. Request pipeline (order matters) ----------
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}
else
{
    app.UseHttpsRedirection();
}


app.UseCors();
app.UseAuthentication();  // who are you?
app.UseAuthorization();   // are you allowed?
app.MapControllers();
app.Run();