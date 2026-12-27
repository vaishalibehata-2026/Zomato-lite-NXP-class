import { NextResponse } from "next/server"; import { sql } from "@/lib/db";
export const runtime="nodejs";
export async function POST(req:Request){let b:any;try{b=await req.json()}catch{return NextResponse.json({error:"Request body must be valid JSON."},{status:400})}
if(!Number.isInteger(b.rating)||b.rating<1||b.rating>5)return NextResponse.json({error:"Rating must be a whole number from 1 to 5."},{status:400});
if(typeof b.comment!=="string"||!b.comment.trim())return NextResponse.json({error:"Comment must not be empty."},{status:400});
if(!Number.isInteger(b.restaurantId)||b.restaurantId<1)return NextResponse.json({error:"Restaurant does not exist."},{status:400});
const found=await sql`SELECT id FROM restaurants WHERE id=${b.restaurantId} LIMIT 1`;if(!found.length)return NextResponse.json({error:"Restaurant does not exist."},{status:400});
const rows=await sql`INSERT INTO reviews(restaurant_id,rating,comment) VALUES(${b.restaurantId},${b.rating},${b.comment.trim()}) RETURNING id`;return NextResponse.json({success:true,reviewId:rows[0].id},{status:201});}
