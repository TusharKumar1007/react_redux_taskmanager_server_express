import fs from 'fs/promises';
import {fileURLToPath} from 'url';
import path from "path";


const _dirname = path.dirname(fileURLToPath(import.meta.url));
const db_path = path.join(_dirname, "..","..", "/db", "db.json");

export function readDb(){
    return db_path
    
}