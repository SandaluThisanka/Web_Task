using Microsoft.EntityFrameworkCore;
using SalesOrderSystem.Application.Interfaces;
using SalesOrderSystem.Domain.Entities;
using SalesOrderSystem.Infrastructure.Data;

namespace SalesOrderSystem.Infrastructure.Repositories;

public class OrderRepository : IOrderRepository
{
    private readonly SalesOrderDbContext _dbContext;

    public OrderRepository(SalesOrderDbContext dbContext)
    {
        _dbContext = dbContext;
    }

    public async Task<IReadOnlyList<SalesOrder>> GetAllAsync(CancellationToken cancellationToken = default)
    {
        return await _dbContext.SalesOrders
            .AsNoTracking()
            .Include(x => x.Lines)
            .OrderByDescending(x => x.Id)
            .ToListAsync(cancellationToken);
    }

    public async Task<SalesOrder?> GetByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _dbContext.SalesOrders
            .Include(x => x.Lines)
            .FirstOrDefaultAsync(x => x.Id == id, cancellationToken);
    }

    public async Task AddAsync(SalesOrder order, CancellationToken cancellationToken = default)
    {
        await _dbContext.SalesOrders.AddAsync(order, cancellationToken);
    }

    public Task UpdateAsync(SalesOrder order, CancellationToken cancellationToken = default)
    {
        _dbContext.SalesOrders.Update(order);
        return Task.CompletedTask;
    }

    public async Task SaveChangesAsync(CancellationToken cancellationToken = default)
    {
        await _dbContext.SaveChangesAsync(cancellationToken);
    }
}
