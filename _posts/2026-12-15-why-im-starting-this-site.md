---
title: "Why an E&I engineer is starting a blog"
description: "After 19 years verifying safety-critical systems, I'm building my own, with digital twins, Arduino, IoT and PLCs. Here's why, and what I'll write about."
tags: [meta, digital twin, arduino, iot, plc]
---

For most of my career, my job has been to ask one question over and over: *will this system do what
it's supposed to do when it matters?*

Fire and gas detectors, emergency shutdown valves, generators and UPS systems, hazardous-area equipment.
On offshore platforms, gas plants and wind farm substations, someone independent has to check that the
safety-critical pieces meet their performance standards. That's been me, for 19 years and counting.

## Why write now

After so many years of checking other people's control and safety systems, I wanted to build some of
my own. I also kept noticing the same thing on projects: **we collect huge amounts of data from our
equipment and use very little of it.** Test results, maintenance records and alarm logs often end up
in spreadsheets and PDFs that nobody looks at again.

So I'm working on hands-on projects in four areas:

- **Digital twins**: virtual models of real equipment, fed with live data, to monitor condition and
  test "what if" before it happens on site
- **Arduino**: small microcontroller builds with sensors and actuators, to turn ideas into working hardware
- **IoT**: getting field data off the equipment and into dashboards and alerts
- **PLC programming**: ladder logic and control sequences, the same building blocks behind the
  shutdown systems I verify

I'm not a software engineer, and this blog won't pretend otherwise. It's a record of an engineer
learning in public: what worked, what didn't, and what I'd do differently.

## What to expect here

> Write down what you learn, while it's still hard. That's when it's most useful to someone else.

I'll mostly write about:

1. **Builds**: Arduino circuits, IoT setups, PLC programs and digital twin models, with the code and wiring.
2. **Engineering lessons**: things I've learned from verification work that I wish someone had told me earlier.
3. **Bridging the two**: where automation and connected systems fit (and don't fit) in safety-critical engineering.

If any of that is useful to you, or you're on a similar path, [I'd love to hear from you]({{ '/contact/' | relative_url }}).
