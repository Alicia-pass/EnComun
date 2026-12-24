// Arrancar el servidor
import app from "./app.js";
import { config } from "./config/env.js";

app.listen(config.port, () => {

  console.log(`EnComún API funcionando en http://localhost:${config.port}`);
  
});