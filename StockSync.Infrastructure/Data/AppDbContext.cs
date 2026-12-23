using Microsoft.EntityFrameworkCore;
using StockSync.Domain.Entities;

namespace StockSync.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();

    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<User>(e =>
        {
            e.Property(x => x.Username).HasMaxLength(50);
            e.Property(x => x.Role).HasMaxLength(20);
            e.HasIndex(x => x.Username).IsUnique();
        });
    }
}
