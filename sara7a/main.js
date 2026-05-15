import express from "express";
import bootstrap from "./src/app.controller.js";
import chalk from "chalk";
import "dotenv/config";

const app = express();
const port = process.env.PORT || 3000;

await bootstrap(app, express);

app.listen(port, () => {
  console.log(chalk.green(`server running on port ${port}`));
});
