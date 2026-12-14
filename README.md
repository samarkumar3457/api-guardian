# 🛡️ OmniGateway

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Node.js Version](https://img.shields.io/badge/node-%3E%3D20.0.0-brightgreen.svg)](https://nodejs.org)
[![Security: AI Shield](https://img.shields.io/badge/security-AI%20BOLA%20Guard-red.svg)]()
[![Status](https://img.shields.io/badge/status-production--ready-success)]()

---

## 📸 Terminal Preview & Execution Mockup

> *Here is what running **OmniGateway** locally looks like in action:*

![OmniGateway Terminal Preview](assets/preview.svg)

---

## 🌟 Executive Summary

**OmniGateway** is an enterprise-grade, high-performance API Gateway that combines **Autonomous Self-Healing Schema Paging (Project #1)** with an **AI-Powered BOLA & Zero-Day Threat Security Shield (Project #3)**. 

In modern distributed microservices, APIs constantly break due to undocumented upstream schema changes (schema drift) and face sophisticated zero-day attacks. OmniGateway solves both problems autonomously by inspecting requests in real-time, blocking malicious injection attacks, and self-patching legacy vendor payloads on the fly.

---

## 🏗️ Core Architecture & Features

1. **AI Security Sentinel (`src/security.js`)**: Real-time heuristic inspection of incoming request payloads to neutralize SQL injections, XSS, and Broken Object Level Authorization (BOLA) attempts.
2. **Autonomous Schema Auto-Patcher (`src/synths.js`)**: Automatically detects upstream schema drift from third-party APIs and maps legacy fields without requiring application downtime or redeployments.
3. **Unified Gateway Engine (`src/gateway.js`)**: High-throughput proxy pipeline that routes, secures, and transforms API traffic seamlessly.

---

## 🚀 Getting Started & Installation

### Prerequisites
* **Node.js**: `>= 20.0.0`
* **NPM**: `>= 10.0.0`

### Step 1: Clone the Repository
```bash
git clone https://github.com/samarkumar3457/omni-gateway.git
cd omni-gateway
```

### Step 2: Install Dependencies
```bash
npm install
```

### Step 3: Run the Gateway Demo
```bash
npm start
```

---

## 🛡️ License
Distributed under the MIT License. See `LICENSE` for more information.
