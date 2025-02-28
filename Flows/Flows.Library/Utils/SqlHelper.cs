using Microsoft.Data.SqlClient;

namespace Flows.Library.Utils
{
    public class SqlHelper
    {
        public static string ConcatenateSqlParameters<T>(List<T> parameterValues, out List<SqlParameter> sqlParameters)
        {
            sqlParameters = parameterValues.Select((parameter, index) => new SqlParameter($"@parameter{index}", parameter)).ToList();
            return string.Join(", ", sqlParameters.Select(p => p.ParameterName));
        }
    }
}