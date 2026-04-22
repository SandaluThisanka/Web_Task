using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Application.Interfaces;

public interface IClientRepository
{
    Task<IReadOnlyList<Client>> GetAllAsync(CancellationToken cancellationToken = default);
}
