import {prisma} from "../db.js"
import express from "express";

let router = express.Router();

router.get('/', async (req, res) => {
    const categories = await prisma.category.findMany();
    res.send(categories);
})

router.post('/', async (req, res) => {
    await prisma.category.create(
        {data: {name: req.body.name}}
    );
    res.send(JSON.stringify(req.body));
})

router.patch("/", async (req, res) => {
    let category = await prisma.category.update(
        {where: {id: Number(req.body.id)},
    data: {name: req.body.name}}
    )
    res.status(201).send(category);
})

router.delete("/" , async (req, res) => {
    await prisma.category.delete({where: {id: Number(req.body.id)}})
    res.send(JSON.stringify(req.body));
})

export default router;

