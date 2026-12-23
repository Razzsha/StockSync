using System.ComponentModel.DataAnnotations;

namespace StockSync.Application.Auth;

public record LoginRequest([Required] string Username, [Required] string Password);

public record RegisterRequest(
    [Required, MaxLength(50)] string Username,
    [Required, MinLength(8)] string Password,
    [Required] string Role);

public record LoginResponse(string Token, string Username, string Role);
