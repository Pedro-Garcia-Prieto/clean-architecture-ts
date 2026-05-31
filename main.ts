import { healthCheck } from "./src/shared/health.ts";

const health = healthCheck();
console.log(`Status: ${health.status}, Timestamp: ${health.timestamp}`);
