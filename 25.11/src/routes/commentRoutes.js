import {prisma} from "../db.js"
import express from "express";

let router = express.Router();

router.get("/", async (req, res) => {
    let comments = await prisma.comment.findMany();
    res.send(comments);
})
router.post("/", async (req, res) => {
    let comment = await prisma.comment.create({data: {content: req.body.content, postId: Number(req.body.postId)}});
    res.send(comment);
})
router.patch("/", async (req, res) => {
    let comment = await prisma.comment.update({
        where: {id: Number(req.body.id)},
        data: {content: req.body.content}
    });
    res.send(comment);
})
router.delete("/", async (req, res) => {
    let comment = await prisma.comment.delete({where: {id: Number(req.body.id)}});
    res.send(comment);
})

export default router;
