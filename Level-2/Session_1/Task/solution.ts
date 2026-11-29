console.log(`+__+`)
type ItemId = string | number;

type ItemCategory = "electronics" | "books" | "personal";

enum ItemStatus {
    Lost = "Lost",
    Found= "Found",
    Returned = "Returned"
}

let var1 = "1";
let var2 : string = "1";

//from me
type str_or_undef = string | undefined;

//-----------------------------------------------------

interface LostItem{
    id : ItemId;
    name : string;
    category:ItemCategory;
    status : ItemStatus;
    description ?:str_or_undef;
    readonly reportedAt : string | Date ;
}

let my_mobile : LostItem = {
    id : 1,
    name:"Mobile",
    category:"electronics",
    status: ItemStatus.Lost,
    description:"A White Mobile with a white cover",
    reportedAt:"morning in class7 after section dr:Adel ^__^ "
}

let my_book : LostItem = {
    id : "2",
    name : "book",
    category:"books",
    status : ItemStatus.Found,
    reportedAt:"evening after lec dr:Adel ^__^ "
}

//-----------------------------------------------------

function reportItem(id:ItemId,
name : string,
category : ItemCategory,
status : ItemStatus=ItemStatus.Lost,
description ?: str_or_undef ) :LostItem  {
    let obj :LostItem =
      { 
        id:id,
        name,   // equal to name:name 
        category:category,
        status, //equal to status:status
        description:description,
        reportedAt: new Date() 
      }

    return obj;
}

let findItem = (arr_items:LostItem[],id:ItemId)=> {
    //return arr_items.find( (cur_item)=>{ return cur_item.id === id})
    //return arr_items.find( (cur_item)=> cur_item.id === id )
    for(let  i of arr_items)
    {
        if(i.id ===id )
        {
            return i;
        }
    }
     return undefined;
}
let my_glasses =reportItem ("3","glasses","personal")


let reported_Items:LostItem[] = [my_mobile,my_book,my_glasses];
let location : [string,number] = ["Building C",1];
console.log(`Display name and location of one lost item`)
console.log(`${my_glasses.name} is in the ${location[0]} and in Room number ${location[1]}`);

//-----------------------------------------------------

function handle_id (id:ItemId):string
{
    if(typeof id ==="string")
        return `String id`;
    else
        return `numeric id`;
}

//test last function
console.log(`function handle_id STRING or NUMERIC`)
console.log ( handle_id("1") ) ;
console.log ( handle_id(55)  ) ;

//-----------------------------------------------------

function wrapInResponse <T> (value:T):{success:boolean,data:T}{
    return {
        success:true,
        data:value
    }

}

//test last function
let book_response = wrapInResponse<LostItem>(my_book);
let all_Item_res = wrapInResponse(reported_Items);
console.log(`-function wrapInRespones (returning succees and data)-`)

console.log(`one lost item`)
console.log(book_response);

console.log(`array of lost item`)
console.log(all_Item_res);


let my_mobile_updates : Partial<LostItem>={
    status:ItemStatus.Found,
    description:"Found ^__^ "
}

//-----------------------------------------------------


function upd_existing_item (my_mobile:LostItem,
my_mobile_updates:Partial<LostItem>)
{

    if(my_mobile_updates.status!==undefined)
         {my_mobile.status = my_mobile_updates.status}
    if(my_mobile_updates.description!==undefined)
        {my_mobile.description = my_mobile_updates.description}
}

console.log(`Before updating status and description of my_mobile`)
console.log(my_mobile)
upd_existing_item(my_mobile,my_mobile_updates);
console.log(`after updating status and description`)
console.log(my_mobile)
//-----------------------------------------------------

class RescueTeam // no access modifiers here . we can use export (=public in java)
{
    private reported_Items:LostItem[];
    constructor(public readonly teamName:string){
        this.reported_Items = [];
    }

//you must use 'this' in TS 
    add_lost_item (item:LostItem)
    {
        this.reported_Items.push(item);
    }

//no(function word) in class in TS
    display_all_reported_items()
    {
        for(let cur_item of this.reported_Items)
        {
            console.log(cur_item);
        }
    }
    
}

//test class and create new lost items
let my_shoes : LostItem ={
    id:"B1",name:"My Shoes",category:"personal",
    status:ItemStatus.Lost,reportedAt:"10:00 am"
}
let my_camera : LostItem = {
    id:6,name:"My Camera",category:"electronics",
    status:ItemStatus.Lost,description:"A black new Camera",
    reportedAt:new Date()
}

const TeamA = new RescueTeam("Team A");
TeamA.add_lost_item(my_shoes);
TeamA.add_lost_item(my_camera);
console.log(`-Display all reported Items using the method in RescueTeam class-`)
TeamA.display_all_reported_items();

