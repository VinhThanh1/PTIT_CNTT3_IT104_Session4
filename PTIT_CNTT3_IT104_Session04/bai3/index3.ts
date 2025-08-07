interface Student {
    name: string,
    age: number,
    email: string;
}

const student: Student = {
    name: "Thanh",
    age: 20,
    email: "thanh@gmail.com"
};

function introduce(sv: Student): void {
    console.log(`Tên tôi là ${sv.name}, tôi ${sv.age} tuổi và email của tôi là ${sv.email}.`);
}
introduce(student);