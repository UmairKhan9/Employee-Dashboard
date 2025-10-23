using EmployeeWebApi.Models;
using System;
using System.Collections.Generic;
using System.Data.Entity;
using System.Linq;
using System.Web;

namespace EmployeeWebApi.Models
{
    public class EmployeeContext : DbContext
    {
        public EmployeeContext() : base("name=EmployeeContext") { }

        public DbSet<Employee> Employees { get; set; }
       
        public DbSet<Department> Departments { get; set; }
        public DbSet<Team> Teams { get; set; }
        public DbSet<EmployeeType> EmployeeTypes { get; set; }
        public DbSet<TeamType> TeamTypes { get; set; }

    }
}