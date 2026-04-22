using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Application.Interfaces;

public interface ISalesOrderService
{
    Task<IReadOnlyList<Client>> GetClientsAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Item>> GetItemsAsync(CancellationToken cancellationToken = default);
    Task<IReadOnlyList<SalesOrder>> GetOrdersAsync(CancellationToken cancellationToken = default);
    Task<SalesOrder?> GetOrderByIdAsync(int id, CancellationToken cancellationToken = default);
    Task<SalesOrder> SaveOrderAsync(SalesOrder order, CancellationToken cancellationToken = default);
}
