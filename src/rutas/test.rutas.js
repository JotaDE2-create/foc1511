import { Router } from "express";
const router = Router();
router.get('/hola', (req, res) => {
    return res.status(200).json({
        message: "hola"
    });
});
export default router;
