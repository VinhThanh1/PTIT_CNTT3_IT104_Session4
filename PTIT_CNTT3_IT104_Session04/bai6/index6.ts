type Category = {
    id: string;
    name: string;
};

type Product = {
    id: string;
    name: string;
    price: number;
    category: Category;
    discount?: number,
};

const listProduct: Product[] = [
   {
        id: "01",
        name: "Áo sơ mi",
        price: 300000,
        discount: 20, 
        category: { id: "C01", name: "Thời trang nam" }
    },
    {
        id: "02",
        name: "Giày thể thao",
        price: 1200000,
        category: { id: "C02", name: "Giày dép" }
    },
    {
        id: "03",
        name: "Balo học sinh",
        price: 450000,
        discount: 10, 
        category: { id: "C03", name: "Phụ kiện" }
    }
];

function getFinalPrice(product : Product): number {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}

function infoProduct(product : Product): void {
    console.log(`Ten ${product.name}`);
    console.log(`Giá gốc: ${product.price.toLocaleString()} VND`);
    
    if (product.discount) {
        const finalPrice = getFinalPrice(product);
        console.log(`Giá sau giảm: ${finalPrice.toLocaleString()} VND`);
    }

    console.log(`Danh mục: ${product.category.name}`);
}

