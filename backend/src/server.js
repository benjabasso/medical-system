import dotenv from 'dotenv';
import app from './app.js';
import { sequelize } from './models/index.js';

dotenv.config();

const PORT = process.env.PORT || 3000;

const start =  async () => {

    try {
        await sequelize.authenticate();
        console.log('Base de datos conectada con éxito.');

        await sequelize.sync({alter:true});
        console.log('Base de datos sincronizada con éxito.');

        app.listen(PORT, () => {
            console.log(`Server corriendo en http://localhost:${PORT}`);
        });
    } catch (err) {
        console.error('No se pudo conectar con la base de datos:', err);
        process.exit(1); 
    }
};

start();





