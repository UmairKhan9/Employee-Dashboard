import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Users } from 'lucide-react';
import Modal from './modal';

function TeamTypeForm({ initialData, onSubmit, onCancel }) {
  // Initialize form state
  const [formData, setFormData] = useState({
    teamTypeId: initialData?.TeamTypeId || 0,
    name: initialData?.Name || '',
  });

  // Update state if initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
        teamTypeId: initialData.TeamTypeId,
        name: initialData.Name || '',
      });
    } else {
      setFormData({ teamTypeId: 0, name: '' });
    }
  }, [initialData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const dataToSend = { ...formData };
    // Don't send the 'id' property itself for 'add', backend assigns it
    if (formData.teamTypeId === 0) {
      delete dataToSend.teamTypeId;
    }
    onSubmit(dataToSend);
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <div className="form-group">
        <label htmlFor="name">Team Type Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter team type name"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Save Team Type</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

const TeamTypesComponent = ({ apiBase }) => {
  const [teamTypes, setTeamTypes] = useState([]);
  const [filteredTeamTypes, setFilteredTeamTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTeamType, setEditingTeamType] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchTeamTypes();
  }, []);

  // Filter team types based on search criteria
  useEffect(() => {
    let filtered = teamTypes;

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter(teamType => 
        teamType.Name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredTeamTypes(filtered);
  }, [teamTypes, searchTerm]);

  const fetchTeamTypes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiBase}/TeamTypes`);
      if (response.ok) {
        const data = await response.json();
        setTeamTypes(data);
        setFilteredTeamTypes(data);
      } else {
        setError('Failed to fetch team types');
      }
    } catch (err) {
      setError('Error fetching team types');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddTeamType = () => {
    setEditingTeamType(null);
    setIsModalOpen(true);
  };

  const handleEditTeamType = (teamType) => {
    setEditingTeamType(teamType);
    setIsModalOpen(true);
  };

  const handleDeleteTeamType = async (id) => {
    if (window.confirm('Are you sure you want to delete this team type?')) {
      try {
        const response = await fetch(`${apiBase}/TeamTypes/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          fetchTeamTypes();
        } else {
          alert('Failed to delete team type');
        }
      } catch (err) {
        alert('Error deleting team type');
        console.error('Error:', err);
      }
    }
  };

  const handleSaveTeamType = async (teamTypeData) => {
    try {
      const url = editingTeamType 
        ? `${apiBase}/TeamTypes/${editingTeamType.TeamTypeId}`
        : `${apiBase}/TeamTypes`;
      
      const method = editingTeamType ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(teamTypeData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setEditingTeamType(null);
        fetchTeamTypes();
      } else {
        alert('Failed to save team type');
      }
    } catch (err) {
      alert('Error saving team type');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading team types...</div>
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
          <Users className="page-icon" />
          <h1>Team Types</h1>
        </div>
        <button onClick={handleAddTeamType} className="btn btn-primary">
          <Plus className="btn-icon" />
          Add Team Type
        </button>
      </div>

      {/* Search Controls */}
      <div className="search-filters">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search team types by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
          <button
            onClick={() => setSearchTerm('')}
            className="btn btn-secondary"
          >
            Clear
          </button>
        </div>
      </div>

      <div className="content-grid">
        {filteredTeamTypes.length === 0 ? (
          <div className="empty-state">
            <Users className="empty-icon" />
            <h3>{teamTypes.length === 0 ? 'No team types found' : 'No team types match your search'}</h3>
            <p>{teamTypes.length === 0 ? 'Get started by adding your first team type.' : 'Try adjusting your search criteria.'}</p>
            {teamTypes.length === 0 && (
              <button onClick={handleAddTeamType} className="btn btn-primary">
                <Plus className="btn-icon" />
                Add Team Type
              </button>
            )}
          </div>
        ) : (
          filteredTeamTypes.map((teamType) => (
            <div key={teamType.TeamTypeId} className="card">
              <div className="card-header">
                <h3>{teamType.Name}</h3>
                <div className="card-actions">
                  <button 
                    onClick={() => handleEditTeamType(teamType)}
                    className="btn btn-sm btn-secondary"
                    title="Edit"
                  >
                    <Edit className="btn-icon" />
                  </button>
                  <button 
                    onClick={() => handleDeleteTeamType(teamType.TeamTypeId)}
                    className="btn btn-sm btn-danger"
                    title="Delete"
                  >
                    <Trash2 className="btn-icon" />
                  </button>
                </div>
              </div>
              <div className="card-body">
                <div className="card-stats">
                  <span className="stat">
                    <strong>ID:</strong> {teamType.TeamTypeId}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        title={editingTeamType ? 'Edit Team Type' : 'Add New Team Type'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingTeamType(null);
        }}
      >
        <TeamTypeForm
          initialData={editingTeamType}
          onSubmit={handleSaveTeamType}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingTeamType(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default TeamTypesComponent;
