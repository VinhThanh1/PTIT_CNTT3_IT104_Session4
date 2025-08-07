function Union(value) {
    if (typeof value === "string") {
        console.log("".concat(value.length, " k\u00FD t\u1EF1"));
    }
    else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("Đây là số chẵn");
        }
        else {
            console.log("Đây là số lẻ");
        }
    }
    else {
        console.log("Kiểu dữ liệu không hợp lệ");
    }
}
