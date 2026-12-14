/**
 * OmniGateway - Core Autonomous API Gateway & Security Shield
 */
import { ApiSecuritySentinel } from './security.js';
import { SchemaAutoPatcher } from './synths.js';

export class OmniGateway {
  constructor(port = 8080) {
    this.port = port;
    this.sentinel = new ApiSecuritySentinel();
    this.patcher = new SchemaAutoPatcher();
  }

  async start() {
    console.log("==================================================");
    console.log("[OmniGateway] Initializing Enterprise API Gateway & Shield...");
    console.log("==================================================
");
  }

  async handleIncomingRequest(path, headers, body) {
    console.log("[OmniGateway] Incoming request -> " + path);
    
    // 1. Security Inspection (Project #3)
    const securityCheck = this.sentinel.inspectRequest(path, headers, body);
    if (!securityCheck.allowed) {
      return { status: 403, error: securityCheck.reason };
    }

    // 2. Upstream Proxy & Self-Healing (Project #1)
    let mockUpstreamResponse = { legacyField: "UserData-XYZ", status: "Active" };
    const healedResponse = this.patcher.detectAndHealDrift(path, mockUpstreamResponse);

    return {
      status: 200,
      gateway: "OmniGateway-Mesh-v1.0",
      security: "Protected",
      data: healedResponse,
      timestamp: Date.now()
    };
  }
}

// Run Gateway Demonstration
const gateway = new OmniGateway();
await gateway.start();

console.log("--- Test Case 1: Normal Request with Schema Drift ---");
const res1 = await gateway.handleIncomingRequest("/api/v1/user", {}, { userId: 101 });
console.log("Response:", res1, "
");

console.log("--- Test Case 2: Malicious Attack Simulation ---");
const res2 = await gateway.handleIncomingRequest("/api/v1/user", {}, { query: "SELECT * FROM users; DROP TABLE users;" });
console.log("Response:", res2, "
");
