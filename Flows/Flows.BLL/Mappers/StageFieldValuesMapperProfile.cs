using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;


namespace Flows.BLL.Mappers
{
    public class StageFieldValuesMapperProfile : Profile
    {
        #region Constructor
        public StageFieldValuesMapperProfile()
        {
            CreateMap<StageFieldValue, StageFieldValueDTO>()
                .ForMember(dest => dest.ProjectUid, opt => opt.MapFrom(src => src.ProjectGUID))
                .ForMember(dest => dest.FieldUid, opt => opt.MapFrom(src => src.FieldGUID))
                .ForMember(dest => dest.Value, opt => opt.MapFrom(src => src.Value))
                .ForMember(dest => dest.Name, opt => opt.MapFrom(src => src.Field.Name))
                .ForMember(dest => dest.Description, opt => opt.MapFrom(src => src.Field.Description))
                .ForMember(dest => dest.Type, opt => opt.MapFrom(src => src.Field.Type));

            CreateMap<StageFieldValueDTO, StageFieldValue>()
                .ForMember(dest => dest.ProjectGUID, opt => opt.MapFrom(src => src.ProjectUid))
                .ForMember(dest => dest.FieldGUID, opt => opt.MapFrom(src => src.FieldUid))
                .ForMember(dest => dest.Value, opt => opt.MapFrom(src => src.Value));
        }
        #endregion Constructor
    }
}