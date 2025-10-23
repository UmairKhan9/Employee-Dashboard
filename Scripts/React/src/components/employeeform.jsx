import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Users } from 'lucide-react';
import Modal from './modal';

function EmployeeForm({ initialData, departments, employeeTypes, onSubmit, onCancel }) {
  // Initialize form state with initialData (for editing) or empty strings (for adding)
  const [formData, setFormData] = useState({
    id: initialData?.Id || 0, // Keep track of ID for edits
    firstName: initialData?.FirstName || '',
    lastName: initialData?.LastName || '',
    email: initialData?.Email || '',
    departmentId: initialData?.DepartmentId || '',
    employeeTypeId: initialData?.EmployeeTypeId || '',
  });

  // Update form data if initialData changes (e.g., opening edit modal again)
  useEffect(() => {
    if (initialData) {
      setFormData({
        id: initialData.Id,
        firstName: initialData.FirstName || '',
        lastName: initialData.LastName || '',
        email: initialData.Email || '',
        departmentId: initialData.DepartmentId || '',
        employeeTypeId: initialData.EmployeeTypeId || '',
      });
    } else {
      // Reset form if opening for 'add'
      setFormData({ id: 0, firstName: '', lastName: '', email: '', departmentId: '', employeeTypeId: '' });
    }
  }, [initialData]);

  // Generic handler for input changes
  const handleChange = (e) => {
    const { name, value } = e.target;
    // Ensure IDs are stored as numbers if not empty, otherwise null for DepartmentId
    const updatedValue = (name === 'departmentId' || name === 'employeeTypeId') && value !== ''
                         ? parseInt(value, 10)
                         : (name === 'departmentId' && value === '') ? null : value;
    setFormData(prev => ({ ...prev, [name]: updatedValue }));
  };

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    // Pass the current form data up to the App component's handleSave
    // Ensure IDs are numbers
     const dataToSend = { ...formData };
    // Don't send the 'id' property itself for 'add', backend assigns it
    if (formData.id === 0) {
      delete dataToSend.id;
    }

    onSubmit(dataToSend);
  };

  return (
    <form onSubmit={handleSubmit} className="modal-form">
      <div className="form-group">
        <label htmlFor="firstName">First Name</label>
        <input
          id="firstName"
          name="firstName"
          value={formData.firstName}
          onChange={handleChange}
          placeholder="Enter first name"
          required
        />
      </div>
      <div className="form-group">
        <label htmlFor="lastName">Last Name</label>
        <input
          id="lastName"
          name="lastName"
          value={formData.lastName}
          onChange={handleChange}
          placeholder="Enter last name"
        />
      </div>
      <div className="form-group">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          placeholder="Enter email address"
          type="email"
          required
        />
      </div>

      {/* Department Dropdown */}
      <div className="form-group">
        <label htmlFor="departmentId">Department</label>
        <select
          id="departmentId"
          name="departmentId"
          value={formData.departmentId || ''} // Handle potential null/undefined value
          onChange={handleChange}
        >
          <option value="">-- Select Department --</option>
          {/* Map through departments passed as props */}
          {departments.map(d => (
            <option key={d.DepartmentId} value={d.DepartmentId}>{d.Name}</option>
          ))}
        </select>
      </div>

      {/* Employee Type Dropdown */}
      <div className="form-group">
        <label htmlFor="employeeTypeId">Employee Type</label>
        <select
          id="employeeTypeId"
          name="employeeTypeId"
          value={formData.employeeTypeId}
          onChange={handleChange}
          required
        >
          <option value="">-- Select Type --</option>
          {/* Map through employeeTypes passed as props */}
          {employeeTypes.map(et => (
            <option key={et.EmployeeTypeId} value={et.EmployeeTypeId}>{et.Name}</option>
          ))}
        </select>
      </div>

      {/* Action buttons */}
      <div className="form-actions">
        <button type="submit" className="btn btn-primary">Save Employee</button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

const EmployeeFormComponent = ({ apiBase }) => {
  const [employees, setEmployees] = useState([]);
  const [filteredEmployees, setFilteredEmployees] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [employeeTypes, setEmployeeTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDepartment, setFilterDepartment] = useState('');
  const [filterEmployeeType, setFilterEmployeeType] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  // Filter employees based on search and filter criteria
  useEffect(() => {
    let filtered = employees;

    // Search by name or email
    if (searchTerm) {
      filtered = filtered.filter(emp => 
        `${emp.FirstName} ${emp.LastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
        emp.Email.toLowerCase().includes(searchTerm.toLowerCase())
      );
    }

    // Filter by department
    if (filterDepartment) {
      filtered = filtered.filter(emp => emp.DepartmentId == filterDepartment);
    }

    // Filter by employee type
    if (filterEmployeeType) {
      filtered = filtered.filter(emp => emp.EmployeeTypeId == filterEmployeeType);
    }

    setFilteredEmployees(filtered);
  }, [employees, searchTerm, filterDepartment, filterEmployeeType]);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [empRes, deptRes, empTypeRes] = await Promise.all([
        fetch(`${apiBase}/Employees`),
        fetch(`${apiBase}/Departments`),
        fetch(`${apiBase}/EmployeeTypes`)
      ]);

      if (empRes.ok) {
        const empData = await empRes.json();
        setEmployees(empData);
        setFilteredEmployees(empData);
      } else {
        setError('Failed to fetch employees');
      }

      if (deptRes.ok) {
        const deptData = await deptRes.json();
        setDepartments(deptData);
      }

      if (empTypeRes.ok) {
        const empTypeData = await empTypeRes.json();
        setEmployeeTypes(empTypeData);
      }
    } catch (err) {
      setError('Error fetching data');
      console.error('Error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddEmployee = () => {
    setEditingEmployee(null);
    setIsModalOpen(true);
  };

  const handleEditEmployee = (employee) => {
    setEditingEmployee(employee);
    setIsModalOpen(true);
  };

  const handleDeleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        const response = await fetch(`${apiBase}/Employees/${id}`, {
          method: 'DELETE'
        });
        if (response.ok) {
          fetchData(); // Refresh the list
        } else {
          alert('Failed to delete employee');
        }
      } catch (err) {
        alert('Error deleting employee');
        console.error('Error:', err);
      }
    }
  };

  const handleSaveEmployee = async (employeeData) => {
    try {
      const url = editingEmployee 
        ? `${apiBase}/Employees/${editingEmployee.Id}`
        : `${apiBase}/Employees`;
      
      const method = editingEmployee ? 'PUT' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(employeeData),
      });

      if (response.ok) {
        setIsModalOpen(false);
        setEditingEmployee(null);
        fetchData(); // Refresh the list
      } else {
        alert('Failed to save employee');
      }
    } catch (err) {
      alert('Error saving employee');
      console.error('Error:', err);
    }
  };

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading employees...</div>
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
          <h1>Employees</h1>
        </div>
        <button onClick={handleAddEmployee} className="btn btn-primary">
          <Plus className="btn-icon" />
          Add Employee
        </button>
      </div>

      {/* Search and Filter Controls */}
      <div className="search-filters">
        <div className="search-group">
          <input
            type="text"
            placeholder="Search employees by name or email..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <select
            value={filterDepartment}
            onChange={(e) => setFilterDepartment(e.target.value)}
            className="filter-select"
          >
            <option value="">All Departments</option>
            {departments.map(dept => (
              <option key={dept.DepartmentId} value={dept.DepartmentId}>
                {dept.Name}
              </option>
            ))}
          </select>
          <select
            value={filterEmployeeType}
            onChange={(e) => setFilterEmployeeType(e.target.value)}
            className="filter-select"
          >
            <option value="">All Employee Types</option>
            {employeeTypes.map(empType => (
              <option key={empType.EmployeeTypeId} value={empType.EmployeeTypeId}>
                {empType.Name}
              </option>
            ))}
          </select>
          <button
            onClick={() => {
              setSearchTerm('');
              setFilterDepartment('');
              setFilterEmployeeType('');
            }}
            className="btn btn-secondary"
          >
            Clear Filters
          </button>
        </div>
      </div>

      <div className="content-grid">
        {filteredEmployees.length === 0 ? (
          <div className="empty-state">
            <Users className="empty-icon" />
            <h3>{employees.length === 0 ? 'No employees found' : 'No employees match your search'}</h3>
            <p>{employees.length === 0 ? 'Get started by adding your first employee.' : 'Try adjusting your search or filter criteria.'}</p>
            {employees.length === 0 && (
              <button onClick={handleAddEmployee} className="btn btn-primary">
                <Plus className="btn-icon" />
                Add Employee
              </button>
            )}
          </div>
        ) : (
          filteredEmployees.map((employee) => (
            <div key={employee.Id} className="card">
              <div className="card-header">
                <h3>{employee.FirstName} {employee.LastName}</h3>
                <div className="card-actions">
                  <button 
                    onClick={() => handleEditEmployee(employee)}
                    className="btn btn-sm btn-secondary"
                    title="Edit"
                  >
                    <Edit className="btn-icon" />
                  </button>
                  <button 
                    onClick={() => handleDeleteEmployee(employee.Id)}
                    className="btn btn-sm btn-danger"
                    title="Delete"
                  >
                    <Trash2 className="btn-icon" />
                  </button>
                </div>
              </div>
              <div className="card-body">
                <p className="card-email">{employee.Email}</p>
                <div className="card-stats">
                  <span className="stat">
                    <strong>{employee.DepartmentName || 'No Department'}</strong>
                  </span>
                  <span className="stat">
                    <strong>{employee.EmployeeTypeName}</strong>
                  </span>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Modal for Add/Edit */}
      <Modal
        title={editingEmployee ? 'Edit Employee' : 'Add New Employee'}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setEditingEmployee(null);
        }}
      >
        <EmployeeForm
          initialData={editingEmployee}
          departments={departments}
          employeeTypes={employeeTypes}
          onSubmit={handleSaveEmployee}
          onCancel={() => {
            setIsModalOpen(false);
            setEditingEmployee(null);
          }}
        />
      </Modal>
    </div>
  );
};

export default EmployeeFormComponent;