'use strict';const $=id=>document.getElementById(id);
const nodeData=[
['JSONL deliveries','Deterministic synthetic ride deliveries, including replay and corrections.','Grain: source filename and raw event payload.'],
['Bronze Delta ingestion','Insert-only Delta MERGE by deterministic SHA-256 event identity prevents exact-delivery duplication.','Grain: distinct source filename and payload.'],
['Data validation','Check malformed JSON, IDs, positive completed-ride distance, timestamp ordering and cancelled-ride constraints.','Invalid records are routed to quarantine with reasons.'],
['Silver versioned MERGE','Highest version, event timestamp and event key select the current logical ride; stale revisions are ignored.','Grain: one latest valid version per ride.'],
['dbt analytical marts','Incremental trip fact, driver dimension, city/day and driver/month marts, seven-calendar-day revenue.','Gold marts rebuild from current facts to avoid stale corrections.'],
['Rejected events / quarantine','Malformed or business-rule-invalid events are preserved separately for audit.','Grain: rejected event key.'],
['Reconciliation / exports','dbt source and model tests, singular tests, revenue and ride-count assertions, CSV and JSON exports.','Replay safety is documented; no production SLA claimed.']
];
document.querySelectorAll('[data-node]').forEach(b=>b.addEventListener('click',()=>{const d=nodeData[Number(b.dataset.node)];document.querySelectorAll('[data-node]').forEach(x=>x.setAttribute('aria-pressed',String(x===b)));$('node-title').textContent=d[0];$('node-detail').textContent=d[1];$('node-contract').textContent=d[2];}));
