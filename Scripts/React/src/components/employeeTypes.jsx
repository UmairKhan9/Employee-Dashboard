import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, UserCheck } from 'lucide-react';
import Modal from './modal';

function EmployeeTypeForm({ initialData, onSubmit, onCancel }) {
  // Initialize form state
  const [formData, setFormData] = useState({
    employeeTypeId: initialData?.EmployeeTypeId || 0,
    name: initialData?.Name || '',
  });

  // Update state if initialData changes
  useEffect(() => {
    if (initialData) {
      setFormData({
        employeeTypeId: initialData.EmployeeTypeId,
        name: initialData.Name || '',
      });
    } else {
      setFormData({ employeeTypeId: 0, name: '' });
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
    if (formData.employeeTypeId === 0) {
      delete dataToSend.employeeTypeId;
    }
    onSubmit(dataToSend);
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <div className="form-group">
        <label htmlFor="name">Employee Type Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter employee type name"
          required
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Save Employee Type</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

const EmployeeTypesComponent = ({ apiBase }) => {
  const [employeeTypes, setEmployeeTypes] = useState([]);
  const [filteredEmployeeTypes, setFilteredEmployeeTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployeeType, setEditingEmployeeType] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchEmployeeTypes();
  }, []);

  // Filter employee types based on search criteria
  useEffect(() => {
    let filtered = employeeTypes;

    // Search by name
    if (searchTerm) {
      filtered = filtered.filter(empType => 
        empType.Name.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    setFilteredEmployeeTypes(filtered);
  }, [employeeTypes, searchTerm]);

  const fetchEmployeeTypes = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiBase}/EmployeeTypes`);
      if (response.ok) {
        const data = await response.json();
        setEmployeeTypes(data);
        setFilteredEmployeeTypes(data);
      } else {
        setError('Failed to fetch employee types');
      }
    } catch (err) {
      setError('Error fetching employee types');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployeeType = () => {
    setEditingEmployeeType(null);
    setIsModalOpen(true);
  };

  const handleEditEmployeeType = (employeeType) => {
    setEditingEmployeeType(employeeType);
    setIsModalOpen(true);
  };

  const handleDeleteEmployeeType = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee type?')) {
      try {
        const response = await fetch(`${apiBase}/EmployeeTypes/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          fetchEmployeeTypes();
        } else {
          alert('Failed to delete employee type');
        }
      } catch (err) {
        alert('Error deleting employee type');
        console.error('Error:', err);
      }
    }
  };

  const handleSaveEmployeeType = async (employeeTypeData) => {
    try {
      const url = editingEmployeeType 
        ? `${apiBase}/EmployeeTypes/${editingEmployeeType.EmployeeTypeId}`
        : `${apiBase}/EmployeeTypes`;
      
      const method = editingEmployeeType ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employeeTypeData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setEditingEmployeeType(null);
        fetchEmployeeTypes();
      } else {
        alert('Failed to save employee type');
      }
    } catch (err) {
      alert('Error saving employee type');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading employee types...</div>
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
          <UserCheck className="page-icon" />
          <h1>Employee Types</h1>
        </div>
        <button onClick={handleAddEmployeeType} className="btn btn-primary">
          <Plus className="btn-icon" />
          Add Employee Type
        </button>
      </div>

      {/* Search Controls */}
      <div className="search-filters">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search employee types by name..."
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
        {filteredEmployeeTypes.length === 0 ? (
          <div className="empty-state">
            <UserCheck className="empty-icon" />
            <h3>{employeeTypes.length === 0 ? 'No employee types found' : 'No employee types match your search'}</h3>
            <p>{employeeTypes.length === 0 ? 'Get started by adding your first employee type.' : 'Try adjusting your search criteria.'}</p>
            {employeeTypes.length === 0 && (
              <button onClick={handleAddEmployeeType} className="btn btn-primary">
                <Plus className="btn-icon" />
                Add Employee Type
              </button>
            )}
          </div>
        ) : (
          filteredEmployeeTypes.map((employeeType) => (
            <div key={employeeType.EmployeeTypeId} className="card">
              <div className="card-header">
                <h3>{employeeType.Name}</h3>
                <div className="card-actions">
                  <button 
                    onClick={() => handleEditEmployeeType(employeeType)}
                    className="btn btn-sm btn-secondary"
                    title="Edit"
                  >
                    <Edit className="btn-icon" />
                  </button>
                  <button 
                    onClick={() => handleDeleteEmployeeType(employeeType.EmployeeTypeId)}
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
                    <strong>ID:</strong> {employeeType.EmployeeTypeId}
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        title={editingEmployeeType ? 'Edit Employee Type' : 'Add New Employee Type'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEmployeeType(null);
        }}
      >
        <EmployeeTypeForm
          initialData={editingEmployeeType}
          onSubmit={handleSaveEmployeeType}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingEmployeeType(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default EmployeeTypesComponent;
