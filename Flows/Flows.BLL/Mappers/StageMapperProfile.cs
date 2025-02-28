using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class StageMapperProfile : Profile
    {
        public StageMapperProfile()
        {
            #region Methods
            CreateMap<Stage, StageDTO>()
                .ForMember(dest => dest.StageUid, opt => opt.MapFrom(src => src.StageGUID))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description))
                .ForMember(dest => dest.Order, opt => opt.MapFrom(src => src.Order))
                .ForMember(dest => dest.Fields, opt => opt.MapFrom(src => src.Fields));

            CreateMap<StageDTO, Stage>()
                .ForMember(dest => dest.StageGUID, opt => opt.MapFrom(src => src.StageUid))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description))
                .ForMember(dest => dest.Order, opt => opt.MapFrom(src => src.Order))
                .ForMember(dest => dest.Fields, opt => opt.MapFrom(src => src.Fields));
            #endregion Methods
        }
    }
}