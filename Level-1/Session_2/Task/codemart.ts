/*
 * Part 0 - The Buggy JavaScript
/*function calculateOrderTotal(items, discount){
    let total=0;
    for(let item of items){
        total+=item.price*item.quantity;
    }
    return total-discount;
}
let order = {
    customer: "Layla",
    items: [
        { price: "250 EGP", quantity: 2 },
        { price: 100, quantity: 1 }
    ]
};
console.log(calculateOrderTotal(order.items,"50"));
console.log(order.shippingAddress.city);
*/

// ============================================================
// Part 1 - Add Types
// ============================================================

type item={
price:number;
quantity:number;
};
/*function calculateOrderTotal(items:item[],discount:number):number{
    let total=0;
    for(let item of items){
        total+=item.price*item.quantity;
    }
    return total-discount;
}*/
/*
// Buggy order - intentionally invalid

let order = {
    customer: "Layla",
    items: [
        { price: "250 EGP", quantity: 2 },
        { price: 100, quantity: 1 }
    ]
};

console.log(calculateOrderTotal(order.items, "50"));
console.log(order.shippingAddress.city);
*/


// ============================================================
// Part 2 - Order Status
// ============================================================

type orderStatus=|"pending"|"shipped"|"delivered"|"cancelled";
function canCancelOrder(status: orderStatus): boolean{
      return status === "pending" || status === "shipped";
}
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
// console.log(canCancelOrder("refunded"));






// ============================================================
// Part 3 - Warehouse Bins
// ============================================================

console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered"));
// console.log(canCancelOrder("refunded"));

type WarehouseBin=[number,number];
let bin:WarehouseBin=[4,12];
console.log(bin);
/*let bin2 :WarehouseBin=[12, "A"];
console.log(bin2);
*/


// ============================================================
// Part 4 - Products and Orders
// ============================================================


// a) Interfaces //
interface Product{
    id: string;
    name: string;
    price: number;
    costPrice: number;
}

interface OrderItem {
    product: Product;
    quantity: number;
}

interface Order {
    id: string;
    customer: string;
    items: OrderItem[];
    status: orderStatus;
    shippedAt?: string;
    readonly createdAt: string;
}

// b) Create some data //
let product:Product={
 id:"11",
 name:"laptop",
 price:25000,
 costPrice:5000
}
let pendingOrder:Order={
      id: "12",
    customer:"Layla",
    status:"pending",
    createdAt:new Date().toISOString(),
    items:[{product:product,quantity:2}],
}

// c) Ship it //
pendingOrder.status = "shipped";
pendingOrder.shippedAt = new Date().toISOString();
console.log(pendingOrder);
// pendingOrder.status = "refunded";


// d) Test `readonly` //
// pendingOrder.createdAt = "2020-01-01";

// e) Update the total function //

function calculateOrderTotal(items: OrderItem[], discount:number= 0): number{
       let total = 0;

    for (let item of items) {
        total += item.product.price * item.quantity;
    }

    return total - discount;
}
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing
// ============================================================
function findProductById(id: string | number): Product | undefined {
    let searchId: string;
    if (typeof id === "number") {
        searchId = id.toString();
    } else {
        searchId = id;
    }
    if (searchId === product.id) {
        return product;
    }
    return undefined;
}
let result1 = findProductById("11");
let result2 = findProductById(101);
if (result1) {
    console.log(result1);
} else {
    console.log("Product not found");
}
if (result2) {
    console.log(result2);
} else {
    console.log("Product not found");
}






// ============================================================
// Part 6 - Generics
// ============================================================

function getFirst<T>(items:T[]): T|undefined {
    return items[0];
}
console.log(getFirst(pendingOrder.items));
console.log(getFirst(["Apple", "Orange", "Banana"]));
console.log(getFirst([] as string[]));
interface ApiResponse<T> {
  data: T;
  message: string;
}
let orderResponse:ApiResponse<Order>={
    data:pendingOrder,
    message:"Order fetched successfully"
};
let productResponse: ApiResponse<Product> = {
    data: product,
    message: "Product fetched successfully"
};
console.log(orderResponse);
console.log(productResponse);
// orderResponse.data = "Hello";


// ============================================================
// Part 7 - Utility Types
// ============================================================
type NewProduct = Omit<Product, "id">;
type ProductPreview = Pick<Product, "id" | "name">;
type ProductUpdate = Partial<Omit<Product, "id">>;
type PublicProduct = Omit<Product, "costPrice">;

let newProduct: NewProduct = {
    name: "Mouse",
    price: 150,
    costPrice: 80
};
let productPreview: ProductPreview = {
    id: "101",
    name: "Keyboard"
};
let productUpdate: ProductUpdate = {
    price: 300
};
let publicProduct: PublicProduct = {
    id: "102",
    name: "Monitor",
    price: 2000
};
console.log(newProduct);
console.log(productPreview);
console.log(productUpdate);
console.log(publicProduct);
function createProduct(input: NewProduct): Product {
    return {
        id: Date.now().toString(),
        ...input
    };
}
let createdProduct = createProduct(newProduct);
console.log(createdProduct);
function updateProduct(
    product: Product,
    changes: ProductUpdate
): Product {
    return {
        ...product,
        ...changes
    };
}
let updatedProduct = updateProduct(product, {
    price: 300
});
console.log(product);
console.log(updatedProduct);
function toPublicProduct(product: Product): PublicProduct {
    const { costPrice, ...publicData } = product;

    return publicData;
}
let publicData = toPublicProduct(product);
console.log(publicData);
 //console.log(publicData.costPrice);





