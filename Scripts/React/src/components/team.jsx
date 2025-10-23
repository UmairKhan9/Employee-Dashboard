import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, UsersRound } from 'lucide-react';
import Modal from './modal';

function TeamForm({ initialData, teamTypes, onSubmit, onCancel }) {
  // Initialize form state
  const [formData, setFormData] = useState({
    teamId: initialData?.TeamId || 0,
    name: initialData?.Name || '',
    description: initialData?.Description || '',
    teamTypeId: initialData?.TeamTypeId || '',
  });

  // Update state if initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
         teamId: initialData.TeamId,
        name: initialData.Name || '',
        description: initialData.Description || '',
        teamTypeId: initialData.TeamTypeId || '',
      });
    } else {
       setFormData({ teamId: 0, name: '', description: '', teamTypeId: ''});
    }
  }, [initialData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
     // Ensure TeamTypeId is stored as a number if not empty
    const updatedValue = name === 'teamTypeId' && value !== '' ? parseInt(value, 10) : value;
    setFormData(prev => ({ ...prev, [name]: updatedValue }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
     const dataToSend = { ...formData };
    // Don't send the 'id' property itself for 'add', backend assigns it
    if (formData.teamId === 0) {
      delete dataToSend.teamId;
    }
    onSubmit(dataToSend); // Pass data to parent handler
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <div className="form-group">
        <label htmlFor="name">Team Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter team name"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="description">Description</label>
        <textarea
          id="description"
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="Enter team description"
          rows="3"
        />
      </div>
      <div className="form-group">
        <label htmlFor="teamTypeId">Team Type</label>
        <select
          id="teamTypeId"
          name="teamTypeId"
          value={formData.teamTypeId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Type --</option>
          {/* Map through teamTypes passed as props */}
          {teamTypes.map(tt => (
            <option key={tt.TeamTypeId} value={tt.TeamTypeId}>{tt.Name}</option>
          ))}
        </select>
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Save Team</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

const TeamComponent = ({ apiBase }) => {
  const [teams, setTeams] = useState([]);
  const [filteredTeams, setFilteredTeams] = useState([]);
  const [teamTypes, setTeamTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeam, setEditingTeam] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterTeamType, setFilterTeamType] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  // Filter teams based on search and filter criteria
  useEffect(() => {
    let filtered = teams;

    // Search by name or description
    if (searchTerm) {
      filtered = filtered.filter(team => 
        team.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (team.Description && team.Description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    // Filter by team type
    if (filterTeamType) {
      filtered = filtered.filter(team => team.TeamTypeId == filterTeamType);
    }

    setFilteredTeams(filtered);
  }, [teams, searchTerm, filterTeamType]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [teamsRes, teamTypesRes] = await Promise.all([
        fetch(`${apiBase}/Teams`),
        fetch(`${apiBase}/TeamTypes`)
      ]);

      if (teamsRes.ok) {
        const teamsData = await teamsRes.json();
        setTeams(teamsData);
        setFilteredTeams(teamsData);
      } else {
        setError('Failed to fetch teams');
      }

      if (teamTypesRes.ok) {
        const teamTypesData = await teamTypesRes.json();
        setTeamTypes(teamTypesData);
      }
    } catch (err) {
      setError('Error fetching data');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeam = () => {
    setEditingTeam(null);
    setIsModalOpen(true);
  };

  const handleEditTeam = (team) => {
    setEditingTeam(team);
    setIsModalOpen(true);
  };

  const handleDeleteTeam = async (id) => {
    if (window.confirm('Are you sure you want to delete this team?')) {
      try {
        const response = await fetch(`${apiBase}/Teams/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          fetchData(); // Refresh the list
        } else {
          alert('Failed to delete team');
        }
      } catch (err) {
        alert('Error deleting team');
        console.error('Error:', err);
      }
    }
  };

  const handleSaveTeam = async (teamData) => {
    try {
      const url = editingTeam 
        ? `${apiBase}/Teams/${editingTeam.TeamId}`
        : `${apiBase}/Teams`;
      
      const method = editingTeam ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(teamData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setEditingTeam(null);
        fetchData(); // Refresh the list
      } else {
        alert('Failed to save team');
      }
    } catch (err) {
      alert('Error saving team');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading teams...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="page-container">
        <div className="error">Error: {error}</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <UsersRound className="page-icon" />
          <h1>Teams</h1>
        </div>
        <button onClick={handleAddTeam} className="btn btn-primary">
          <Plus className="btn-icon" />
          Add Team
        </button>
      </div>

      {/* Search and Filter Controls */}
      <div className="search-filters">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search teams by name or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={filterTeamType}
            onChange={(e) => setFilterTeamType(e.target.value)}
            className="filter-select"
          >
            <option value="">All Team Types</option>
            {teamTypes.map(teamType => (
              <option key={teamType.TeamTypeId} value={teamType.TeamTypeId}>
                {teamType.Name}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterTeamType('');
            }}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <div className="content-grid">
        {filteredTeams.length === 0 ? (
          <div className="empty-state">
            <UsersRound className="empty-icon" />
            <h3>{teams.length === 0 ? 'No teams found' : 'No teams match your search'}</h3>
            <p>{teams.length === 0 ? 'Get started by adding your first team.' : 'Try adjusting your search or filter criteria.'}</p>
            {teams.length === 0 && (
              <button onClick={handleAddTeam} className="btn btn-primary">
                <Plus className="btn-icon" />
                Add Team
              </button>
            )}
          </div>
        ) : (
          filteredTeams.map((team) => (
            <div key={team.TeamId} className="card">
              <div className="card-header">
                <h3>{team.Name}</h3>
                <div className="card-actions">
                  <button 
                    onClick={() => handleEditTeam(team)}
                    className="btn btn-sm btn-secondary"
                    title="Edit"
                  >
                    <Edit className="btn-icon" />
                  </button>
                  <button 
                    onClick={() => handleDeleteTeam(team.TeamId)}
                    className="btn btn-sm btn-danger"
                    title="Delete"
                  >
                    <Trash2 className="btn-icon" />
                  </button>
                </div>
              </div>
              <div className="card-body">
                <p className="card-description">{team.Description || 'No description provided'}</p>
                <div className="card-stats">
                  <span className="stat">
                    <strong>{team.TeamTypeName}</strong> type
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        title={editingTeam ? 'Edit Team' : 'Add New Team'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTeam(null);
        }}
      >
        <TeamForm
          initialData={editingTeam}
          teamTypes={teamTypes}
          onSubmit={handleSaveTeam}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingTeam(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default TeamComponent;