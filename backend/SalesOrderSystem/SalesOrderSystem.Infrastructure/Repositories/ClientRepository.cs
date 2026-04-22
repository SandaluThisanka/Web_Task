using Microsoft.EntityFrameworkCore;
using SalesOrderSystem.Application.Interfaces;
using SalesOrderSystem.Domain.Entities;
using SalesOrderSystem.Infrastructure.Data;

namespace SalesOrderSystem.Infrastructure.Repositories;

public class ClientRepository : IClientRepository
{
    private readonly SalesOrderDbContext _dbContext;

    public ClientRepository(SalesOrderDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Client>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.Clients
            .AsNoTracking()
            .OrderBy(x => x.Name)
            .ToListAsync(cancellationToken);
    }
}
