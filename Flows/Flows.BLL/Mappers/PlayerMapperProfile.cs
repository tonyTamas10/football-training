using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class PlayerMapperProfile : Profile
    {
        public PlayerMapperProfile()
        {
            CreateMap<PlayerDTO, Player>()
                .ForMember(dest => dest.PlayerGUID, opt => opt.MapFrom(src => src.PlayerUid));

            CreateMap<Player, PlayerDTO>()
                .ForMember(dest => dest.PlayerUid, opt => opt.MapFrom(src => src.PlayerGUID));
        }
    }
}
