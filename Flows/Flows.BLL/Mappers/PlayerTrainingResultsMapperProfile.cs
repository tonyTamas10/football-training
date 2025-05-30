using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class PlayerTrainingResultsMapperProfile : Profile
    {
        public PlayerTrainingResultsMapperProfile()
        {
            CreateMap<PlayerTrainingResults, PlayerTrainingResultsDTO>()
                .ForMember(dest => dest.PlayerUid, opt => opt.MapFrom(src => src.PlayerGUID))
                .ForMember(dest => dest.TrainingUid, opt => opt.MapFrom(src => src.TrainingGUID));

            CreateMap<PlayerTrainingResultsDTO, PlayerTrainingResults>()
                .ForMember(dest => dest.PlayerGUID, opt => opt.MapFrom(src => src.PlayerUid))
                .ForMember(dest => dest.TrainingGUID, opt => opt.MapFrom(src => src.TrainingUid));
        }
    }
}
