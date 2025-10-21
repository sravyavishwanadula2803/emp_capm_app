namespace employeeApp;

entity Employee {
    key ID         : Integer;
        FirstName  : String(100);
        LastName   : String(100);
        Email      : String(100);
        Department : String(100);
        Salary     : Decimal(15,2);
        JoiningDate: Date;
}
