import { Request, Response, NextFunction } from 'express';
import Product from '../models/product';

export const getProducts = (
  _req: Request,
  res: Response,
  next: NextFunction,
) => {
  Product.find({})
    .then((products) => {
      res.send({ items: products, total: products.length });
    })
    .catch((err) => next(err));
};

export const postProduct = (
  req: Request,
  res: Response,
  next: NextFunction,
) => {
  const {
    title, image, description, category, price,
  } = req.body;
  Product.create({
    title,
    image,
    description,
    category,
    price,
  })
    .then((product) => {
      res.status(201).send(product);
    })
    .catch((err) => next(err));
};
