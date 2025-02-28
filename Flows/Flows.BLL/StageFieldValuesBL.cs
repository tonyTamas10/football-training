using AutoMapper;
using Flows.BLL.Context;
using Flows.BLL.Mappers;
using Flows.DAL.Models;
using Flows.Library.Enums;
using Flows.Library.Models;
using Microsoft.IdentityModel.Tokens;
using System.Text.Json;

namespace Flows.BLL
{
    public class StageFieldValuesBL : BLObject
    {
        #region Constructor
        public StageFieldValuesBL(BLContext bLContext) : base(bLContext) { }
        #endregion Constructor

        #region Methods
        public List<StageFieldValueDTO> GetFieldValuesByProjectUid(Guid projectUid)
        {
            try
            {
                List<StageFieldValue> stageFieldValues = _bLContext.DALContext.StageFieldValuesDAL.GetCurrentStageFieldValuesByProjectUid(projectUid);
                return stageFieldValues.Select(sf => _mapper.Map<StageFieldValueDTO>(sf)).ToList();
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while trying to get the field values for this project");
                return null;
            }
        }

        public StageFieldValue Add(StageFieldValueDTO stageFieldValueDTO)
        {
            Validate(stageFieldValueDTO);

            try
            {
                StageFieldValue stageFieldValue = _mapper.Map<StageFieldValue>(stageFieldValueDTO);
                return _bLContext.DALContext.StageFieldValuesDAL.Add(stageFieldValue);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while adding the stage field value");
                return null;
            }
        }

        public void Delete(Guid projectUid, Guid fieldUid)
        {
            try
            {
                _bLContext.DALContext.StageFieldValuesDAL.Delete(projectUid, fieldUid);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while deleting the stage field value");
            }
        }

        public void Update(StageFieldValueDTO stageFieldValueDTO)
        {
            Validate(stageFieldValueDTO);

            try
            {
                StageFieldValue stageFieldValue = _mapper.Map<StageFieldValue>(stageFieldValueDTO);
                stageFieldValue.Value = GetParsedFieldValue(stageFieldValue);

                _bLContext.DALContext.StageFieldValuesDAL.Update(stageFieldValue);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while updating the stage field value");
            }
        }

        public void BulkUpdate(List<StageFieldValueDTO> stageFieldValueDTOs)
        {
            List<StageFieldValue> stageFieldValues = new List<StageFieldValue>();

            foreach (StageFieldValueDTO stageFieldValueDTO in stageFieldValueDTOs)
            {
                Validate(stageFieldValueDTO);

                StageFieldValue stageFieldValue = _mapper.Map<StageFieldValue>(stageFieldValueDTO);
                stageFieldValue.Field = _bLContext.DALContext.FieldsDAL.GetById(stageFieldValueDTO.FieldUid);
                stageFieldValue.Value = GetParsedFieldValue(stageFieldValue);
                stageFieldValues.Add(stageFieldValue);
            }

            try
            {
                ManageStageFieldValues(stageFieldValues);
            }
            catch (Exception ex)
            {
                LogAndThrowError(ex, "There was an error while updating the stage field value.");
            }
        }

        protected override void ConfigureMapper()
        {
            MapperConfiguration mapperConfig = new MapperConfiguration(cfg =>
            {
                cfg.AddProfile<StageFieldValuesMapperProfile>();
            });

            _mapper = mapperConfig.CreateMapper();
        }

        private void ManageStageFieldValues(List<StageFieldValue> stageFieldValues)
        {
            if (stageFieldValues.Count == 0)
            {
                return;
            }

            List<StageFieldValue> stageFieldValuesToAdd = new List<StageFieldValue>();
            List<StageFieldValue> stageFieldValuesToUpdate = new List<StageFieldValue>();

            foreach (StageFieldValue stageFieldValue in stageFieldValues)
            {
                StageFieldValue currentStageFieldValue = _bLContext.DALContext.StageFieldValuesDAL.FindById(stageFieldValue.ProjectGUID, stageFieldValue.FieldGUID);
                if (currentStageFieldValue == null)
                {
                    stageFieldValuesToAdd.Add(stageFieldValue);
                    continue;
                }
                currentStageFieldValue.Value = stageFieldValue.Value;
                stageFieldValuesToUpdate.Add(currentStageFieldValue);
            }

            if (stageFieldValuesToAdd.Count > 0)
            {
                _bLContext.DALContext.StageFieldValuesDAL.BulkAdd(stageFieldValuesToAdd);
            }

            if (stageFieldValuesToUpdate.Count > 0)
            {
                _bLContext.DALContext.StageFieldValuesDAL.BulkUpdate(stageFieldValuesToUpdate);
            }
        }

        private void Validate(StageFieldValueDTO stageFieldValueDTO)
        {
            if (stageFieldValueDTO.ProjectUid == Guid.Empty)
            {
                LogAndThrowValidationException("ProjectGUID cannot be empty");
            }

            if (stageFieldValueDTO.FieldUid == Guid.Empty)
            {
                LogAndThrowValidationException("FieldGUID cannot be empty");
            }
        }

        private object? GetParsedFieldValue(StageFieldValue stageFieldValue)
        {
            if (stageFieldValue.Field == null)
            {
                return null;
            }

            if (stageFieldValue.Value == null)
            {
                return null;
            }

            object? value = stageFieldValue.Value;
            switch (stageFieldValue.Field.Type)
            {
                case FieldType.Number:
                    value = ExtractValueFromJsonKind(value);
                    if (value?.ToString() == "")
                    {
                        return value;
                    }

                    if (value is not int && value is not float && value is not double)
                    {
                        LogAndThrowValidationException("Field value does not meet the Number type criteria.");
                    }

                    return value;
                case FieldType.Date:
                    value = ExtractValueFromJsonKind(value);
                    if (value is not DateTime)
                    {
                        LogAndThrowValidationException("Field value does not meet the Date type criteria.");
                    }

                    return value;
                case FieldType.Text:
                    return value.ToString();
                default:
                    LogAndThrowValidationException("Field value is not of the supported types");
                    return null;
            }
        }

        private object? ExtractValueFromJsonKind(object? value)
        {
            if (value is JsonElement jsonElement)
            {
                switch (jsonElement.ValueKind)
                {
                    case JsonValueKind.String:
                        value = ParseString(jsonElement.GetString());
                        break;
                    case JsonValueKind.Number:
                        value = jsonElement.TryGetInt64(out long l) ? l : jsonElement.GetDouble();
                        break;
                    case JsonValueKind.True:
                        value = true;
                        break;
                    case JsonValueKind.False:
                        value = false;
                        break;
                    case JsonValueKind.Null:
                        value = null;
                        break;
                    default:
                        value = jsonElement.GetRawText();
                        break;
                }
            }

            return value;
        }

        private object? ParseString(string? value)
        {
            if (value == null)
            {
                return null;
            }

            if (int.TryParse(value, out int intValue))
            {
                return intValue;
            }

            if (float.TryParse(value, out float floatValue))
            {
                return floatValue;
            }

            if (double.TryParse(value, out double doubleValue))
            {
                return doubleValue;
            }

            if (DateTime.TryParse(value, out DateTime dateTimeValue))
            {
                return dateTimeValue;
            }

            return value;
        }
        #endregion Methods
    }
}