using AutoMapper;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;

namespace Flows.BLL.Mappers
{
    public class ProjectMapperProfile : Profile
    {
        #region Constructor
        public ProjectMapperProfile()
        {

            CreateMap<Project, ProjectDTO>()
                .ForMember(dest => dest.ProjectUid, opt => opt.MapFrom(src => src.ProjectGUID))
                .ForMember(dest => dest.CurrentStage, opt => opt.MapFrom(src => src.CurrentStage))
                .ForMember(dest => dest.Members, opt => opt.MapFrom(src => src.Members.Where(member => member.Role != Role.ProjectOwner)))
                .ForMember(dest => dest.Owner, opt => opt.MapFrom(src => src.Members.FirstOrDefault(member => member.Role == Role.ProjectOwner)));

            CreateMap<ProjectDTO, Project>()
                .ForMember(dest => dest.ProjectGUID, opt => opt.MapFrom(src => src.ProjectUid))
                .ForMember(dest => dest.CurrentStageGUID, opt => opt.MapFrom(src => src.CurrentStage.StageUid))
                .ForMember(dest => dest.Members, opt => opt.MapFrom(src => src.Members))
                .ForMember(dest => dest.CurrentStage, opt => opt.MapFrom(src => src.CurrentStage))
                .AfterMap((src, dest) =>
                {
                    User owner = new User
                    {
                        UserGUID = src.Owner.UserUid,
                        Username = src.Owner.Username,
                        Name = src.Owner.Name,
                        Role = Role.ProjectOwner
                    };
                    dest.Members.Add(owner);
                });
        }
        #endregion Constructor
    }
}