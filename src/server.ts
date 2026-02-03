import app from "./app.js";

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`[test-app-cicd] Server running on http://localhost:${PORT}`);
  console.log(`[test-app-cicd] Health check: http://localhost:${PORT}/health`);
});
