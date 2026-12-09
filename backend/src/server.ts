
import "dotenv/config";

import app from "./app.js";

const PORT = Number(process.env.PORT ?? 3000);

const server = app.listen(PORT, () => {
  console.log("--------------------------------");
  console.log(" Route Planner API");
  console.log("--------------------------------");
  console.log(` Server running on port ${PORT}`);
  console.log(` Health: http://localhost:${PORT}/api/v1/health`);
});

export default server;
