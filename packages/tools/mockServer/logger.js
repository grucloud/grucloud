import { createLogger } from "@grucloud/winston";

export default createLogger({
  outputs: [
    { stream: process.stdout, level: "debug" },
    { filename: "mock-server-debug.log", level: "debug" },
  ],
});
