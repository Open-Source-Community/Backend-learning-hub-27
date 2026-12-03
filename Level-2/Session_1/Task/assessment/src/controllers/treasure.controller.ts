import { Request, Response } from "express";
import { Treasure } from "../models/treasure.model";

export const getAllTreasures = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read optional req.query.category
  // TODO: build filter; Treasure.find(filter)
  // TODO: 200 { message, treasures }
  const category = req.query.category
  const treasures = await Treasure.find({category:category});
  return res.status(200).json({message:"Treasures fetched successfully",treasures})
  
};

export const createTreasure = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read name, category, value, description from req.body
  // TODO: Treasure.create(...)
  // TODO: 201 { message, treasure }
  // TODO: wrap in try/catch -> 500
  try
  { 
      const {name,category,value,description} = req.body;
      const treasure = await Treasure.create({
      name:name,
      category,
      value:value,
      description:description //equals to description
       })
    return res.status(201).json({message:"Created successfully",treasure})
  } catch(error)
  {
     return res.status(500).json({message:"Server Error"})
  }
};

// BONUS
export const getTreasureById = async (req: Request, res: Response): Promise<Response> => {
  // TODO: read req.params.id, Treasure.findById
  // TODO: not found -> 404
  // TODO: 200 { treasure }
  throw new Error("Not implemented");
};
