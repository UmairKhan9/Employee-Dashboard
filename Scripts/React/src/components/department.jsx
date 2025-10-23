import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Building2 } from 'lucide-react';
import Modal from './modal';

function DepartmentForm({ initialData, onSubmit, onCancel }) {
  // Initialize form state
  const [formData, setFormData] = useState({
    departmentId: initialData?.DepartmentId || 0,
    name: initialData?.Name || '',
    description: initialData?.Description || '',
  });

  // Update state if initialData changes
   useEffect(() => {
    if (initialData) {
      setFormData({
        departmentId: initialData.DepartmentId,
        name: initialData.Name || '',
        description: initialData.Description || '',
      });
    } else {
       setFormData({ departmentId: 0, name: '', description: ''});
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
    if (formData.departmentId === 0) {
      delete dataToSend.departmentId;
    }
    onSubmit(dataToSend); // Pass data to parent handler
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <div className="form-group">
        <label htmlFor="name">Department Name</label>
        <input
          id="name"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Enter department name"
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
          placeholder="Enter department description"
          rows="3"
        />
      </div>

      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Save Department</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

const DepartmentComponent = ({ apiBase }) => {
  const [departments, setDepartments] = useState([]);
  const [filteredDepartments, setFilteredDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingDepartment, setEditingDepartment] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchDepartments();
  }, []);

  // Filter departments based on search criteria
  useEffect(() => {
    let filtered = departments;

    // Search by name or description
    if (searchTerm) {
      filtered = filtered.filter(dept => 
        dept.Name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (dept.Description && dept.Description.toLowerCase().includes(searchTerm.toLowerCase()))
      );
    }

    setFilteredDepartments(filtered);
  }, [departments, searchTerm]);

  const fetchDepartments = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${apiBase}/Departments`);
      if (response.ok) {
        const data = await response.json();
        setDepartments(data);
        setFilteredDepartments(data);
      } else {
        setError('Failed to fetch departments');
      }
    } catch (err) {
      setError('Error fetching departments');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddDepartment = () => {
    setEditingDepartment(null);
    setIsModalOpen(true);
  };

  const handleEditDepartment = (department) => {
    setEditingDepartment(department);
    setIsModalOpen(true);
  };

  const handleDeleteDepartment = async (id) => {
    if (window.confirm('Are you sure you want to delete this department?')) {
      try {
        const response = await fetch(`${apiBase}/Departments/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          fetchDepartments(); // Refresh the list
        } else {
          alert('Failed to delete department');
        }
      } catch (err) {
        alert('Error deleting department');
        console.error('Error:', err);
      }
    }
  };

  const handleSaveDepartment = async (departmentData) => {
    try {
      const url = editingDepartment 
        ? `${apiBase}/Departments/${editingDepartment.DepartmentId}`
        : `${apiBase}/Departments`;
      
      const method = editingDepartment ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(departmentData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setEditingDepartment(null);
        fetchDepartments(); // Refresh the list
      } else {
        alert('Failed to save department');
      }
    } catch (err) {
      alert('Error saving department');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading departments...</div>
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
          <Building2 className="page-icon" />
          <h1>Departments</h1>
        </div>
        <button onClick={handleAddDepartment} className="btn btn-primary">
          <Plus className="btn-icon" />
          Add Department
        </button>
      </div>

      {/* Search Controls */}
      <div className="search-filters">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search departments by name or description..."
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
        {filteredDepartments.length === 0 ? (
          <div className="empty-state">
            <Building2 className="empty-icon" />
            <h3>{departments.length === 0 ? 'No departments found' : 'No departments match your search'}</h3>
            <p>{departments.length === 0 ? 'Get started by adding your first department.' : 'Try adjusting your search criteria.'}</p>
            {departments.length === 0 && (
              <button onClick={handleAddDepartment} className="btn btn-primary">
                <Plus className="btn-icon" />
                Add Department
              </button>
            )}
          </div>
        ) : (
          filteredDepartments.map((dept) => (
            <div key={dept.DepartmentId} className="card">
              <div className="card-header">
                <h3>{dept.Name}</h3>
                <div className="card-actions">
                  <button 
                    onClick={() => handleEditDepartment(dept)}
                    className="btn btn-sm btn-secondary"
                    title="Edit"
                  >
                    <Edit className="btn-icon" />
                  </button>
                  <button 
                    onClick={() => handleDeleteDepartment(dept.DepartmentId)}
                    className="btn btn-sm btn-danger"
                    title="Delete"
                  >
                    <Trash2 className="btn-icon" />
                  </button>
                </div>
              </div>
              <div className="card-body">
                <p className="card-description">{dept.Description || 'No description provided'}</p>
                <div className="card-stats">
                  <span className="stat">
                    <strong>{dept.EmployeeCount || 0}</strong> employees
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        title={editingDepartment ? 'Edit Department' : 'Add New Department'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingDepartment(null);
        }}
      >
        <DepartmentForm
          initialData={editingDepartment}
          onSubmit={handleSaveDepartment}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingDepartment(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default DepartmentComponent;