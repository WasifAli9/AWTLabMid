import { app } from "./app.js";
import { config } from "./src_config.js";

app.listen(config.port, () => {
  console.log(`LabMidAWT API running on port ${config.port}`);
});
