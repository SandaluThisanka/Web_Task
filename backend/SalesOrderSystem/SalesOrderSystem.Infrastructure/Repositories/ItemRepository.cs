using Microsoft.EntityFrameworkCore;
using SalesOrderSystem.Application.Interfaces;
using SalesOrderSystem.Domain.Entities;
using SalesOrderSystem.Infrastructure.Data;

namespace SalesOrderSystem.Infrastructure.Repositories;

public class ItemRepository : IItemRepository
{
    private readonly SalesOrderDbContext _dbContext;

    public ItemRepository(SalesOrderDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<Item>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.Items
            .AsNoTracking()
            .OrderBy(x => x.ItemCode)
            .ToListAsync(cancellationToken);
    }
}
