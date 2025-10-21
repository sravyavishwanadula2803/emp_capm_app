using employeeApp from '../db/schema';

service EmployeeService @(path:'/employee-service') {
    entity Employees as projection on employeeApp.Employee;
}
