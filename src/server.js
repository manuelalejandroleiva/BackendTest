const app = require('./app');
const port = 3005;
app.listen(port, () => {
	console.log(`API en http://localhost:${port}`);
	console.log(`Swagger en http://localhost:${port}/api-docs`);
});