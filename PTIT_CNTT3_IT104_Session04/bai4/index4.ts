function Union(value: string | number): void {
    if (typeof value === "string") {
        console.log(`${value.length} ký tự`)
    } else if (typeof value === "number") {
        if (value % 2 === 0) {
            console.log("Đây là số chẵn");
        } else {
            console.log("Đây là số lẻ");
            
        }
    } else {
        console.log("Kiểu dữ liệu không hợp lệ");    
    }
}