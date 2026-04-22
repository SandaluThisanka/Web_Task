using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using SalesOrderSystem.API.Models;
using SalesOrderSystem.Application.Interfaces;

namespace SalesOrderSystem.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ItemsController : ControllerBase
{
    private readonly ISalesOrderService _salesOrderService;
    private readonly IMapper _mapper;

    public ItemsController(ISalesOrderService salesOrderService, IMapper mapper)
    {
        _salesOrderService = salesOrderService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ItemDto>>> GetAll(CancellationToken cancellationToken)
    {
        var items = await _salesOrderService.GetItemsAsync(cancellationToken);
        return Ok(_mapper.Map<IReadOnlyList<ItemDto>>(items));
    }
}
