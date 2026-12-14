/**
 * CognitiveSwarm Mesh - Core Coordinator
 * Decentralized Multi-Agent Mesh Network
 */

import { Agent } from './agent.js';
import { WasmSandbox } from './sandbox.js';

class SwarmMesh {
  constructor(meshId = "mesh-node-01") {
    this.meshId = meshId;
    this.agents = new Map();
    this.sandbox = new WasmSandbox();
  }

  async initialize() {
    console.log(`[SwarmMesh] Initializing node ${this.meshId}...`);
    
    // Spawn specialized agents
    this.registerAgent(new Agent("coder-01", "Developer", "Writes and refactors WASM/JS micro-modules"));
    this.registerAgent(new Agent("auditor-01", "SecurityAuditor", "Performs ZK-proof verification and memory checks"));
    this.registerAgent(new Agent("sysadmin-01", "SysAdmin", "Manages ephemeral sandbox execution enclaves"));

    console.log(`[SwarmMesh] Successfully initialized with ${this.agents.size} autonomous agents.`);
  }

  registerAgent(agent) {
    this.agents.set(agent.id, agent);
    console.log(`[Agent Registered] ${agent.id} [${agent.role}] - ${agent.description}`);
  }

  async executeTask(taskDescription) {
    console.log(`\n[SwarmMesh] Dispatching task: "${taskDescription}"`);
    
    // Step 1: Coder agent synthesizes a task module
    const coder = this.agents.get("coder-01");
    const codeSnippet = await coder.work(taskDescription);

    // Step 2: Sandbox compiles and executes securely
    console.log(`[SwarmMesh] Compiling code in Self-Synthesizing WASM Sandbox...`);
    const executionResult = await this.sandbox.run(codeSnippet);

    console.log(`[SwarmMesh] Task execution result:`, executionResult);
    return executionResult;
  }
}

// Start mesh demo if run directly
const mesh = new SwarmMesh();
await mesh.initialize();
await mesh.executeTask("Calculate Fibonacci sequence for decentralized ledger state verification");
