namespace EmployeeWebApi.Migrations
{
    using System;
    using System.Data.Entity;
    using System.Data.Entity.Migrations;
    using System.Linq;
    using EmployeeWebApi.Models;    

    internal sealed class Configuration : DbMigrationsConfiguration<EmployeeWebApi.Models.EmployeeContext>
    {
        public Configuration()
        {
            AutomaticMigrationsEnabled = true;
            AutomaticMigrationDataLossAllowed = true;
        }

        protected override void Seed(EmployeeWebApi.Models.EmployeeContext context)
        {
          //seed employee types
          context.EmployeeTypes.AddOrUpdate(
            et => et.Name,
            new EmployeeType { Name = "Full-Time" },
            new EmployeeType { Name = "Part-Time" },
            new EmployeeType { Name = "Contractor" }
          );
            //seed team types    
            context.TeamTypes.AddOrUpdate(
              tt => tt.Name, // Use Name as the unique key
              new TeamType { Name = "Internal" },
              new TeamType { Name = "Cross-Functional" },
              new TeamType { Name = "Client Project" }
            );

            // Seed some dummy Departments
            context.Departments.AddOrUpdate(
              d => d.Name,
              new Department { Name = "Engineering", Description = "Builds the product" },
              new Department { Name = "Marketing", Description = "Sells the product" },
              new Department { Name = "Human Resources", Description = "Manages the people" }
            );
        }
    }
}
