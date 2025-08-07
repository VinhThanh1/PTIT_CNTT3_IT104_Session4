interface Person {
    name: string,
    age: number;
}

interface Employee {
    employeeId: string,
    department: string;
}

type StaffMember = Person & Employee;

function info(staff:StaffMember): void {
    console.log(`Nhân viên: ${staff.name} (${staff.age} tuổi), Mã nhân viên: ${staff.employeeId} - Phòng: ${staff.department}`);
}

const staff1: StaffMember = {
    name: "Vĩnh Thành",
    age: 19,
    employeeId: "001",
    department: "IT"
};

info(staff1);