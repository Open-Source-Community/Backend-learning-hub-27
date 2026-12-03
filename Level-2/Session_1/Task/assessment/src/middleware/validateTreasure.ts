import { Request, Response, NextFunction } from "express";

export const validateTreasure = (req: Request, res: Response, next: NextFunction): void => {
  // TODO: check name (string), category (string), value (number) exist and have the right types
  // TODO: if invalid -> 400 { message: "Invalid treasure data" }
  // TODO: otherwise next()
  const {name,category,value} = req.body;
  //if(!name || !category || !value) {
  //  res.status(400).json({message:"Invalid treasure data"})
 //   return;
 // }
 //كدا كدا لو ال فيلد فاضي مش هيعدي من الشرط الجي
  if (typeof name !=="string" || name.trim() === "" || typeof category !=="string" || 
   category.trim()===" "|| typeof value !=="number" || Number.isNaN(value))
   {
    res.status(400).json({message:"Invalid treasure data"})
    return;
  }
  next();
  
};
