using Microsoft.EntityFrameworkCore;
using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Infrastructure.Data;

public static class DbSeeder
{
    public static async Task SeedAsync(SalesOrderDbContext dbContext, CancellationToken cancellationToken = default)
    {
        await dbContext.Database.EnsureCreatedAsync(cancellationToken);

        if (!await dbContext.Clients.AnyAsync(cancellationToken))
        {
            dbContext.Clients.AddRange(
                new Client
                {
                    Name = "ABC Traders",
                    Address1 = "12 Main Street",
                    Address2 = "Industrial Zone",
                    Address3 = "Building A",
                    Suburb = "Colombo",
                    State = "Western",
                    PostCode = "10010"
                },
                new Client
                {
                    Name = "Sunrise Stores",
                    Address1 = "45 Market Road",
                    Address2 = "Floor 2",
                    Address3 = "Unit 12",
                    Suburb = "Kandy",
                    State = "Central",
                    PostCode = "20000"
                },
                new Client
                {
                    Name = "Blue Wave Retail",
                    Address1 = "88 Lake Drive",
                    Address2 = "Block C",
                    Address3 = "",
                    Suburb = "Galle",
                    State = "Southern",
                    PostCode = "80000"
                }
            );
        }

        if (!await dbContext.Items.AnyAsync(cancellationToken))
        {
            dbContext.Items.AddRange(
                new Item { ItemCode = "ITM-001", Description = "Wireless Mouse", UnitPrice = 2500m },
                new Item { ItemCode = "ITM-002", Description = "Mechanical Keyboard", UnitPrice = 8900m },
                new Item { ItemCode = "ITM-003", Description = "27 inch Monitor", UnitPrice = 45500m },
                new Item { ItemCode = "ITM-004", Description = "USB-C Dock", UnitPrice = 13200m },
                new Item { ItemCode = "ITM-005", Description = "External SSD 1TB", UnitPrice = 28900m }
            );
        }

        await dbContext.SaveChangesAsync(cancellationToken);
    }
}
