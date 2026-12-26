using StockSync.Domain.Common;
using System;
using System.Collections.Generic;
using System.Text;

namespace StockSync.Application.Common;

public class PagedRequest
{
    public int PageNumber { get; set; } = 1;
    public int PageSize { get; set; } = 10;
    public string? Search { get; set; } 
    public RecordStatus? Status { get; set; }
}
