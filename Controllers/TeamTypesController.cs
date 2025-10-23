using System;
using System.Collections.Generic;
using System.Data;
using System.Data.Entity;
using System.Data.Entity.Infrastructure;
using System.Linq;
using System.Net;
using System.Net.Http;
using System.Web.Http;
using System.Web.Http.Description;
using EmployeeWebApi.Models;

namespace EmployeeWebApi.Controllers
{
    public class TeamTypesController : ApiController
    {
        private EmployeeContext db = new EmployeeContext();

        // GET: api/TeamTypes
        public IQueryable<TeamType> GetTeamTypes()
        {
            return db.TeamTypes;
        }

        // GET: api/TeamTypes/5
        [ResponseType(typeof(TeamType))]
        public IHttpActionResult GetTeamType(int id)
        {
            TeamType teamType = db.TeamTypes.Find(id);
            if (teamType == null)
            {
                return NotFound();
            }

            return Ok(teamType);
        }

        // PUT: api/TeamTypes/5
        [ResponseType(typeof(void))]
        public IHttpActionResult PutTeamType(int id, TeamType teamType)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            if (id != teamType.TeamTypeId)
            {
                return BadRequest();
            }

            db.Entry(teamType).State = EntityState.Modified;

            try
            {
                db.SaveChanges();
            }
            catch (DbUpdateConcurrencyException)
            {
                if (!TeamTypeExists(id))
                {
                    return NotFound();
                }
                else
                {
                    throw;
                }
            }

            return StatusCode(HttpStatusCode.NoContent);
        }

        // POST: api/TeamTypes
        [ResponseType(typeof(TeamType))]
        public IHttpActionResult PostTeamType(TeamType teamType)
        {
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            db.TeamTypes.Add(teamType);
            db.SaveChanges();

            return CreatedAtRoute("DefaultApi", new { id = teamType.TeamTypeId }, teamType);
        }

        // DELETE: api/TeamTypes/5
        [ResponseType(typeof(TeamType))]
        public IHttpActionResult DeleteTeamType(int id)
        {
            TeamType teamType = db.TeamTypes.Find(id);
            if (teamType == null)
            {
                return NotFound();
            }

            db.TeamTypes.Remove(teamType);
            db.SaveChanges();

            return Ok(teamType);
        }

        protected override void Dispose(bool disposing)
        {
            if (disposing)
            {
                db.Dispose();
            }
            base.Dispose(disposing);
        }

        private bool TeamTypeExists(int id)
        {
            return db.TeamTypes.Count(e => e.TeamTypeId == id) > 0;
        }
    }
}