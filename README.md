# Employee Management System

A comprehensive full-stack employee management application built with ASP.NET Web API backend and React frontend.

## 🚀 Features

### Backend (ASP.NET Web API)
- **RESTful API** with full CRUD operations
- **Entity Framework** for database management
- **Multiple Controllers** for different entities:
  - Employees
  - Departments
  - Teams
  - Employee Types
  - Team Types
- **CORS enabled** for frontend integration
- **Data validation** and error handling

### Frontend (React)
- **Multi-page SPA** with React Router
- **Modern UI** with responsive design
- **Search and filtering** on all pages
- **Dashboard** with analytics and quick actions
- **Modal forms** for add/edit operations
- **Real-time data** updates

## 📋 Pages

1. **Dashboard** - Overview with statistics and quick actions
2. **Employees** - Manage employee information with search and filters
3. **Departments** - Organize company structure
4. **Teams** - Create and manage project teams
5. **Employee Types** - Define employee classifications
6. **Team Types** - Categorize team types

## 🛠️ Technology Stack

### Backend
- ASP.NET Web API
- Entity Framework
- SQL Server
- C#

### Frontend
- React 17
- React Router
- Lucide React (Icons)
- CSS3 with modern features
- Webpack for bundling

## 🚀 Getting Started

### Prerequisites
- .NET Framework 4.8 or later
- Visual Studio 2019 or later
- Node.js 14 or later
- SQL Server

### Backend Setup

1. **Open the solution** in Visual Studio
2. **Update connection string** in `Web.config`:
   ```xml
   <connectionStrings>
     <add name="DefaultConnection" 
          connectionString="Data Source=YOUR_SERVER;Initial Catalog=EmployeeDB;Integrated Security=True" 
          providerName="System.Data.SqlClient" />
   </connectionStrings>
   ```

3. **Run Entity Framework migrations**:
   ```bash
   Update-Database
   ```

4. **Build and run** the project (F5 in Visual Studio)

### Frontend Setup

1. **Navigate to the project directory**:
   ```bash
   cd Scripts/React
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm start
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

## 🔧 Configuration

### API Configuration
The frontend is configured to connect to the backend API at `https://localhost:44384/api`. Update this in:
- `Scripts/React/src/App.jsx` (line 14)
- `Scripts/React/src/test-api.js` (line 2)

### Webpack Configuration
The webpack configuration is set up for development with hot reloading and production builds. Key settings:
- **Development server**: Port 3001
- **Backend proxy**: Port 44384
- **Hot reloading**: Enabled for development

## 📊 Database Schema

### Entities
- **Employee**: Id, FirstName, LastName, Email, DepartmentId, EmployeeTypeId
- **Department**: DepartmentId, Name, Description, EmployeeCount (calculated)
- **Team**: TeamId, Name, Description, TeamTypeId
- **EmployeeType**: EmployeeTypeId, Name
- **TeamType**: TeamTypeId, Name

### Relationships
- Employee → Department (Many-to-One, optional)
- Employee → EmployeeType (Many-to-One, required)
- Team → TeamType (Many-to-One, required)

## 🎨 UI Features

### Responsive Design
- Mobile-first approach
- Collapsible navigation on mobile
- Responsive grid layouts
- Touch-friendly interface

### Search and Filtering
- **Employees**: Search by name/email, filter by department/type
- **Departments**: Search by name/description
- **Teams**: Search by name/description, filter by team type
- **Types**: Search by name

### Dashboard Analytics
- Real-time statistics
- Employee type distribution
- Department overview
- Quick action links

## 🔍 API Endpoints

### Employees
- `GET /api/Employees` - Get all employees
- `POST /api/Employees` - Create employee
- `PUT /api/Employees/{id}` - Update employee
- `DELETE /api/Employees/{id}` - Delete employee

### Departments
- `GET /api/Departments` - Get all departments
- `GET /api/Departments/{id}` - Get department by ID
- `POST /api/Departments` - Create department
- `PUT /api/Departments/{id}` - Update department
- `DELETE /api/Departments/{id}` - Delete department

### Teams
- `GET /api/Teams` - Get all teams
- `GET /api/Teams/{id}` - Get team by ID
- `POST /api/Teams` - Create team
- `PUT /api/Teams/{id}` - Update team
- `DELETE /api/Teams/{id}` - Delete team

### Employee Types
- `GET /api/EmployeeTypes` - Get all employee types
- `POST /api/EmployeeTypes` - Create employee type
- `PUT /api/EmployeeTypes/{id}` - Update employee type
- `DELETE /api/EmployeeTypes/{id}` - Delete employee type

### Team Types
- `GET /api/TeamTypes` - Get all team types
- `POST /api/TeamTypes` - Create team type
- `PUT /api/TeamTypes/{id}` - Update team type
- `DELETE /api/TeamTypes/{id}` - Delete team type

## 🧪 Testing

### API Testing
Use the included test script:
```javascript
// In browser console
testApiConnection();
```

### Manual Testing
1. Start both backend and frontend
2. Navigate to `http://localhost:3001`
3. Test all CRUD operations
4. Verify search and filtering
5. Check responsive design

## 🚀 Deployment

### Backend Deployment
1. Publish the Web API project
2. Deploy to IIS or Azure
3. Update connection strings for production
4. Configure CORS for production domain

### Frontend Deployment
1. Run `npm run build`
2. Deploy the `dist` folder to your web server
3. Update API base URL for production
4. Configure web server for SPA routing

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📝 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
1. Check the documentation
2. Review the code comments
3. Open an issue on GitHub
4. Contact the development team

## 🔄 Version History

### v1.0.0
- Initial release
- Full CRUD operations
- Multi-page React frontend
- Search and filtering
- Responsive design
- Dashboard analytics

---

**Happy coding! 🎉**
