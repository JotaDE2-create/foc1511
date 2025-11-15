import { Router } from "express";
const router = Router();

router.get('/', (req, res) => {
    res.status(200).json({ message: "Registros encontrados" });
});

router.get('/:id', (req, res) => {
    res.status(200).json({
        message: "Registros encontrados",
        parametro: req.params.id
    });
});

export default router;
