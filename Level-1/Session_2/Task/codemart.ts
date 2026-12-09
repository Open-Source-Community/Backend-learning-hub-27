export {};
/*
 * Part 0 - The Buggy JavaScript
 *const order = 
{
    customer : "Layla",
    items :
    [
        {
            price : "250 EGP" ,
            quantity : 2
        } ,
        {
            price: 100 ,
            quantity: 1
        }
    ]
};
function calculateOrderTotal (items , discount)
{
    let total = 0 ;
    for( const item of items)
    {
        total += item.price * item .quantity ;
    }
    return total - discount ;

};
console.log(calculateOrderTotal(order.items ,"50"));
console.log(order.shippingAddress.city);
 */

// ============================================================
// Part 1 - Add Types
/*
const order = 
{
    customer : "Layla",
    items :
    [
        {
            price : "250 EGP" ,
            quantity : 2
        } ,
        {
            price: 100 ,
            quantity: 1
        }
    ]
};
*/

//  function calculateOrderTotal(items :{price : number ; quantity : number}[] , discount : number):number
// {
//    let total = 0 ;
//     for( const item of items)
//     {
//         total += item.price * item .quantity ;
//     }


//     return total - discount ;

// } ;
/*
console.log(calculateOrderTotal(order.items ,"50"));
console.log(order.shippingAddress.city);
*/
 

// ============================================================
// Part 2 - Order Status


type OrderStatus = "pending" | "shipped" | "cancelled" | "delivered" ;
function canCancelOrder (status: OrderStatus) : boolean
{
    if(status === "pending" || status === "shipped" )
    {
        return true ;
    }
    else
    {
        return false ;
    }
};
console.log(canCancelOrder("pending"));
console.log(canCancelOrder("delivered")) ;
// console.log(canCancelOrder("refunded"));

// ============================================================
// Part 3 - Warehouse Bins
type WarehouseBin = [number, number] ;
let warehouse : WarehouseBin = [4 , 2] ;
console.log("The warehouse tupple : " + warehouse);
// let incorrect : WarehouseBin = [12 , "A"] ;



// ============================================================
// Part 4 - Products and Orders

// a) Interfaces 

interface product 
{
    id: string ,
    name: string ,
    price: number ,
    costPrice: number
};
interface OrderItem 
{
    product: product ,
    quantity: number 
}
interface Order
{
    id: string ,
    customer: string ,
    items: OrderItem[] ,
    status: OrderStatus ,
    shippedAt?: string ,
    readonly createdAt: string
}


// b) Create some data //

let product : product =
{
     id: "101" ,
    name: "Ali",
    price: 250 ,
    costPrice : 500
};
let pendingOrder : Order =
{
    id: "103" ,
    customer: "Layla" ,
    items: 
    [
        {
            product : product ,
            quantity : 2 
        }
        
   
    ] ,
    status: "pending" ,
    createdAt: new Date().toISOString() ;

}


// c) Ship it //

pendingOrder .status = "shipped" ;
pendingOrder.shippedAt = new Date().toISOString() ;
console.log(pendingOrder);
// pendingOrder.status = "refunded" ;


// d) Test `readonly` //

// pendingOrder.createdAt = "2020-01-01";


// e) Update the total function //
 function calculateOrderTotal(items  : OrderItem[] , discount : number = 0):number
{
   let total = 0 ;
    for( const item of items)
    {
        total += item.product.price * item .quantity ;
    }


    return total - discount ;

} ;
console.log(calculateOrderTotal(pendingOrder.items));

// ============================================================
// Part 5 - Type Narrowing

function findProductById (id : string | number) 
{
    if(typeof id === "number")
    {
        id = String(id);
        if(product != null && product != undefined)
        {
            if(product.id === id)
            {
                return id ;
            }

        }
       
    }
};
console.log(findProductById("101"));
console.log(findProductById(101));

// ============================================================
// Part 6 - Generics
function getFirst<T>(arr : T[])
{
    if(arr.length === 0)
    {
        return undefined ;
    }
    return arr[0] ;
};
 console.log(getFirst(pendingOrder.items)) ;
 let stringarr : string [] = [] ;
 console.log(getFirst(stringarr));
 console.log(getFirst(["a" , "b"]));

 interface ApiResponse<T> 
{
  data: T;
  message: string;
};
let orderResponse: ApiResponse<Order> = 
{
    data: pendingOrder,
    message: "Order loaded successfully"
};

// orderResponse .data = "bb";

let productResponse: ApiResponse<product> = 
{
    data: product,
    message: "Product loaded successfully"
};

console.log(orderResponse);
console.log(productResponse);


// ============================================================
// Part 7 - Utility Types
type NewProduct = Omit<product, "id">;

type ProductPreview = Pick<product, "id" | "name">;

type ProductUpdate = Partial<Omit<product, "id">>;

type PublicProduct = Omit<product, "costPrice">;

 
const newProduct: NewProduct = {
    name: "Ahmed",
    price: 3000,
    costPrice: 333
};

const productPreview: ProductPreview = {
    id: "105",
    name: "Laptop"
};

const productUpdate: ProductUpdate = {
    price: 3500
};

const publicProduct: PublicProduct = {
    id: "150",
    name: "Phone",
    price: 550
};

console.log(newProduct);
console.log(productPreview);
console.log(productUpdate);
console.log(publicProduct);

function createProduct(input: NewProduct): product 
{
    return {
        id: String(Date.now()),
        ...input //copy the input data
    };
}

const createdProduct = createProduct(newProduct);
console.log(createdProduct);
function updateProduct(product: product, changes: ProductUpdate): product 
{
    return {
        ...product, // copy the data in product
        ...changes // overwrite the changed properties
    };
}

const updatedProduct = updateProduct(product, { price: 400 });

console.log(product);
console.log(updatedProduct);
function toPublicProduct(product: product): PublicProduct 
{
    const costPrice = product.costPrice;

    const publicData = 
    {
        id: product.id,
        name: product.name,
        price: product.price
    };
    return publicData ;
}

const publicData = toPublicProduct(product);

console.log(publicData);

// console.log(publicData.costPrice); // TypeScript error




