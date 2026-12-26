using Microsoft.EntityFrameworkCore;
using StockSync.Domain.Entities;

namespace StockSync.Infrastructure.Data;

public class AppDbContext(DbContextOptions<AppDbContext> options) : DbContext(options)
{
    // each DbSet = one table
    public DbSet<User> Users => Set<User>();
    public DbSet<UserGroup> UserGroups => Set<UserGroup>();

    // rules for the columns
    protected override void OnModelCreating(ModelBuilder builder)
    {
        builder.Entity<User>(e =>
        {
            e.Property(x => x.Username).HasMaxLength(50);
            e.Property(x => x.Role).HasMaxLength(20);
            e.HasIndex(x => x.Username).IsUnique();
        });

        builder.Entity<UserGroup>(e =>
        {
            e.Property(x => x.Name).HasMaxLength(100);
            e.Property(x => x.Remarks).HasMaxLength(500);
            // no duplicate names among records that aren't deleted
            e.HasIndex(x => x.Name).IsUnique().HasFilter("[IsDeleted] = 0");
        });
    }
}