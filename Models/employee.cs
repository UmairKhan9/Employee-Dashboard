using System;
using System.Collections.Generic;
using System.ComponentModel.DataAnnotations;
using System.Linq;
using System.Web;


namespace EmployeeWebApi.Models
{
    public class Employee
    {
        public int Id { get; set; }
        public string FirstName { get; set; }
        public string LastName { get; set; }
        public string Email { get; set; }

        // Foreign Key for Department
        public int? DepartmentId { get; set; } // Nullable (int?) means it's optional
        // Navigation property
        public virtual Department Department { get; set; }

        // Foreign Key for EmployeeType
        public int EmployeeTypeId { get; set; }
        // Navigation property
        public virtual EmployeeType EmployeeType { get; set; }

    }
}

