using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class FieldMapperProfile : Profile
    {

        public FieldMapperProfile()
        {
            CreateMap<FieldDTO, Field>()
                .ForMember(dest => dest.FieldGUID, opt => opt.MapFrom(src => src.FieldUid))
                .ForMember(dest => dest.Type, opt => opt.MapFrom(src => (FieldType)Enum.Parse(typeof(FieldType), src.Type)))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => (src.Description)))
                .AfterMap((src, dest) => dest.Stages = new List<Stage>());

            CreateMap<Field, FieldDTO>()
                .ForMember(dest => dest.FieldUid, opt => opt.MapFrom(src => src.FieldGUID))
                .ForMember(dest => dest.Type, opt => opt.MapFrom(src => src.Type.ToString()))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Description));
        }
    }
}
