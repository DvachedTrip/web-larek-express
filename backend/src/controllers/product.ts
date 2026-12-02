import { Request, Response, NextFunction } from "express";
import Product from "../models/product";

const getProducts = (req: Request, res: Response, next: NextFunction) {
    Product.find({}).then((products) => {
        res.send({items: products, total: products.length })
    }).catch((err) => next(err))
}