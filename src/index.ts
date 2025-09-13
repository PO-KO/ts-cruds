// Entry point of the application. Sets up and starts the Express server.
import app from "#app.js";

// Get the port from environment variables or default to 3000
const port = process.env.PORT ?? "3000";

// Start the server and log the port
app.listen(port, () => {
  console.log(`App listening on port ${port}`);
});
