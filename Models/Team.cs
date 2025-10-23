using System;
using System.Collections.Generic;
using System.Data.Entity.Core.Metadata.Edm;
using System.Linq;
using System.Web;

namespace EmployeeWebApi.Models
{
    public class Team
    {
        public int TeamId { get; set; }
        public string Name { get; set; }
        public string Description { get; set; }

        // Foreign Key for TeamType
        public int TeamTypeId { get; set; }
        // Navigation property for the relationship
        public virtual TeamType TeamType
        {
            get; set;
        }
        }
}