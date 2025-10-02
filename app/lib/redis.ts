//REdis sluzi kao keš memorija za brže učitavanje podataka, 
// koristmo ga umesto Local STorage jel LOcalStorage korisik moze da obrise i izbeise stvari iz korpe. 
//Redis ovde koristimo za korpu, jer je to najčešće menjana stvar na sajtu.import { Redis } from "@upstash/redis";
import { Redis } from "@upstash/redis";


export const redis = new Redis({
  url: process.env.REDIS_URL,
  token: process.env.REDIS_TOKEN,
});