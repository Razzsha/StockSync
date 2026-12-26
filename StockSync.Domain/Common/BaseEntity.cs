using System;
using System.Collections.Generic;
using System.Text;

namespace StockSync.Domain.Common;

public abstract class BaseEntity
{
    public int Id { get; set; }
    public string? Remarks { get; set; }
    public RecordStatus Status { get; set; } = RecordStatus.Pending;
    public bool IsDeleted { get; set; }


    public int? CreatedBy { get; set; }
    public DateTime CreatedAt { get; set; } = DateTime.UtcNow;
    public int? UpdatedBy { get; set; } 
    public DateTime UpdatedAt { get; set; }
    public int? ApprovedBy { get; set; }
}
