using EmployeeWebApi.Models;
using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations.Schema;
using System.Linq;
using System.Web;

namespace EmployeeWebApi.Models

{
    public class Department
    {
        public int DepartmentId { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }

        // This creates the relationship: One Department has many Employees
        public virtual ICollection<Employee> Employees { get; set; }

        // This is a calculated property. EF will not put it in the database.
        // It will be calculated in the API controller.
        [NotMapped]
        public int EmployeeCount { get; set; }
    }
}
