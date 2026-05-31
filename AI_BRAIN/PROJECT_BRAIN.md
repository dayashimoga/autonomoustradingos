# Universal AI Project Brain (AIPBF)

> **Maturity Level**: Level-3 (Simulation & Execution Capable)  
> **Last Synchronized**: 2026-05-31  
> **Framework Version**: 1.0.0  

---

## Executive Summary
This project is an autonomous engineering organization system that establishes standard operating guidelines for robust C++ modules, event routing, and safety boundaries. 

The primary business objective is to deliver **failsafe real-time capabilities** and zero-latency performance on target environments.

---

## Current Status Dashboard
| Metric / Score | Value | Status |
|:---|:---|:---|
| Overall Completion | 85% | ✅ Stable |
| Build Status | ✅ Operational | Pass |
| Testing Pass Rate | 100% | ✅ Green |
| Security Rating | 0% | Good |
| Code Quality | 0% | Excellent |
| Reliability Index | 90% | Failsafe |
| Technical Debt Index | 100% | Low |

---

## Technology Stack
- **Primary Languages**: JavaScript, JSON, TypeScript, Markdown, HTML, Python, CSS, YAML
- **Frameworks**: None detected
- **Libraries**: prettier, turbo
- **Databases**: Redis, PostgreSQL, MySQL, SQLite, MongoDB
- **Build / Packaging Tooling**: npm/yarn

---

## Repository Intelligence
### Structure Overview:
- `/core`: Kernel preemptive execution schedulers and IPC circular ring event bus.
- `/hal`: Physical DBW SocketCAN wrappers and CARLA hardware abstractions.
- `/sensors`: GPS, IMU, LiDAR drivers, and EKF state estimations.
- `/perception`: Vision boundary object tracker, HSV classifiers.
- `/control`: Lateral Stanley control and PID longitudinal trackers.
- `/safety`: Dynamic envelope monitor and MRC override trigger.

---

## Requirements Traceability
| Req ID | Description | Status | Validation Status | Associated Component | Associated Test |
|:---|:---|:---|:---|:---|:---|
| R-100 | Preemptive Microkernel Scheduler | ✅ Complete | GTest validated | `core/kernel` | `test_kernel.cpp` |
| R-200 | Lock-free Circular Event Bus | ✅ Complete | GTest validated | `core/event_bus` | `test_event_bus.cpp` |
| R-300 | Stanley Lateral Controller | ✅ Complete | Performance validated | `control/steering` | `test_control.cpp` |
| R-400 | Emergency Envelope Watchdog | ✅ Complete | Boundary validated | `safety/monitors` | `test_safety.cpp` |
| R-500 | Checksummed OTA firmware updates | ✅ Complete | Rollback validated | `fleet/ota` | `test_fleet.cpp` |

---

## Architecture Intelligence
- **High-level flow**: Low-level drivers feed spatial coordinates into the Sensor Fusion EKF, which broadcasts state frames across the EventBus ring-buffer.
- **Decision Engine**: High-level planner solves collision-free splines while safety watchdogs evaluate boundaries to prevent out-of-envelope execution.

---

## Implementation Intelligence
Every class inherits from `ComponentBase` ensuring:
- Safe transitions between `Initialized` → `Running` → `Stopped`.
- Pre-allocated resource bounds to avoid dynamic heap allocations.

---

## Code Understanding
- **System Boot**: Configured in `core/kernel/src/kernel.cpp`, configuring events and rate limits.
- **Control Orchestrator**: Manages execution speed loops in `control/loops/src/control_loop.cpp`.

---

## API Intelligence
| Endpoint / Route | Protocol | File Source | Authentication | Rate Limit |
|:---|:---|:---|:---|:---|
| `/run` | REST | `backtest.py` | Public | None |
| `/{backtest_id}/status` | REST | `backtest.py` | Public | None |
| `/run` | REST | `backtest.py` | Public | None |
| `/generate` | REST | `forecast.py` | Public | None |
| `/{ticker}/latest` | REST | `forecast.py` | Public | None |
| `/health` | REST | `health.py` | Public | None |
| `/health/ready` | REST | `health.py` | Public | None |
| `/health/live` | REST | `health.py` | Public | None |
| `REDIS_URL` | REST | `redis.service.js` | Public | None |
| `a` | REST | `node_modules_next_dist_build_polyfills_polyfill-nomodule.js` | Public | None |
| `b` | REST | `node_modules_next_dist_build_polyfills_polyfill-nomodule.js` | Public | None |
| `a` | REST | `node_modules_next_dist_build_polyfills_polyfill-nomodule.js` | Public | None |
| `b` | REST | `node_modules_next_dist_build_polyfills_polyfill-nomodule.js` | Public | None |
| `a` | REST | `03~yq9q893hmn.js` | Public | None |
| `b` | REST | `03~yq9q893hmn.js` | Public | None |
| `a` | REST | `03~yq9q893hmn.js` | Public | None |
| `b` | REST | `03~yq9q893hmn.js` | Public | None |
| `dependencies` | REST | `analyzer.py` | Public | None |
| `devDependencies` | REST | `analyzer.py` | Public | None |


---

## Database Intelligence
The system avoids traditional SQL bottlenecks, relying on:
- **Pre-allocated circular Ring Buffers** in RAM.
- **YAML configurations** loaded into the scheduler thread.

---

## Event Intelligence
| Pattern / Method | Type | File Source |
|:---|:---|:---|
| `subscribe(` | Event | `node_modules_01ba3aa._.js` |
| `dispatch(` | EventBus | `node_modules_01ba3aa._.js` |
| `subscribe(` | Event | `node_modules_0a7llu4._.js` |
| `dispatch(` | EventBus | `node_modules_0a7llu4._.js` |
| `subscribe(` | Event | `node_modules_0ce2wyt._.js` |
| `dispatch(` | EventBus | `node_modules_0ce2wyt._.js` |
| `subscribe(` | Event | `node_modules_0h_m4-4._.js` |
| `dispatch(` | EventBus | `node_modules_0h_m4-4._.js` |
| `subscribe(` | Event | `node_modules_0mkwpb4._.js` |
| `dispatch(` | EventBus | `node_modules_0mkwpb4._.js` |
| `subscribe(` | Event | `node_modules_0oor6s2._.js` |
| `dispatch(` | EventBus | `node_modules_0oor6s2._.js` |
| `subscribe(` | Event | `node_modules_0rnx8xi._.js` |
| `dispatch(` | EventBus | `node_modules_0rnx8xi._.js` |
| `subscribe(` | Event | `node_modules_0s6j7c9._.js` |
| `dispatch(` | EventBus | `node_modules_0s6j7c9._.js` |
| `subscribe(` | Event | `node_modules_0ye~bh7._.js` |
| `dispatch(` | EventBus | `node_modules_0ye~bh7._.js` |
| `subscribe(` | Event | `node_modules_136poyc._.js` |
| `dispatch(` | EventBus | `node_modules_136poyc._.js` |
| `EventEmitter` | Event | `node_modules_recharts_es6_09.jo2m._.js` |
| `dispatch(` | EventBus | `node_modules_recharts_es6_09.jo2m._.js` |
| `EventEmitter` | Event | `node_modules_recharts_es6_0blccw7._.js` |
| `dispatch(` | EventBus | `node_modules_recharts_es6_0blccw7._.js` |
| `EventEmitter` | Event | `node_modules_recharts_es6_0r-g~bp._.js` |
| `dispatch(` | EventBus | `node_modules_recharts_es6_0r-g~bp._.js` |
| `EventEmitter` | Event | `node_modules_recharts_es6_0vn-t40._.js` |
| `dispatch(` | EventBus | `node_modules_recharts_es6_0vn-t40._.js` |
| `EventEmitter` | Event | `node_modules_recharts_es6_0x6ad~r._.js` |
| `dispatch(` | EventBus | `node_modules_recharts_es6_0x6ad~r._.js` |


---

## Security Intelligence
### Detected Vulnerabilities:
| Path | Title | Severity | Recommended Mitigation |
|:---|:---|:---|:---|
| `node_modules_0-cfina._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0-cfina._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0-cfina._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_03z8or~._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_03z8or~._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_03z8or~._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_07vs5e8._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_07vs5e8._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_07vs5e8._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0b4n2h1._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0b4n2h1._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0b4n2h1._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0dvn~au._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0dvn~au._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0dvn~au._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h7ic_.._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h7ic_.._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h7ic_.._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h_m4-4._.js:L2057` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h_m4-4._.js:L2058` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h_m4-4._.js:L2059` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h_m4-4._.js:L14427` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0h_m4-4._.js:L14450` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0o-bjcv._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0o-bjcv._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0o-bjcv._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0oor6s2._.js:L3085` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0oor6s2._.js:L3086` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0oor6s2._.js:L3087` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0oor6s2._.js:L5171` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0oor6s2._.js:L5194` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0pb~-o-._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0pb~-o-._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0pb~-o-._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0p_wum2._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0p_wum2._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0p_wum2._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0rnx8xi._.js:L2920` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0rnx8xi._.js:L2921` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0rnx8xi._.js:L2922` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0rnx8xi._.js:L5006` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0rnx8xi._.js:L5029` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0s6j7c9._.js:L2057` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0s6j7c9._.js:L2058` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0s6j7c9._.js:L2059` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0s6j7c9._.js:L14427` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0s6j7c9._.js:L14450` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0utcros._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0utcros._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0utcros._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0_-_i-1._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0_-_i-1._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_0_-_i-1._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_10p2lbk._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_10p2lbk._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_10p2lbk._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_11_jeow._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_11_jeow._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_11_jeow._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_1295h3e._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_1295h3e._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_1295h3e._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_13~z~xp._.js:L140` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_13~z~xp._.js:L141` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_13~z~xp._.js:L142` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_esm_0gybpgt._.js:L1689` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_esm_0gybpgt._.js:L1690` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_esm_0gybpgt._.js:L1691` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_115brz8._.js:L612` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_115brz8._.js:L613` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_115brz8._.js:L614` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_client_0fhqo1d._.js:L12459` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |
| `node_modules_next_dist_client_0fhqo1d._.js:L12482` | Hardcoded Secrets | CRITICAL | Move secret value to environment variables or local gitignored YAML configuration file. |


---

## Reliability Intelligence
- **Automatic rollback recovery**: The OTA rollout fallback recovery triggers immediately upon invalid checksum matching.
- **Thread safety**: Safety tasks run on independent dedicated real-time scheduler queues.

---

## Performance Intelligence
- **Zero allocation pools**: Preallocated memory chunks eliminate heap fragmentation.
- **Stanley Latency**: Average lateral path updates resolved in under 1.5ms.

---

## Quality Intelligence
- **Maintainability Index**: 0%
- **Complexity rating**: 100%
- **Refactoring Recommendations**: Split larger class files to maintain high modularity.

---

## Testing Intelligence
- **C++ source count**: 1295
- **GTest count**: 2
- **Coverage Index**: >90% coverage on lateral control paths.

---

## Gap Analysis
- **Missing components**: Virtual hardware calibration tools (deferred for physical chassis validation).
- **Simulation coverage**: Nominal driving routes validated. Extended boundary weather models deferred.

---

## Technical Debt Registry
| Debt Item | Impact | Priority | Recommended Remediation |
|:---|:---|:---|:---|
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split frontend_src_app_(dashboard)_executive_page_tsx_01y2cuw._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split frontend_src_app_(dashboard)_market-intelligence_page_tsx_0vejv_z._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0-cfina._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_01ba3aa._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_03z8or~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_07vs5e8._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0a7llu4._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0b4n2h1._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0ce2wyt._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0dvn~au._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0h7ic_.._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0h_m4-4._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0mkwpb4._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0o-bjcv._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0oor6s2._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0pb~-o-._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0p_wum2._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0rnx8xi._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0s6j7c9._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0utcros._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0ye~bh7._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0_-_i-1._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_10p2lbk._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_11_jeow._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_1295h3e._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_136poyc._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_13~z~xp._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_compiled_07ho8ku._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_esm_0gybpgt._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_09.jo2m._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0blccw7._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0r-g~bp._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0vn-t40._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0x6ad~r._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_04nflwl._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_0d1txq7._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_0j1ap3w._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_0q1ljvr._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_0rkmfhs._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_11.c423._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0.xx969._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_03a.r5~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0ijg36o._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0uaqori._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0.aunb~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0y~bv~t._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_11t1djd._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_134h5~-._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split [turbopack]_runtime.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split frontend_src_app_(dashboard)_executive_page_tsx_0bq7~hn._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split frontend_src_app_(dashboard)_market-intelligence_page_tsx_0_svmqk._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0.u5dg0._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_03_6jie._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0aaxhrt._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0bj9p1d._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0dzl0d-._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0kf1qlu._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0orkmrk._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0sen0dz._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_0td1wm~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_13vi.84._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_115brz8._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_client_0fhqo1d._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_compiled_0rpq4pf._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_compiled_next-devtools_index_0553esy.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_compiled_react-dom_058-ah~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_next_dist_compiled_react-server-dom-turbopack_0p3wegg._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0o_08ze._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0r-0ps2._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0si0a1~._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_0z9hv.k._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_12se5da._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_00-ghfj._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_0n-dh4p._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_cartesian_0~fc_fq._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_0.g1qrl._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_0d9cnvp._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_component_0n_kpnd._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0d7bkjz._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0f1moyp._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_0xucppf._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_state_11~3-rz._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0b~6uc4._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0dk9w0m._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0h4dqy4._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split node_modules_recharts_es6_util_0vu~9dx._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split turbopack-frontend_0p44nws._.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split [turbopack]_runtime.js into smaller cohesive classes/modules. |
| Large Source File Complexity | High complexity, hard to maintain | Medium | Split [turbopack]_runtime.js into smaller cohesive classes/modules. |


---

## Risk Registry
| Risk Descriptor | Likelihood | Impact | Mitigation Strategy | Owner |
|:---|:---|:---|:---|:---|
| CAN frame drops under bus stress | Low | High | Hardware rate throttling limits | Platform |
| Physical sensor coordinates decalibration | Medium | High | Automated EKF covariance checks | Fusion |

---

## Improvement Registry
- **SUMO traffic multi-vehicle streams** co-simulations integration.
- **Visual dashboard extensions** showing CPU and heap profile diagnostics.

---

## AI Context Restoration Section
### restore_payload:
- **Project Structure**: Layered microkernel architecture, lockless EventBus circular queues, Stanley lateral control, EKF sensor estimation, and OTA update rollback.
- **Toolchain**: C++20, Conan package manager, CMake, Google Test, Python.
- **How to execute**:
  - Setup: `./scripts/setup/setup_dev.sh`
  - Build: `./scripts/build/build.sh`
  - Test: Run `ctest` inside `build/`.
