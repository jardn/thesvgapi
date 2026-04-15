import express from "express";
import handler from "./api/icons";

const app = express();
const port = 3000;

// Middleware to mock VercelRequest/VercelResponse if needed
app.get("/api/icons", (req, res) => {
  // @ts-ignore - req and res are mostly compatible
  return handler(req, res);
});

app.listen(port, () => {
  console.log(`Local test server running at http://localhost:${port}`);
  console.log(`Test search: http://localhost:${port}/api/icons?q=AI&limit=2`);
});
