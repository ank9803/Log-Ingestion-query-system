import { JsonDB, Config } from "node-json-db";
import { logType } from "./log.schema";
import { object } from "zod";

// Initialize JSON DB
// autoSave = true (saves on every push), humanReadable = true
const db = new JsonDB(new Config("db/logs", true, true, "/"));

// Read all logs
async function readDB(): Promise<logType[]> {
  try {
    let data = await db.getData("/");
     if(Object.keys(data).length == 0)
        data = []
    return data
  } catch (err) {
    return [];
  }
}


async function writeDB(data: logType[]) {
 await db.push("/", data);
}

export { readDB, writeDB };
