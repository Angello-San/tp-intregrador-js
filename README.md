1.	TP Integrador JS.
2.	Descripción: Aplicación desarrollada con Node.js y Express para la gestión de datos y usuarios.
3.	Tecnologías: Node.js v18+, Express, Dotenv.
4.	Instalación:
o	git clone <url-repo>
o	npm install
5.	Ejecución:
o	Modo desarrollo: npm run dev
o	Modo producción: npm start
6.	Justificaciones Técnicas:
o	index.js vs app.js: Se usa index.js para el arranque del servidor y app.js para la lógica de configuración de Express, separando la instancia de la ejecución.
o	Scripts: Se incluyó dev con nodemon para agilizar el desarrollo mediante el reinicio automático tras cambios en el código.