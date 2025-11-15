import { Router } from "express";
import { RoleController } from "../Controladores/roles.controladores.js";
const router = Router();
const role_controller = new RoleController();
 router.get('/', role_controller.getAll)
 router.get('/:id', role_controller.getOne)
 router.put('/:id', role_controller.updated)
 router.delete('/id:', role_controller.delete)
 router.post('/', role_controller.created)
 export default router;


//post
//put