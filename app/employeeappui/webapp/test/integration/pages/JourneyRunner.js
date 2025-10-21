sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"employeeappui/test/integration/pages/EmployeesList",
	"employeeappui/test/integration/pages/EmployeesObjectPage"
], function (JourneyRunner, EmployeesList, EmployeesObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('employeeappui') + '/test/flpSandbox.html#employeeappui-tile',
        pages: {
			onTheEmployeesList: EmployeesList,
			onTheEmployeesObjectPage: EmployeesObjectPage
        },
        async: true
    });

    return runner;
});

