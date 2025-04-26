using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class TrainingMapperProfile : Profile
    {
        #region Constructor
        public TrainingMapperProfile()
        {
            CreateMap<TrainingDTO, Training>()
                .ForMember(dest => dest.TrainingGUID, opt => opt.MapFrom(src => src.TrainingUid));

            CreateMap<Training, TrainingDTO>()
                .ForMember(dest => dest.TrainingUid, opt => opt.MapFrom(src => src.TrainingGUID));
        }
        #endregion Constructor
    }
}
