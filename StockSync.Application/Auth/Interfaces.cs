using StockSync.Domain.Entities;

namespace StockSync.Application.Auth;

public interface IUserRepository
{
    Task<User?> GetByUsernameAsync(string username);
    Task AddAsync(User user);
}

public interface IPasswordService
{
    string Hash(string password);
    bool Verify(User user, string password);
}

public interface ITokenService
{
    string Create(User user);
}
