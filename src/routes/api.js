import { Router } from "express";
import { readDb } from "../utils/util.js";

const router=Router()

router.get('/tasks',async (req,res)=>{
    res.json({tasks:await readDb()})
});

router.get("/task/:id",async (req,res)=>{
    res.json({task:await readDb(1)})
})

export default router;