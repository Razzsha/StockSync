using StockSync.Domain.Common;

namespace StockSync.Domain.Entities;

// ": BaseEntity" adds Id, Remarks, Status and the other common fields
public class UserGroup : BaseEntity
{
    public string Name { get; set; } = "";
}