import { NextResponse } from "next/server"; import { sql } from "@/lib/db";
export const runtime="nodejs";
export async function GET(_req:Request,{params}:{params:Promise<{id:string}>}){const {id}=await params;const rid=Number(id);if(!Number.isInteger(rid)||rid<1)return NextResponse.json({error:"Restaurant not found."},{status:404});
const rs=await sql`SELECT id,name,cuisine,area FROM restaurants WHERE id=${rid} LIMIT 1`;if(!rs.length)return NextResponse.json({error:"Restaurant not found."},{status:404});
const stats=await sql`SELECT ROUND(AVG(rating)::numeric,1) AS avg,COUNT(*)::int AS count FROM reviews WHERE restaurant_id=${rid}`;
const latest=await sql`SELECT id,rating,comment,created_at AS "createdAt" FROM reviews WHERE restaurant_id=${rid} ORDER BY created_at DESC,id DESC LIMIT 1`;
const older=await sql`SELECT id,rating,comment,created_at AS "createdAt" FROM reviews WHERE restaurant_id=${rid} AND id<>(SELECT id FROM reviews WHERE restaurant_id=${rid} ORDER BY created_at DESC,id DESC LIMIT 1) ORDER BY created_at DESC,id DESC`;
return NextResponse.json({name:rs[0].name,cuisine:rs[0].cuisine,area:rs[0].area,averageRating:stats[0].avg===null?null:Number(stats[0].avg),totalReviews:stats[0].count,latestReview:latest[0]??null,reviews:older});}
