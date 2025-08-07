function processInput(input: string | number | boolean): void {
    // Nếu input là chuỗi 
    if (typeof input === "string") {
        // Kiểm tra xem chuỗi có phải là số hay không
        const isNumberString = /^\d+$/.test(input);

        if (isNumberString) {
            // Chuyển chuỗi thành số và in bình phương
            const num = Number(input);
            console.log("Bình phương:", num * num);
        } else {
            // Đếm số ký tự chữ cái
            const lettersOnly = input.match(/[a-zA-Z]/g); // regex tìm các chữ cái
            const letterCount = lettersOnly ? lettersOnly.length : 0;
            console.log(`Số ký tự chữ cái: ${letterCount}`);
        }
    }

    // Nếu input là số 
    else if (typeof input === "number") {
        if (input % 1 !== 0 || input < 2) {
            console.log("Không phải số nguyên tố");
            return;
        }

        let isPrime = true;
        for (let i = 2; i <= Math.sqrt(input); i++) {
            if (input % i === 0) {
                isPrime = false;
                break;
            }
        }

        if (isPrime) {
            console.log("Là số nguyên tố");
        } else {
            console.log("Không phải số nguyên tố");
        }
    }

    // Nếu input là boolean 
    else if (typeof input === "boolean") {
        if (input) {
            console.log("Giá trị là true - tiến hành xử lý");
        } else {
            console.log("Giá trị là false - dừng xử lý");
        }
    }
}
