using AutoMapper;
using SalesOrderSystem.API.Models;
using SalesOrderSystem.Domain.Entities;

namespace SalesOrderSystem.API.Mappings;

public class ApiMappingProfile : Profile
{
    public ApiMappingProfile()
    {
        CreateMap<Client, ClientDto>();
        CreateMap<Item, ItemDto>();

        CreateMap<SalesOrderLine, SalesOrderLineDto>().ReverseMap();

        CreateMap<SalesOrder, SalesOrderDto>()
            .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.Id));

        CreateMap<SalesOrderDto, SalesOrder>()
            .ForMember(dest => dest.Id, opt => opt.MapFrom(src => src.Id ?? 0));
    }
}
