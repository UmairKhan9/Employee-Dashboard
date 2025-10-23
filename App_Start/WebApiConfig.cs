using System;
using System.Collections.Generic;
using System.Linq;
using System.Web.Http;
using System.Web.Http.Cors; // ★ 1. ADD THIS USING STATEMENT

namespace EmployeeWebApi 
{
    public static class WebApiConfig
    {
        public static void Register(HttpConfiguration config)
        {
            // ★ 2. ADD THIS CORS CONFIGURATION
            // This configuration is specific and secure. It only allows your React app's
            // origin, with any header and any method.
            var cors = new EnableCorsAttribute(
                origins: "http://localhost:3001", // The origin of your React app
                headers: "*",
                methods: "*"
            );
            config.EnableCors(cors);
            config.Formatters.Remove(config.Formatters.XmlFormatter);

            // Web API routes (This was already here)
            config.MapHttpAttributeRoutes();

            config.Routes.MapHttpRoute(
                name: "DefaultApi",
                routeTemplate: "api/{controller}/{id}",
                defaults: new { id = RouteParameter.Optional }
            );
        }
    }
}