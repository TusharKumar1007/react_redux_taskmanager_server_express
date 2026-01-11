import { Router } from "express";
import { readDb } from "../utils/util.js";

const router=Router()



router.get('/tasks',(req,res)=>{
    res.json({message:readDb()})
});

router.get("/task/:id",(req,res)=>{
    res.json({message:`task id: ${req.params.id}`})
})

export default router;