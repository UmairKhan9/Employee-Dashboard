
using System.Data.Entity;
using System.Linq;
using System.Threading.Tasks; // Added for async
using System.Web.Http;
using EmployeeWebApi.Models; // Make sure this namespace is correct

namespace EmployeeWebApi.Controllers
{
    public class EmployeesController : ApiController
    {
        // 1. Create a private variable for our DbContext
        private EmployeeContext _context = new EmployeeContext();

        // GET: api/Employees
        public IHttpActionResult GetEmployees()
        {
            var employees = _context.Employees
                .Include(e => e.Department) // Include related data
                .Include(e => e.EmployeeType) // Include related data
                .Select(e => new
                {
                    e.Id,
                    e.FirstName,
                    e.LastName,
                    e.Email,
                    e.DepartmentId,
                    DepartmentName = e.Department.Name,
                    e.EmployeeTypeId,
                    EmployeeTypeName = e.EmployeeType.Name
                })
                .ToList();
            return Ok(employees);
        }

        // POST: api/Employees
        [HttpPost]
        public async Task<IHttpActionResult> PostEmployee([FromBody] Employee newEmployee)
        {
            if (!ModelState.IsValid || newEmployee == null)
            {
                return BadRequest("Invalid employee data.");
            }

            // 3. Add the new employee to the context
            _context.Employees.Add(newEmployee);

            // 4. Save the changes to the database
            await _context.SaveChangesAsync();

            return CreatedAtRoute("DefaultApi", new { id = newEmployee.Id }, newEmployee);
        }

        // PUT: api/Employees/5
        [HttpPut]
        public async Task<IHttpActionResult> PutEmployee(int id, [FromBody] Employee employee)
        {
            if (!ModelState.IsValid || employee == null)
            {
                return BadRequest("Invalid employee data.");
            }

            if (id != employee.Id)
            {
                return BadRequest("ID mismatch.");
            }

            _context.Entry(employee).State = EntityState.Modified;

            try
            {
                await _context.SaveChangesAsync();
            }
            catch (System.Data.Entity.Infrastructure.DbUpdateConcurrencyException)
            {
                if (!EmployeeExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return StatusCode(System.Net.HttpStatusCode.NoContent);
        }

        // DELETE: api/Employees/5
        [HttpDelete]
        public async Task<IHttpActionResult> DeleteEmployee(int id)
        {
            var employee = await _context.Employees.FindAsync(id);
            if (employee == null)
            {
                return NotFound();
            }

            // 5. Remove the employee from the context
            _context.Employees.Remove(employee);

            // 6. Save the changes to the database
            await _context.SaveChangesAsync();

            return Ok(employee);
        }

        private bool EmployeeExists(int id)
        {
            return _context.Employees.Count(e => e.Id == id) > 0;
        }

        // 7. This is important for properly managing the database connection
        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                _context.Dispose();
            }
            base.Dispose(disposing);
        }
    }
}