using StockSync.Domain.Entities;

namespace StockSync.Application.Auth;

public class AuthService(IUserRepository users, IPasswordService passwords, ITokenService tokens)
{
    public async Task<LoginResponse?> LoginAsync(LoginRequest request)
    {
        var user = await users.GetByUsernameAsync(request.Username);
        if (user is null || !user.IsActive || !passwords.Verify(user, request.Password))
            return null;

        return new LoginResponse(tokens.Create(user), user.Username, user.Role);
    }

    public async Task<bool> RegisterAsync(RegisterRequest request)
    {
        if (request.Role != Roles.Admin && request.Role != Roles.Staff) return false;
        if (await users.GetByUsernameAsync(request.Username) is not null) return false;

        await users.AddAsync(new User
        {
            Username = request.Username,
            PasswordHash = passwords.Hash(request.Password),
            Role = request.Role
        });
        return true;
    }
}
