import { Router } from 'express';
import { createOnboarding } from '../modules/onboarding/controller';
const router = Router();
router.post('/', createOnboarding);
export default router;
