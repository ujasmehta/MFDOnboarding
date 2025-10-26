import express from 'express';
import onboardingRoutes from '../routes/onboarding.routes';
const app = express();
app.use(express.json());
app.use('/health', (req,res)=>res.send('OK'));
app.use('/onboarding', onboardingRoutes);
export default app;
