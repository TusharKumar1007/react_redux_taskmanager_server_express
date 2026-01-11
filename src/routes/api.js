import { Router } from "express";
import {fileURLToPath} from 'url';
import path from "path";

const router=Router()

const _dirname=path.dirname(fileURLToPath(import.meta.url));
const db_path=path.join(_dirname,"..","/db","db.json");

router.get('/tasks',(req,res)=>{
    res.json({message:db_path})
});

router.get("/task/:id",(req,res)=>{
    res.json({message:`task id: ${req.params.id}`})
})

export default router;