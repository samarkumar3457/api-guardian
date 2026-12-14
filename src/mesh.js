/**
 * CognitiveSwarm Mesh - Core Decentralized Mesh Coordinator
 */
import { Agent } from './agent.js';
import { WasmSandbox } from './sandbox.js';
import { DistributedMemoryGraph } from './memory.js';

export class SwarmMesh {
  constructor(nodeName = "mesh-primary-node") {
    this.nodeName = nodeName;
    this.memoryGraph = new DistributedMemoryGraph();
    this.agents = new Map();
    this.sandbox = new WasmSandbox();
  }

  async initializeCluster() {
    console.log("==================================================");
    console.log("[SwarmMesh] Initializing Cluster Node: " + this.nodeName);
    console.log("==================================================");

    this.register(new Agent("dev-agent-01", "Lead Architect", "Designs and synthesizes system components", this.memoryGraph));
    this.register(new Agent("sec-agent-02", "Security Auditor", "Verifies ZK-proofs and audits memory", this.memoryGraph));
    this.register(new Agent("ops-agent-03", "Infrastructure Ops", "Manages secure WASM sandbox enclaves", this.memoryGraph));

    console.log("[SwarmMesh] Cluster ready with " + this.agents.size + " autonomous agents.\n");
  }

  register(agent) {
    this.agents.set(agent.id, agent);
    console.log("  ↳ Registered Agent: " + agent.id + " [" + agent.role + "]");
  }

  async dispatchDistributedTask(taskDescription, inputPayload) {
    console.log("[SwarmMesh] Dispatching distributed task: \"" + taskDescription + "\"");
    
    const coder = this.agents.get("dev-agent-01");
    const synthesizedCode = await coder.perceiveAndReason(taskDescription);

    console.log("[SwarmMesh] Routing synthesized module to Secure WASM Sandbox...");
    const result = await this.sandbox.executeInSecureEnclave(synthesizedCode, inputPayload);

    console.log("[SwarmMesh] Task execution completed successfully.");
    console.log("Result Details:", JSON.stringify(result, null, 2));
    return result;
  }
}

const mesh = new SwarmMesh();
await mesh.initializeCluster();
await mesh.dispatchDistributedTask("Distributed High-Speed Vector Transformation", [10, 20, 30, 40, 50]);
