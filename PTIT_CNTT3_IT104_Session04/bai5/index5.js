function info(staff) {
    console.log("Nh\u00E2n vi\u00EAn: ".concat(staff.name, " (").concat(staff.age, " tu\u1ED5i), M\u00E3 nh\u00E2n vi\u00EAn: ").concat(staff.employeeId, " - Ph\u00F2ng: ").concat(staff.department));
}
var staff1 = {
    name: "Vĩnh Thành",
    age: 19,
    employeeId: "001",
    department: "IT"
};
info(staff1);
