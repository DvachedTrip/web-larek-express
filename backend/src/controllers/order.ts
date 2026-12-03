import { Request, Response, NextFunction } from 'express';
import { faker } from '@faker-js/faker';
import Product from '../models/product';
import BadRequestError from '../errors/bad-request-error';

export const postOrder = async (req: Request, res: Response, next:NextFunction) => {
  const { items, total } = req.body;
  try {
    const products = await Product.find({ _id: { $in: items }, price: { $ne: null } });
    const prices = new Map(products.map((p) => [p.id, p.price]));
    const sum = items.reduce((s: number, id: string) => s + (prices.get(id) ?? NaN), 0);

    if (sum !== total) return next(new BadRequestError('Неверные товары или сумма'));
    return res.status(201).send({ id: faker.string.uuid(), total });
  } catch (err) {
    return next(err);
  }
};
