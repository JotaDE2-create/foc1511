export class RoleController {
    constructor() { }

    getAll = async (req, res) => {
        res.status(200).json({ message: "todos los roles en el sistema" });
        return;
    };

    getOne = async (req, res) => {
        const { id } = req.params;
        return res.status(200).json({ message: "registro encontrado", data });;
    };

    created = async (req, res) => {
        const { id, message, nombre, status } = req.body;
        res.status(200).json({
            message: `nuevo rol creado`,
            data: {
                id: Number(id),
                nombre,
                status
            }
        });
        return;
    };

    updated = async (req, res) => {
        const { id } = req.params;
        const { message, status, data } = req.body;
        return res.status(201).json({
            message: `rol actualizado`, data: {
                id: Number(id),
                nombre,
                status
            }
        });
    };
    
    delete = async (req, res) => {
        const { id } = req.params;
        return res.status(200).json({ 
            message: "registro encontrado", 
            id });;
    };
}
