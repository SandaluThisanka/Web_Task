using AutoMapper;
using Microsoft.AspNetCore.Mvc;
using SalesOrderSystem.API.Models;
using SalesOrderSystem.Application.Interfaces;

namespace SalesOrderSystem.API.Controllers;

[ApiController]
[Route("api/[controller]")]
public class ClientsController : ControllerBase
{
    private readonly ISalesOrderService _salesOrderService;
    private readonly IMapper _mapper;

    public ClientsController(ISalesOrderService salesOrderService, IMapper mapper)
    {
        _salesOrderService = salesOrderService;
        _mapper = mapper;
    }

    [HttpGet]
    public async Task<ActionResult<IReadOnlyList<ClientDto>>> GetAll(CancellationToken cancellationToken)
    {
        var clients = await _salesOrderService.GetClientsAsync(cancellationToken);
        return Ok(_mapper.Map<IReadOnlyList<ClientDto>>(clients));
    }
}
