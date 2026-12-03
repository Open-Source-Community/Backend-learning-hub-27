import jsonwebtoken from "jsonwebtoken";

export interface TokenPayload {
  id: string;
  email: string;
  role: string;
}


export const generateToken = (payload: TokenPayload): string => {
  // TODO: jwt.sign with process.env.JWT_SECRET, expiresIn "1h"
 
  return jsonwebtoken.sign(
    {
      id : payload.id , 
      email : payload.email , 
      role : payload.role},//payload
      process.env.JWT_SECRET as string, //Secret
      {expiresIn : 60 * 60 } //اضاقات
  )
  //throw new Error("Not implemented");
};

export const verifyToken = (token: string): TokenPayload => {
  // TODO: jwt.verify with process.env.JWT_SECRET
  // TODO: throw if invalid/expired
  try
  {
    const decoded =  jsonwebtoken.verify(
    token,
    process.env.JWT_SECRET as string
  ) as TokenPayload

  return decoded
  } catch
  {
    throw new Error("Not implemented");
  }
};
