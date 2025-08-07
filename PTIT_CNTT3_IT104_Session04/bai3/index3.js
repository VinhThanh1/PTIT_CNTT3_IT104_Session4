var student = {
    name: "Thanh",
    age: 20,
    email: "thanh@gmail.com"
};
function introduce(sv) {
    console.log("T\u00EAn t\u00F4i l\u00E0 ".concat(sv.name, ", t\u00F4i ").concat(sv.age, " tu\u1ED5i v\u00E0 email c\u1EE7a t\u00F4i l\u00E0 ").concat(sv.email, "."));
}
introduce(student);
