import {prisma} from "../db.js"
import express from "express";

let router = express.Router();

router.get("/", async (req, res) => {
    let posts = await prisma.post.findMany();
    res.send(posts);
})
router.post("/", async (req, res) => {
    let post = await prisma.post.create({data: {title: req.body.title, content: req.body.content, categoryId: Number(req.body.categoryId)}});
    res.send(post);
})
router.patch("/", async (req, res) =>{
    let post = await prisma.post.update({
        where:{id:Number(req.body.id)}, data:{title: req.body.title, content: req.body.content, categoryId: Number(req.body.categoryId)}
    }

    )
    res.send(post);
} )

router.delete("/", async (req, res) => {
    let post = await prisma.post.delete({where:{id:Number(req.body.id)}});
    res.send(post);
})

export default router;