import mongoose, { Document } from "mongoose";

export interface ITreasure extends Document {
  name: string;
  category: string;
  value: number;
  description?: string;
}

// TODO: treasureSchema
//   name:        String, required
//   category:    String, required
//   value:       Number, required
//   description: String, optional

// In mongoose Number and String.the first letter is capital
const treasureSchema = new mongoose.Schema({
  name:{
      type:String,
      required:true 

  },
  category:{
      type:String,
      required:true
  },
   
   value:{
      type:Number,
      required:true
    },
   description :{type:String}
   //if you don't won't to write required and unique and these words
   //write name:String without any {}

})

export const Treasure = mongoose.model<ITreasure>("Treasure",  treasureSchema);
