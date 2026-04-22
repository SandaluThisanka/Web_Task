using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Application.Interfaces;

public interface IItemRepository
{
    Task<IReadOnlyList<Item>> GetAllAsync(CancellationToken cancellationToken = default);
}
