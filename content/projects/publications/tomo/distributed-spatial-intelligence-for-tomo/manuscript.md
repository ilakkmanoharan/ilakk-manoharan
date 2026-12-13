# Distributed Spatial Intelligence for TOMO

## A local-first architecture for parallel decisions and decoupled memory management

**Ilakkuvaselvi Manoharan** · TOMO technical design paper

### Abstract

TOMO is a garden robot that inspects individual plants and is intended to eventually water and sow them. The proposed architecture places persistent spatial memory and task planning on a site node and immediate perception and motion control on the robot. The site node uses edge compute to turn observations, sensor readings, and task history into decisions. The robot uses onboard inference and a versioned cache to carry out authorized work during interruptions in connectivity. Both components make local decisions in parallel and coordinate where actions compete for physical space or resources. This paper specifies decision authority, memory ownership, cache validity, and failure recovery, then proposes a prototype evaluation.

**Keywords** · distributed spatial intelligence, edge compute, parallel decisions, local decisions, decoupled memory management, site node, local inference, local intelligence, cache, world graph

## 1. Introduction

“Is the path clear right now?” depends on what the robot sees at its current position. “Which tomato plant needs to be revisited this evening?” depends on the plant’s identity, earlier observations, soil moisture, and completed work. These questions operate on different timescales. The robot reacts immediately to a hose in its path while the site node updates its inspection plan independently.

The design hypothesis is that keeping persistent memory at the site and immediate control on the robot can support operation through intermittent connectivity while limiting onboard compute, storage, and routine traffic. The unit of deployment is a physical site with a boundary, a coordinate frame, and a node responsible for its durable state.

## 2. Edge compute and decision authority

- **Robot.** Estimates pose, interprets nearby sensor data, chooses routes within permitted bounds, and can pause, replan, or abort. It holds a working map, task context, and an outbox of observations and execution receipts.
- **Site node.** Maintains the authoritative world graph and plant histories. It ingests fixed-sensor readings, runs edge workloads such as image analysis, decides what work is due, and issues task briefs. A brief defines the goal, permitted area and actions, prerequisites, and completion criteria.
- **Optional upstream services.** Archive approved data, aggregate summaries, or deliver new software and models. The site node schedules and records garden work over the local network during an internet outage. The robot can exchange data with the node in bursts, including at the dock.

## 3. Local inference and local intelligence

**Local inference** produces a model output on the robot or node. TOMO might score a photo for signs of wilting onboard. The site node can run a more compute-intensive image comparison when the task permits a longer response time.

**Local intelligence** combines model outputs with memory, spatial context, goals, and rules to decide what to do. If TOMO observes possible wilting on T-023, the site node checks the moisture reading and its age, the time of the last watering, and recent temperatures. With moisture in range and watering recorded two hours earlier, it can defer watering and schedule a follow-up inspection. The follow-up provides evidence for the next decision. The loop is observe → remember → interpret → decide → act → check the outcome.

## 4. Decoupled memory management and the world graph

The site node owns the long-lived record of the place. Robots maintain their own working context and originate observations and execution receipts. A replacement robot can fetch a brief and work from existing plant histories. When an enrolled robot moves to another garden, it establishes trust with the destination node, verifies the site and coordinate frame, and loads that site’s context.

The **world graph** represents plants, beds, sensors, paths, the dock, observations, and tasks. A plant has a stable site-scoped ID and a location in a versioned coordinate frame. Relationships identify which bed contains the plant, which sensors cover it, and which observations refer to it. Observations retain their source, capture time, spatial association, and model version where applicable. Uncertain plant matches remain provisional. A structured database can implement the graph for the prototype. A future vector index could support similarity search over plant images while linking results to their original observations.

Each robot event carries a unique ID and a device sequence number. The node deduplicates retried events and acknowledges them after durable storage. Late readings enter the history and affect current state only when their observation time and provenance warrant it. The robot retains unacknowledged events across restarts. If it runs low on storage, it pauses capture or follows a declared retention policy and reports any discarded media.

## 5. Robot cache and offline execution

The robot’s **cache** includes the site identity, map revision, permitted area, relevant plant IDs and positions, and task context. Its brief specifies the task ID, assignment revision, allowed actions, validity period, and freshness requirements. The robot activates the map and brief together after validating that both refer to the same site and compatible coordinate frame.

Freshness depends on the action. A surveyed path can support an inspection while live obstacle detection is available. A moisture reading may become too old to justify watering in the same interval. Offline authorization is bounded by time, area, and permitted actions because changes issued by the node take effect on the robot when it receives them. The robot can continue approved inspection work while the brief is valid and it can verify its pose and boundaries. If those conditions fail, it stops the affected work and returns to dock if the current conditions and local policy allow it.

## 6. Parallel decisions and coordination

While the robot navigates and gathers evidence, the site node can analyze earlier images, ingest readings, and plan the next inspection. Two robots can work in separate beds concurrently. Work that shares a route segment, dock, plant, actuator, or water budget requires coordination. The site node reserves shared resources when issuing an assignment. Each assignment has a validity deadline and a monotonically increasing revision. Before reassigning a shared aisle after a loss of contact, the node needs evidence that it is clear. An expired lease ends authorization while physical occupancy can persist.

For watering, the robot records its intent durably under a unique action ID before actuating and records the outcome afterward, including measured delivery when available. A restart between the two writes leaves the action outcome unknown. Automatic retry stays blocked until evidence resolves the outcome. Event deduplication protects the digital record, and actuator evidence resolves what happened in the garden.

## 7. Garden inspection under intermittent connectivity

1. The node schedules a morning inspection and issues a brief with plant IDs, route bounds, and the inspection window.
2. TOMO encounters a hose and chooses a permitted detour if it can verify one. It reports the plant as inaccessible if no permitted route is available.
3. TOMO records a photo of T-023, its pose, and a wilting prediction. When Wi-Fi drops, the robot queues the event and continues eligible inspection work.
4. After reconnection, the node stores the event and acknowledges it. It combines the observation with moisture and watering history and schedules an evening follow-up.
5. The next observation lets the node close the task or escalate it for review.

If the site node fails, cached work can proceed within the brief’s limits. After a robot restart, the robot verifies its pose and authorization, reloads its outbox, and reconciles any pending action. A future standby node could restore site state from a replica. Promotion requires a mechanism that prevents two nodes from issuing valid assignments for one site.

## 8. Prototype and evaluation

The first milestone uses one robot, one node, and a bounded garden. TOMO navigates to known plants, captures images, and replays pending observations after a forced outage. The second milestone adds plant identification, moisture readings, and follow-up decisions. The third adds watering with explicit authorization and measured outcomes. Sowing follows once plant registration and physical action tracking are validated.

Run matched routes with three configurations: continuous site connectivity, full site state on the robot, and the proposed site node with a bounded robot cache. Hold the route and sensing stack constant where practical. Measure completed inspections, observation-to-decision latency, bytes sent, energy per route, and time to reconcile after reconnecting. Inject duplicate events, stale briefs, changed maps, delayed readings, outages, and restarts during actuation. Require replay without duplicate logical task records, rejection of expired briefs for new work, and zero automatic watering retries when the outcome is unknown. A later two-robot trial should validate exclusive access to a shared dock while both robots make progress in separate beds.

## 9. Conclusion

TOMO’s site node keeps the garden’s memory and decides what work is due. The robot uses onboard inference and cached context to decide how to execute that work within its authorization. Versioned briefs connect planning to execution, and durable observations and outcomes inform the next decision. Each garden becomes a unit of distributed spatial intelligence that can operate locally and share selected information across sites.
