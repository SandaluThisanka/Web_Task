using SalesOrderSystem.Application.Interfaces;
using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.Application.Services;

public class SalesOrderService : ISalesOrderService
{
    private readonly IClientRepository _clientRepository;
    private readonly IItemRepository _itemRepository;
    private readonly IOrderRepository _orderRepository;

    public SalesOrderService(
        IClientRepository clientRepository,
        IItemRepository itemRepository,
        IOrderRepository orderRepository)
    {
        _clientRepository = clientRepository;
        _itemRepository = itemRepository;
        _orderRepository = orderRepository;
    }

    public async Task<IReadOnlyList<Client>> GetClientsAsync(CancellationToken cancellationToken = default)
    {
        return await _clientRepository.GetAllAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Item>> GetItemsAsync(CancellationToken cancellationToken = default)
    {
        return await _itemRepository.GetAllAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<SalesOrder>> GetOrdersAsync(CancellationToken cancellationToken = default)
    {
        return await _orderRepository.GetAllAsync(cancellationToken);
    }

    public async Task<SalesOrder?> GetOrderByIdAsync(int id, CancellationToken cancellationToken = default)
    {
        return await _orderRepository.GetByIdAsync(id, cancellationToken);
    }

    public async Task<SalesOrder> SaveOrderAsync(SalesOrder order, CancellationToken cancellationToken = default)
    {
        NormalizeOrder(order);

        if (order.Id <= 0)
        {
            await _orderRepository.AddAsync(order, cancellationToken);
            await _orderRepository.SaveChangesAsync(cancellationToken);
            return order;
        }

        var existing = await _orderRepository.GetByIdAsync(order.Id, cancellationToken);
        if (existing is null)
        {
            await _orderRepository.AddAsync(order, cancellationToken);
            await _orderRepository.SaveChangesAsync(cancellationToken);
            return order;
        }

        existing.ClientId = order.ClientId;
        existing.CustomerName = order.CustomerName;
        existing.InvoiceNo = order.InvoiceNo;
        existing.InvoiceDate = order.InvoiceDate;
        existing.ReferenceNo = order.ReferenceNo;
        existing.Note = order.Note;
        existing.Address1 = order.Address1;
        existing.Address2 = order.Address2;
        existing.Address3 = order.Address3;
        existing.Suburb = order.Suburb;
        existing.State = order.State;
        existing.PostCode = order.PostCode;
        existing.TotalExcl = order.TotalExcl;
        existing.TotalTax = order.TotalTax;
        existing.TotalIncl = order.TotalIncl;

        existing.Lines.Clear();
        foreach (var line in order.Lines)
        {
            existing.Lines.Add(new SalesOrderLine
            {
                ItemId = line.ItemId,
                ItemCode = line.ItemCode,
                Description = line.Description,
                Note = line.Note,
                Quantity = line.Quantity,
                Price = line.Price,
                TaxRate = line.TaxRate,
                ExclAmount = line.ExclAmount,
                TaxAmount = line.TaxAmount,
                InclAmount = line.InclAmount,
            });
        }

        await _orderRepository.UpdateAsync(existing, cancellationToken);
        await _orderRepository.SaveChangesAsync(cancellationToken);
        return existing;
    }

    private static void NormalizeOrder(SalesOrder order)
    {
        var validLines = order.Lines
            .Where(line => line is not null &&
                           (!string.IsNullOrWhiteSpace(line.ItemCode) ||
                            !string.IsNullOrWhiteSpace(line.Description) ||
                            line.Quantity > 0 ||
                            line.Price > 0))
            .ToList();

        foreach (var line in validLines)
        {
            line.Quantity = Math.Round(line.Quantity, 2);
            line.Price = Math.Round(line.Price, 2);
            line.TaxRate = Math.Round(line.TaxRate, 2);
            line.ExclAmount = Math.Round(line.Quantity * line.Price, 2);
            line.TaxAmount = Math.Round(line.ExclAmount * line.TaxRate / 100m, 2);
            line.InclAmount = Math.Round(line.ExclAmount + line.TaxAmount, 2);
        }

        order.Lines = validLines;
        order.TotalExcl = Math.Round(validLines.Sum(line => line.ExclAmount), 2);
        order.TotalTax = Math.Round(validLines.Sum(line => line.TaxAmount), 2);
        order.TotalIncl = Math.Round(validLines.Sum(line => line.InclAmount), 2);
    }
}
