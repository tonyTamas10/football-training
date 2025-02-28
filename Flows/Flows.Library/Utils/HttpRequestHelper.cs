using Microsoft.AspNetCore.Http;
using System.Text;
using System.Text.Json;

namespace Flows.Library.Utils
{
    public static class HttpRequestHelper
    {
        public static async Task<T> ReadFromBody<T>(HttpContext httpContext)
        {
            string bodyStr = "";

            using (StreamReader reader = new StreamReader(httpContext.Request.Body, Encoding.UTF8, true, 4096, true))
            {
                bodyStr = await reader.ReadToEndAsync();
            }

            httpContext.Request.Body.Position = 0;

            return JsonSerializer.Deserialize<T>(bodyStr);
        }
    }
}
