import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useNavigate } from 'react-router-dom';
import { Users, Building2, UsersRound, BarChart3, Menu, X, UserCheck, Settings } from 'lucide-react';

// Import your existing components
import DepartmentComponent from './components/department';
import EmployeeFormComponent from './components/employeeform';
import ModalComponent from './components/modal';
import TeamComponent from './components/team';
import EmployeeTypesComponent from './components/employeeTypes';
import TeamTypesComponent from './components/teamTypes';

// API Configuration
const API_BASE = 'https://localhost:44384/api';

// Dashboard Component
const Dashboard = () => {
  const [stats, setStats] = useState({
    employees: 0,
    departments: 0,
    teams: 0,
    employeeTypes: 0,
    teamTypes: 0
  });
  const [recentEmployees, setRecentEmployees] = useState([]);
  const [recentDepartments, setRecentDepartments] = useState([]);
  const [departmentStats, setDepartmentStats] = useState([]);
  const [employeeTypeStats, setEmployeeTypeStats] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    setLoading(true);
    try {
      const [empRes, deptRes, teamRes, empTypeRes, teamTypeRes] = await Promise.all([
        fetch(`${API_BASE}/Employees`),
        fetch(`${API_BASE}/Departments`),
        fetch(`${API_BASE}/Teams`),
        fetch(`${API_BASE}/EmployeeTypes`),
        fetch(`${API_BASE}/TeamTypes`)
      ]);

      if (empRes.ok) {
        const empData = await empRes.json();
        setStats(prev => ({ ...prev, employees: empData.length }));
        setRecentEmployees(empData.slice(0, 5));
        
        // Calculate employee type statistics
        const empTypeCounts = {};
        empData.forEach(emp => {
          const typeName = emp.EmployeeTypeName || 'Unknown';
          empTypeCounts[typeName] = (empTypeCounts[typeName] || 0) + 1;
        });
        setEmployeeTypeStats(Object.entries(empTypeCounts).map(([name, count]) => ({ name, count })));
      }
      if (deptRes.ok) {
        const deptData = await deptRes.json();
        setStats(prev => ({ ...prev, departments: deptData.length }));
        setRecentDepartments(deptData.slice(0, 5));
        setDepartmentStats(deptData);
      }
      if (teamRes.ok) {
        const teamData = await teamRes.json();
        setStats(prev => ({ ...prev, teams: teamData.length }));
      }
      if (empTypeRes.ok) {
        const empTypeData = await empTypeRes.json();
        setStats(prev => ({ ...prev, employeeTypes: empTypeData.length }));
      }
      if (teamTypeRes.ok) {
        const teamTypeData = await teamTypeRes.json();
        setStats(prev => ({ ...prev, teamTypes: teamTypeData.length }));
      }
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
    setLoading(false);
  };

  const StatCard = ({ icon: Icon, title, value, color }) => (
    <div className="stat-card">
      <div className={`stat-card-icon ${color}`}>
        <Icon className="w-6 h-6" />
      </div>
      <div className="stat-card-value">{value}</div>
      <div className="stat-card-label">{title}</div>
    </div>
  );

  if (loading) {
    return (
      <div className="page-container">
        <div className="loading">Loading dashboard...</div>
      </div>
    );
  }

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="page-title">
          <BarChart3 className="page-icon" />
          <h1>Dashboard</h1>
        </div>
      </div>

      <div className="dashboard-stats">
        <StatCard
          icon={Users}
          title="Total Employees"
          value={stats.employees}
          color="blue"
        />
        <StatCard
          icon={Building2}
          title="Departments"
          value={stats.departments}
          color="green"
        />
        <StatCard
          icon={UsersRound}
          title="Teams"
          value={stats.teams}
          color="purple"
        />
        <StatCard
          icon={UserCheck}
          title="Employee Types"
          value={stats.employeeTypes}
          color="orange"
        />
        <StatCard
          icon={Settings}
          title="Team Types"
          value={stats.teamTypes}
          color="teal"
        />
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h3>
            <Users className="section-icon" />
            Recent Employees
          </h3>
          {recentEmployees.length === 0 ? (
            <p className="text-gray-500">No employees found</p>
          ) : (
            <div className="space-y-2">
              {recentEmployees.map((emp) => (
                <div key={emp.Id} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">{emp.FirstName} {emp.LastName}</div>
                    <div className="text-sm text-gray-500">{emp.Email}</div>
                  </div>
                  <div className="text-sm text-gray-500">{emp.DepartmentName || 'No Department'}</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <h3>
            <Building2 className="section-icon" />
            Department Overview
          </h3>
          {departmentStats.length === 0 ? (
            <p className="text-gray-500">No departments found</p>
          ) : (
            <div className="space-y-2">
              {departmentStats.slice(0, 5).map((dept) => (
                <div key={dept.DepartmentId} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div>
                    <div className="font-medium">{dept.Name}</div>
                    <div className="text-sm text-gray-500">{dept.Description || 'No description'}</div>
                  </div>
                  <div className="text-sm text-gray-500">{dept.EmployeeCount || 0} employees</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="dashboard-sections">
        <div className="dashboard-section">
          <h3>
            <UserCheck className="section-icon" />
            Employee Type Distribution
          </h3>
          {employeeTypeStats.length === 0 ? (
            <p className="text-gray-500">No employee type data available</p>
          ) : (
            <div className="space-y-2">
              {employeeTypeStats.map((type, index) => (
                <div key={index} className="flex justify-between items-center p-2 bg-gray-50 rounded">
                  <div className="font-medium">{type.name}</div>
                  <div className="text-sm text-gray-500">{type.count} employees</div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="dashboard-section">
          <h3>
            <BarChart3 className="section-icon" />
            Quick Actions
          </h3>
          <div className="space-y-2">
            <Link to="/employees" className="block p-2 bg-blue-50 rounded hover:bg-blue-100 transition-colors">
              <div className="font-medium text-blue-800">Manage Employees</div>
              <div className="text-sm text-blue-600">Add, edit, or view employee information</div>
            </Link>
            <Link to="/departments" className="block p-2 bg-green-50 rounded hover:bg-green-100 transition-colors">
              <div className="font-medium text-green-800">Manage Departments</div>
              <div className="text-sm text-green-600">Organize your company structure</div>
            </Link>
            <Link to="/teams" className="block p-2 bg-purple-50 rounded hover:bg-purple-100 transition-colors">
              <div className="font-medium text-purple-800">Manage Teams</div>
              <div className="text-sm text-purple-600">Create and manage project teams</div>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

// Employees Page Component
const EmployeesPage = () => {
  return <EmployeeFormComponent apiBase={API_BASE} />;
};

// Departments Page Component
const DepartmentsPage = () => {
  return <DepartmentComponent apiBase={API_BASE} />;
};

// Teams Page Component
const TeamsPage = () => {
  return <TeamComponent apiBase={API_BASE} />;
};

// Employee Types Page Component
const EmployeeTypesPage = () => {
  return <EmployeeTypesComponent apiBase={API_BASE} />;
};

// Team Types Page Component
const TeamTypesPage = () => {
  return <TeamTypesComponent apiBase={API_BASE} />;
};

// Navigation Component
const Navigation = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const navigate = useNavigate();

  const NavItem = ({ to, icon: Icon, label }) => (
    <Link
      to={to}
      onClick={() => setMobileMenuOpen(false)}
      className="nav-link"
    >
      <Icon className="nav-icon" />
      <span>{label}</span>
    </Link>
  );

  return (
    <nav className={`navigation ${mobileMenuOpen ? 'mobile-open' : ''}`}>
      <ul className="nav-list">
        <li className="nav-item">
          <NavItem to="/" icon={BarChart3} label="Dashboard" />
        </li>
        <li className="nav-item">
          <NavItem to="/employees" icon={Users} label="Employees" />
        </li>
        <li className="nav-item">
          <NavItem to="/departments" icon={Building2} label="Departments" />
        </li>
        <li className="nav-item">
          <NavItem to="/teams" icon={UsersRound} label="Teams" />
        </li>
        <li className="nav-item">
          <NavItem to="/employee-types" icon={UserCheck} label="Employee Types" />
        </li>
        <li className="nav-item">
          <NavItem to="/team-types" icon={Settings} label="Team Types" />
        </li>
      </ul>
    </nav>
  );
};

// Main App Component
const App = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <Router>
      <div className="app-container">
        {/* Header */}
        <header className="app-header">
          <div className="header-content">
            <Link to="/" className="app-title">
              <BarChart3 className="w-8 h-8" />
              <h1>
  <span style={{ color: "white" }}>Employee Management</span>
</h1>

            </Link>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="mobile-menu-button"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </header>

        <div className="main-content">
          <Navigation mobileMenuOpen={mobileMenuOpen} setMobileMenuOpen={setMobileMenuOpen} />
          
          {/* Main Content */}
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/employees" element={<EmployeesPage />} />
              <Route path="/departments" element={<DepartmentsPage />} />
              <Route path="/teams" element={<TeamsPage />} />
              <Route path="/employee-types" element={<EmployeeTypesPage />} />
              <Route path="/team-types" element={<TeamTypesPage />} />
            </Routes>
          </main>
        </div>
      </div>
    </Router>
  );
};

export default App;