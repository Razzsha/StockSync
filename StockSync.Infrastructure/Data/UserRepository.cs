using Microsoft.EntityFrameworkCore;
using StockSync.Application.Auth;
using StockSync.Domain.Entities;

namespace StockSync.Infrastructure.Data;

public class UserRepository(AppDbContext db) : IUserRepository
{
    public Task<User?> GetByUsernameAsync(string username) =>
        db.Users.FirstOrDefaultAsync(x => x.Username == username);

    public async Task AddAsync(User user)
    {
        db.Users.Add(user);
        await db.SaveChangesAsync();
    }
}
