import { Router } from 'express';
import { getProducts, postProduct } from '../controllers/product';
import { validateProductBody } from '../middlewares/validators';

const router = Router();

router.get('/', getProducts);
router.post('/', validateProductBody, postProduct);

export default router;
