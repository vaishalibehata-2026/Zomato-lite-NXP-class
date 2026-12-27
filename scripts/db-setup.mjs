import "dotenv/config"; import { neon } from "@neondatabase/serverless"; import { readFile } from "node:fs/promises";
const url=process.env.DATABASE_URL; if(!url) throw new Error("DATABASE_URL missing in .env.local"); const sql=neon(url);
const schema=await readFile(new URL("../db/schema.sql",import.meta.url),"utf8"); for(const q of schema.split(";").map(s=>s.trim()).filter(Boolean)) await sql.query(q);
await sql.query(`INSERT INTO restaurants(id,name,cuisine,area) VALUES(1,'Ludhiana Burrito','Indian','Sector 32') ON CONFLICT(id) DO UPDATE SET name=EXCLUDED.name,cuisine=EXCLUDED.cuisine,area=EXCLUDED.area`);
const count=await sql`SELECT COUNT(*)::int AS count FROM reviews WHERE restaurant_id=1`; if(count[0].count===0) await sql`INSERT INTO reviews(restaurant_id,rating,comment,created_at) VALUES(1,5,'Paneer burrito is unreal',NOW()-INTERVAL '8 days'),(1,4,'Good, but slow service',NOW()-INTERVAL '6 days'),(1,4,'Solid. Would repeat.',NOW()-INTERVAL '2 days')`;
console.log("Restaurants",await sql`SELECT * FROM restaurants`); console.log("Reviews",await sql`SELECT * FROM reviews ORDER BY created_at DESC`);
