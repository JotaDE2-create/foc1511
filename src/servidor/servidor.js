import express from 'express';
import cors from 'cors';
import testRoutes from '../rutas/test.rutas.js';
import usersRoutes from '../rutas/users.rutas.js';
import rolesRoutes from '../rutas/roles.rutas.js';
import categoriesRoutes from '../rutas/categories.rutas.js';

export class Servidor {
    app;
    port;
    pre;

    constructor() {
        this.app = express();
        this.port = process.env.PORT_ENV || 3800;
        this.pre = '/api';
        this.middlewares();
        this.rutas = {
            test: `${this.pre}/test`,
            users: `${this.pre}/users`,
            roles: `${this.pre}/roles`,
            categories: `${this.pre}/categories`,
        };
        this.routes();
        this.listen = this.listen.bind(this);
    }

    middlewares = () => {
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(express.static('../public'));
    }

    routes = () => {
        this.app.use(this.rutas.test, testRoutes);
        this.app.use(this.rutas.users, usersRoutes);
        this.app.use(this.rutas.roles, rolesRoutes);
        this.app.use(this.rutas.categories, categoriesRoutes);
    }

    listen = () => {
        this.app.listen(this.port, () => {
            console.log(`Servidor corriendo en http://localhost:${this.port}`);
        });
    }
}




// */const app = express()

// app.get('/', (req, res) => {
//   res.send('un 20 o que profe ')
// })

// app.listen(3000,()=>{
//  console.log(`a perro estas corriendo htt://localhost:${3000}`);
// })/*