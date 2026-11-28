import { Router } from 'express';
import * as controller from '../controllers/projects.js';

const router = Router();
router.route('/').get(controller.list).post(controller.create);
router.route('/:id').get(controller.get).patch(controller.update).delete(controller.remove);
export default router;
