using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Application.Interfaces;

public interface IOrderRepository
{
    Task<IReadOnlyList<SalesOrder>> GetAllAsync(CancellationToken cancellationToken = default);
    Task<SalesOrder?> GetByIdAsync(int id, CancellationToken cancellationToken = default);
    Task AddAsync(SalesOrder order, CancellationToken cancellationToken = default);
    Task UpdateAsync(SalesOrder order, CancellationToken cancellationToken = default);
    Task SaveChangesAsync(CancellationToken cancellationToken = default);
}
