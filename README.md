# How to Build an AI Agent

**An agent is a workflow around an LLM, not a prompt.**
This guide merges 8 posts into one build path, then adds the Staff Engineer layer for production.

---

## Part 1: The build path

### 1. Frame the problem
- One narrow task with a success metric
- Define inputs, outputs and schemas
- Write the system prompt last, not first

### 2. Pick a workflow pattern
Start simple. Climb only when the task needs it.

| Pattern | Use when |
|---|---|
| Single-shot | One prompt, one answer: classify, summarize, extract |
| Chaining | Fixed steps feeding each other: draft, check, format |
| Routing | Different input types need different prompts or models |
| Tools | It must read or change real systems (DB, API, search) |
| Evaluator loop | Quality matters and you can score output |
| Orchestrator / parallel | Independent or unpredictable subtasks, multi-agent work |
| Autonomous | Last step, only after tools, evals and safety limits are proven |

### 3. Build the core
- **LLM:** start with a hosted API
- **Logic:** ReAct, or plan → execute → review
- **Tools:** APIs, DB, search, each with a strict JSON schema
- **Memory:** short-term chat history plus a long-term vector store. Retrieve scoped context; never dump whole files

### 4. Make it safe
- Scopes, allowlists, fallbacks, human escalation
- Controlled autonomy beats random retries

### 5. Test and monitor
- Eval harness: test cases, latency, cost, failure rate
- Tracing with Langfuse or LangSmith
- Prompt versioning and model fallbacks

### 6. Ship
- FastAPI + Docker, then cloud
- Feedback loop to improve prompts, tools and memory

### Suggested project layout
```
agent-project/
├── config/      YAML settings
├── src/
│   ├── llm/     model clients
│   ├── tools/   one file per tool + schema
│   └── utils/   rate limiter, cache, logger
├── data/
├── examples/
├── notebooks/
├── tests/       eval cases
└── Dockerfile
```

### Common mistakes
- Jumping to LangGraph or CrewAI before the pattern is clear
- Going autonomous on day one
- No success metric, so no way to know it works
- Prompt tweaks with no eval set behind them

---

## Part 2: The Staff Engineer layer

Making an agent work is the start. Design it to fail safely, be measured and keep improving.

### 1. The agent harness
LLM = brain. Harness = operating environment. Tools = hands.
A strong model in a weak harness is still a weak system.

| Component | Job |
|---|---|
| Agent loop | Controls reasoning and execution cycles |
| Tools | Database, APIs, search, external services |
| Permissions | What the agent may access |
| State | Execution and workflow progress |
| Memory | Relevant historical context |
| Sandbox | Contains dangerous execution |
| Guardrails | Validate inputs, outputs and actions |
| Observability | Records execution, errors and cost |
| Evaluations | Measure whether it did the job right |

### 2. Three production patterns
| Pattern | Example | Optimizes |
|---|---|---|
| Customer-facing | AI assistant inside an ERP | Accuracy, latency, cost, account permissions |
| Internal enterprise | Vendor management, approvals | Security, integration, workflow reliability |
| Developer platform | AI SRE for incident triage | MTTR, governance, scalability |

### 3. Hard rules
- **Never let the LLM enforce authorization.** Do it in the backend.
- Prevent cross-tenant leaks: retrieve only account-specific data
- Validate tool arguments before execution
- Add loop limits and stopping criteria
- Human approval for sensitive actions, plus an audit log
- Start with one high-volume workflow, not ten agents

### 4. Evaluating agents
Judge the **outcome and constraints**, not one exact tool sequence. Several paths can be correct.

- **Span level:** one operation (was the SQL correct?)
- **Trace level:** one full run (followed the approval policy? grounded?)
- **Session level:** many turns (kept context? cost reasonable?)

Adopt evaluators in this order: code check → binary pass/fail → LLM judge → harness-as-judge.
Add LLM judges only after you have a human-labelled eval set.

### 5. The feedback loop
Capture traces → analyze failures → name the category → human annotation → build evaluator → update golden dataset → regression evals → quality gate → staged rollout → online evals.

Classify the failure before changing anything:

| Failure | Fix |
|---|---|
| Wrong document retrieved | Improve retrieval and reranking |
| Wrong tool selected | Better tool descriptions and routing |
| Unauthorized data returned | Fix backend authorization |
| Repeated tool calls | Loop limits, stopping criteria |
| High token use | Trim context, route models |
| Incorrect final answer | Improve grounding and validation |

### 6. Metrics
Task success rate, tool success rate, retrieval precision, groundedness, P95 latency, cost per task, failure rate, MTTR.

> Illustrative gate, not a standard: 95% task success, 99% tool success, 3s P95, Rs 1 per task. Real targets depend on workload and risk.

### 7. Stack by layer
| Layer | Technologies |
|---|---|
| Backend | Python, FastAPI |
| Orchestration | LangGraph, Mastra |
| LLM | OpenAI, Gemini, open-source |
| Retrieval | PostgreSQL + pgvector, Qdrant |
| Cache and state | Redis |
| Workflow | Temporal, LangGraph |
| Observability | OpenTelemetry, Arize Phoenix, Langfuse |
| Evaluation | pytest, custom evaluators, LLM judges |
| Deployment | Docker, Kubernetes, AWS |
| Security | OAuth2, RBAC, secrets management |

Don't learn all of it at once. Architecture first, tools second.

### 8. Capstone: Enterprise AI Operations Agent
Skip another basic RAG chatbot. Start with the internal enterprise pattern, then move to the platform pattern.

**Features:** natural-language queries on business data, RAG over policies, DB and API tools, multi-step workflows, RBAC, human approval, Redis state and caching, OpenTelemetry tracing, automated evals, cost monitoring.

| Week | Focus | Deliverable |
|---|---|---|
| 1 | Agent loop, tools, state, orchestration | Working agent |
| 2 | Context engineering, RAG, RBAC, concurrency | Secure enterprise agent |
| 3 | Tracing, evaluators, golden datasets | Evaluation framework |
| 4 | Docker, AWS, load testing, monitoring | Production deployment |

---

**Learn the pattern first. Pick the framework second.**
