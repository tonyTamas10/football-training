using Flows.DAL.Context;
using Flows.DAL.Models;
using Flows.Library.Utils;
using Microsoft.Data.SqlClient;
using Microsoft.EntityFrameworkCore;

namespace Flows.DAL.Repositories
{
    public class FieldsDAL : DALObject
    {
        #region Constructor
        public FieldsDAL(DatabaseContext dbContext) : base(dbContext) { }
        #endregion Constructor

        #region Methods
        public void Add(Field field)
        {
            DatabaseContext.Fields.Add(field);
            DatabaseContext.SaveChanges();
        }

        public void Delete(Field field)
        {
            DatabaseContext.Fields.Remove(field);
            DatabaseContext.SaveChanges();
        }

        public void Update(Field field)
        {
            Field? fieldToUpdate = DatabaseContext.Fields.FirstOrDefault(f => f.FieldGUID.Equals(field.FieldGUID));
            if (fieldToUpdate == null)
            {
                return;
            }

            fieldToUpdate.Name = field.Name;
            fieldToUpdate.Description = field.Description;
            fieldToUpdate.Type = field.Type;
            DatabaseContext.SaveChanges();
        }

        public Field? GetById(Guid fieldUID)
        {
            return DatabaseContext.Fields.FirstOrDefault(field => field.FieldGUID.Equals(fieldUID));
        }

        public Field? GetByNameShallow(string name)
        {
            return DatabaseContext.Fields
                .FirstOrDefault(field => field.Name == name);
        }

        public List<Field> GetAll()
        {
            return DatabaseContext.Fields.ToList();
        }

        public void DeleteBulkFields(List<Guid> fieldsGuids)
        {
            string parameterNames = SqlHelper.ConcatenateSqlParameters(fieldsGuids, out List<SqlParameter> parametersForDeleteQuery);
            string deleteCommand = $"DELETE FROM Fields WHERE FieldGUID IN ({parameterNames})";

            DatabaseContext.Database.ExecuteSqlRaw(deleteCommand, parametersForDeleteQuery);
        }
        #endregion Methods
    }
}