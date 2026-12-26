using StockSync.Domain.Common;
using System;
using System.Collections.Generic;
using System.Linq.Expressions;
using System.Text;

namespace StockSync.Application.Common
{
    // T = any entity that inherits BaseEntity
    public interface IRepository<T> where T : BaseEntity
    {
        Task<T?> GetByIdAsync(int id);
        Task<bool> ExistsAsync(Expression<Func<T, bool>> condition);
        Task<PagedResult<T>> SearchAsync(PagedRequest request, Expression<Func<T, bool>>? filter = null);
        Task AddAsync(T entity);
        Task SaveAsync();
    }
}
