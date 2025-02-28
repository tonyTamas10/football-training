using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;
using Microsoft.IdentityModel.Tokens;

namespace Flows.BLL
{
    public class FieldsBL : BLObject
    {
        #region Constructor
        public FieldsBL(BLContext bLContext) : base(bLContext) { }
        #endregion Constructor

        #region Methods
        public void Add(FieldDTO fieldDTO)
        {
            ValidateFieldDTO(fieldDTO);

            if (_bLContext.DALContext.FieldsDAL.GetByNameShallow(fieldDTO.Name) != null)
            {
                LogAndThrowValidationException($"There was an error while adding the field, a field with the same name already exists.");
            }

            try
            {
                Field field = _mapper.Map<Field>(fieldDTO);
                _bLContext.DALContext.FieldsDAL.Add(field);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while adding field with uid: {fieldDTO.FieldUid}");
            }
        }

        public void Delete(Guid FieldUid)
        {
            Field? fieldToDelete = _bLContext.DALContext.FieldsDAL.GetById(FieldUid);
            if (fieldToDelete == null)
            {
                LogAndThrowValidationException($"Field with GUID {FieldUid} was not found.");
            }

            try
            {
                _bLContext.DALContext.FieldsDAL.Delete(fieldToDelete);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"Could not delete field with Name {fieldToDelete.Name} and GUID {fieldToDelete.FieldGUID}.");
            }
        }

        public void DeleteBulkFields(List<Guid> fieldsUids)
        {
            try
            {
                _bLContext.DALContext.FieldsDAL.DeleteBulkFields(fieldsUids);
            }
            catch (Exception ex)
            {
                string uidsString = string.Join(", ", fieldsUids.Select(uid => uid.ToString()));
                LogAndThrowError(ex, $"There was an error while deleting fields with uids: {uidsString}.");
            }
        }

        public void Update(FieldDTO fieldDTO)
        {
            ValidateFieldDTO(fieldDTO);

            Field? fieldToUpdate = _bLContext.DALContext.FieldsDAL.GetById(fieldDTO.FieldUid);
            if (fieldToUpdate == null)
            {
                LogAndThrowValidationException($"Field with GUID {fieldDTO.FieldUid} was not found.");
            }

            if (fieldDTO.Name != fieldToUpdate.Name)
            {
                Field? existingFieldSameName = _bLContext.DALContext.FieldsDAL.GetByNameShallow(fieldDTO.Name);
                if (existingFieldSameName != null)
                {
                    LogAndThrowValidationException($"There was an error while updating the field, a field with the same name already exists.");
                }
            }

            try
            {
                Field field = _mapper.Map<Field>(fieldDTO);
                _bLContext.DALContext.FieldsDAL.Update(field);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, ex.Message, $"Could not update field with Name {fieldDTO.Name} and GUID {fieldDTO.FieldUid}.");
            }
        }

        public FieldDTO? GetById(Guid FieldUid)
        {
            try
            {
                return _bLContext.DALContext.FieldsDAL.GetById(FieldUid) is Field field
                    ? _mapper.Map<FieldDTO>(field)
                    : null;
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, $"There was an error while retrieving field with uid: {FieldUid}.");
                return null;
            }
        }

        public List<FieldDTO> GetAll()
        {
            try
            {
                return _bLContext.DALContext.FieldsDAL.GetAll().Select((field) => _mapper.Map<FieldDTO>(field)).ToList();
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while retrieving all fields");
                return null;
            }
        }

        private void ValidateFieldDTO(FieldDTO fieldDTO)
        {
            if (fieldDTO.Name.IsNullOrEmpty())
            {
                LogAndThrowValidationException($"Field's name should not be null or empty.");
            }

            if (fieldDTO.Type.IsNullOrEmpty())
            {
                LogAndThrowValidationException($"Field's type should not be null or empty.");
            }

            if (!IsValidFieldType(fieldDTO.Type))
            {
                LogAndThrowValidationException($"Field's type should be of number, text, or date.");
            }

            if (fieldDTO.Name.Length > 255)
            {
                LogAndThrowValidationException($"Field's name should not exceed 255 characters.");
            }
        }

        private bool IsValidFieldType(string type)
        {
            return type == FieldType.Number.ToString() || type == FieldType.Text.ToString() || type == FieldType.Date.ToString();
        }

        protected override void ConfigureMapper()
        {
            MapperConfiguration mapperConfig = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<FieldMapperProfile>();
            });

            _mapper = mapperConfig.CreateMapper();
        }
        #endregion Methods
    }
}