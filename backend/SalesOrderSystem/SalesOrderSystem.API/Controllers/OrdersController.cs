using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using SalesOrderSystem.API.Models;
using SalesOrderSystem.Application.Interfaces;

namespace SalesOrderSystem.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class OrdersController : ControllerBase
{
    private readonly ISalesOrderService _salesOrderService;
    private readonly IMapper _mapper;

    public OrdersController(ISalesOrderService salesOrderService, IMapper mapper)
    {
        _salesOrderService = salesOrderService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<SalesOrderDto>>> GetAll(CancellationToken cancellationToken)
    {
        var orders = await _salesOrderService.GetOrdersAsync(cancellationToken);
        return Ok(_mapper.Map<IReadOnlyList<SalesOrderDto>>(orders));
    }

    [HttpGet("{id:int}")]
    public async Task<ActionResult<SalesOrderDto>> GetById(int id, CancellationToken cancellationToken)
    {
        var order = await _salesOrderService.GetOrderByIdAsync(id, cancellationToken);
        if (order is null)
        {
            return NotFound();
        }

        return Ok(_mapper.Map<SalesOrderDto>(order));
    }

    [HttpPost]
    public async Task<ActionResult<SalesOrderDto>> Save([FromBody] SalesOrderDto request, CancellationToken cancellationToken)
    {
        var entity = _mapper.Map<Domain.Entities.SalesOrder>(request);
        var saved = await _salesOrderService.SaveOrderAsync(entity, cancellationToken);
        var dto = _mapper.Map<SalesOrderDto>(saved);

        return Ok(dto);
    }
}
