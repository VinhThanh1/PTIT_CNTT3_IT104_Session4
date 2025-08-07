var listProduct = [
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
function getFinalPrice(product) {
    if (product.discount) {
        return product.price * (1 - product.discount / 100);
    }
    return product.price;
}
function infoProduct(product) {
    console.log("Ten ".concat(product.name));
    console.log("Gi\u00E1 g\u1ED1c: ".concat(product.price.toLocaleString(), " VND"));
    if (product.discount) {
        var finalPrice = getFinalPrice(product);
        console.log("Gi\u00E1 sau gi\u1EA3m: ".concat(finalPrice.toLocaleString(), " VND"));
    }
    console.log("Danh m\u1EE5c: ".concat(product.category.name));
}
