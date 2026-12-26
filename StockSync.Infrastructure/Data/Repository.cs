using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using StockSync.Application.Common;
using StockSync.Domain.Common;

namespace StockSync.Infrastructure.Data;

public class Repository<T>(AppDbContext db) : IRepository<T> where T : BaseEntity
{
    // every query skips deleted records
    private IQueryable<T> Records => db.Set<T>().Where(x => !x.IsDeleted);

    public Task<T?> GetByIdAsync(int id) =>
        Records.FirstOrDefaultAsync(x => x.Id == id);

    public Task<bool> ExistsAsync(Expression<Func<T, bool>> condition) =>
        Records.AnyAsync(condition);

    public async Task<PagedResult<T>> SearchAsync(
        PagedRequest request, Expression<Func<T, bool>>? filter = null)
    {
        var page = Math.Max(request.PageNumber, 1);
        var size = Math.Clamp(request.PageSize, 1, 100);

        var query = Records;
        if (request.Status is not null) query = query.Where(x => x.Status == request.Status);
        if (filter is not null) query = query.Where(filter);

        return new PagedResult<T>
        {
            TotalCount = await query.CountAsync(),
            Items = await query.OrderByDescending(x => x.Id)   // newest first
                               .Skip((page - 1) * size)
                               .Take(size)
                               .ToListAsync(),
            PageNumber = page,
            PageSize = size
        };
    }

    public async Task AddAsync(T entity) => await db.Set<T>().AddAsync(entity);

    public Task SaveAsync() => db.SaveChangesAsync();
}