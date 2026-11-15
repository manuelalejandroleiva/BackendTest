import app from './app';

const PORT = 3005;
app.listen(PORT, () => {
  
  console.log(`Swagger en http://localhost:${PORT}/api-docs`);
});