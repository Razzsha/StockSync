using System;
using System.Collections.Generic;
using System.Text;

namespace StockSync.Application.Common
{
    // <T> means it works with any type: UserGroup, Branch, Item...
    public class PagedResult<T>
    {
        public List<T> Items { get; set; } = new();
        public int TotalCount { get; set; }
        public int PageNumber { get; set; }
        public int PageSize { get; set; }
    }
}
