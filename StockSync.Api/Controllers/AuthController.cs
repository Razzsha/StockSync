using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using StockSync.Application.Auth;
using StockSync.Domain.Entities;

namespace StockSync.Api.Controllers;

[ApiController]
[Route("api/auth")]
public class AuthController(AuthService auth) : ControllerBase
{
    [HttpPost("login")]
    public async Task<IActionResult> Login(LoginRequest request)
    {
        var result = await auth.LoginAsync(request);
        return result is null ? Unauthorized("Invalid username or password") : Ok(result);
    }

    [Authorize(Roles = Roles.Admin)]
    [HttpPost("register")]
    public async Task<IActionResult> Register(RegisterRequest request) =>
        await auth.RegisterAsync(request)
            ? Ok()
            : BadRequest("Username taken or role invalid");
}
