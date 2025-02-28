using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class UserMapperProfile : Profile
    {
        #region Constructor
        public UserMapperProfile()
        {
            CreateMap<UserDTO, User>()
                .ForMember(dest => dest.UserGUID, opt => opt.MapFrom(src => src.UserUid));

            CreateMap<User, UserDTO>()
                .ForMember(dest => dest.UserUid, opt => opt.MapFrom(src => src.UserGUID));
        }
        #endregion Constructor
    }
}