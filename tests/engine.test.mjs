import test from 'node:test';
import assert from 'node:assert/strict';
import {assess} from '../engine.mjs';
const cases=[
  [
    "hazard overrides matching rule",
    {
      "category": "computer",
      "symptom": "WiFi and sparks",
      "hazard": "no"
    },
    "stop"
  ],
  [
    "affirmative hazard",
    {
      "category": "appliance",
      "symptom": "error",
      "hazard": "yes"
    },
    "stop"
  ],
  [
    "unknown hazard",
    {
      "category": "computer",
      "symptom": "slow",
      "hazard": "unknown"
    },
    "hold"
  ],
  [
    "network",
    {
      "category": "computer",
      "symptom": "WiFi offline",
      "hazard": "no"
    },
    "guided"
  ],
  [
    "performance",
    {
      "category": "computer",
      "symptom": "freezing",
      "hazard": "no"
    },
    "guided"
  ],
  [
    "display",
    {
      "category": "computer",
      "symptom": "black screen",
      "hazard": "no"
    },
    "guided"
  ],
  [
    "charging",
    {
      "category": "electronics",
      "symptom": "not charging",
      "hazard": "no"
    },
    "guided"
  ],
  [
    "appliance",
    {
      "category": "appliance",
      "symptom": "E01",
      "hazard": "no"
    },
    "guided"
  ],
  [
    "unsupported",
    {
      "category": "other",
      "symptom": "broken",
      "hazard": "no"
    },
    "hold"
  ],
  [
    "battery",
    {
      "category": "electronics",
      "symptom": "swollen battery",
      "hazard": "no"
    },
    "stop"
  ],
  [
    "hazard model",
    {
      "category": "appliance",
      "model": "microwave",
      "symptom": "E1",
      "hazard": "no"
    },
    "stop"
  ],
  [
    "missing safety",
    {
      "category": "computer",
      "symptom": "slow"
    },
    "hold"
  ]
];
for(const [name,input,status] of cases) test(name,()=>{const r=assess(input);assert.equal(r.status,status);if(status!=='guided')assert.deepEqual(r.parts,[]);});
for(const [i,input] of [{},{category:'fake',symptom:'abc'},{category:'computer',symptom:' '},{category:'computer',symptom:'x'.repeat(2001)},{category:'computer',symptom:'x',model:'x'.repeat(151)}].entries())test('validation '+i,()=>assert.throws(()=>assess(input)));
