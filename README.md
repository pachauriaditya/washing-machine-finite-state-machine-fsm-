# 🧺 Washing Machine Controller — FSM Simulator

<p align="center">
  <b>An Interactive Finite State Machine Simulation of an Automatic Washing Machine</b>
</p>

<p align="center">
  Simulate washing cycles, visualize state transitions, test input sequences, and explore DFA concepts through an interactive browser-based controller.
</p>

---

## 🌐 Live Demo

🚀 **[Try the Washing Machine FSM Simulator](https://washing-machine-finite-state-machin-smoky.vercel.app/)**

📂 **[View Source Code on GitHub](https://github.com/pachauriaditya/washing-machine-finite-state-machine-fsm-)**

---

## 📖 Overview

The **Washing Machine Controller** is an interactive browser-based simulation of an automatic washing machine designed using the concepts of a **Deterministic Finite Automaton (DFA)** and a **Moore Machine**.

The simulator models the complete washing cycle, transitioning between states according to user inputs and sensor events. It also incorporates safety handling, including a door-open detection mechanism that sends the machine into an error state during operation.

The project demonstrates how finite state machines can be used to model real-world sequential systems in a simple and visual way.

---

## ✨ Features

- 🔄 Interactive state transitions
- 🧠 DFA-based controller logic
- 📊 Dynamic state diagram visualization
- 📋 Interactive transition table
- 💡 Real-time output indicators
- 🚪 Door-open safety detection
- ❌ Error and trap state handling
- 🔁 Reset functionality
- ▶️ Automatic washing cycle simulation
- 🧪 Input string testing
- 📝 Real-time event log
- 🌙 Light and dark theme support
- 📱 Responsive interface

---

## 🔄 Washing Cycle

The controller executes the washing cycle in a predefined sequence:

| Step | State | Operation |
|---|---|---|
| 1 | `Idle` | Wait for start command |
| 2 | `Fill1` | Fill the drum with water |
| 3 | `Wash` | Wash clothes using the drum motor |
| 4 | `Drain1` | Drain the first batch of water |
| 5 | `Fill2` | Fill fresh water for rinsing |
| 6 | `Rinse` | Rinse clothes |
| 7 | `Drain2` | Drain rinse water |
| 8 | `Spin` | Spin to remove excess water |
| 9 | `Done` | Washing cycle completed |

---

## 🔤 Input Alphabet (Σ)

The controller receives inputs from buttons and simulated sensor events.

| Symbol | Input | Description |
|:---:|---|---|
| `s` | Start | Start button pressed |
| `f` | Water Full | Water level sensor indicates full |
| `t` | Timer Done | Timer cycle completed |
| `e` | Drum Empty | Draining operation completed |
| `d` | Door Open | Door opened during operation |
| `r` | Reset | Reset controller |

---

## 🧩 States (Q)

The machine consists of 10 states.

| State | Description |
|---|---|
| `Idle` | Initial state; waiting for start |
| `Fill1` | First water filling phase |
| `Wash` | Washing operation |
| `Drain1` | First draining phase |
| `Fill2` | Second water filling phase |
| `Rinse` | Rinsing operation |
| `Drain2` | Second draining phase |
| `Spin` | Spin cycle |
| `Done` | Accepting state; cycle completed |
| `Error` | Trap state for safety violations |

---

## 🔀 State Transition Logic

The controller follows the transition sequence below:

```text
Idle   --s--> Fill1
Fill1  --f--> Wash
Wash   --t--> Drain1
Drain1 --e--> Fill2
Fill2  --f--> Rinse
Rinse  --t--> Drain2
Drain2 --e--> Spin
Spin   --t--> Done
Done   --r--> Idle
Error  --r--> Idle
```

### 🚨 Safety Mechanism

Opening the door (`d`) during any active washing state causes the controller to transition into the `Error` state.

```text
Fill1 ─┐
Wash ──┤
Drain1 ┤
Fill2 ─┤
Rinse ─┤── d (Door Open) ──> Error
Drain2 ┤
Spin ──┘
```

The `Error` state acts as a trap state. The controller remains in this state until the reset input (`r`) is received.

---

## 📊 Transition Table

| State | `s` | `f` | `t` | `e` | `d` | `r` |
|---|---|---|---|---|---|
| `Idle` | Fill1 | – | – | – | – |
| `Fill1` | – | Wash | – | – | Error |
| `Wash` | – | – | Drain1 | – | Error |
| `Drain1` | – | – | – | Fill2 | Error |
| `Fill2` | – | Rinse | – | – | Error |
| `Rinse` | – | – | Drain2 | – | Error |
| `Drain2` | – | – | – | Spin | Error |
| `Spin` | – | – | Done | – | Error |
| `Done` | – | – | – | – | Idle |
| `Error` | – | – | – | – | Idle |

> `–` indicates that the input is ignored and the machine remains in its current state.

---

## 🎯 Accepted Input Sequence

A complete washing cycle can be completed using the following input sequence:

```text
s f t e f t e t
```

### Compact Format

```text
sfteftet
```

### Execution Trace

| Input | Transition | Operation |
|:---:|---|---|
| `s` | Idle → Fill1 | Start cycle |
| `f` | Fill1 → Wash | Water filling completed |
| `t` | Wash → Drain1 | Washing timer completed |
| `e` | Drain1 → Fill2 | First drain completed |
| `f` | Fill2 → Rinse | Rinse water filled |
| `t` | Rinse → Drain2 | Rinsing completed |
| `e` | Drain2 → Spin | Second drain completed |
| `t` | Spin → Done | Spin cycle completed |

The input sequence is **accepted** because the machine reaches the final accepting state `Done`.

---

## 🧮 Formal DFA Definition

The washing machine controller is formally represented as:

\[
M = (Q, \Sigma, \delta, q_0, F)
\]

Where:

- **Q** — Set of states
- **Σ** — Input alphabet
- **δ** — Transition function
- **q₀** — Initial state
- **F** — Set of accepting states

### Formal Components

```text
Q = {Idle, Fill1, Wash, Drain1, Fill2, Rinse, Drain2, Spin, Done, Error}

Σ = {s, f, t, e, d, r}

q₀ = Idle

F = {Done}
```

Transition function:

\[
\delta : Q \times \Sigma \rightarrow Q
\]

The machine accepts an input string if processing the string from the initial state `Idle` results in the accepting state `Done`.

---

## 💡 Output Indicators

The simulator provides visual output indicators corresponding to the current machine state.

| Indicator | Function |
|---|---|
| 🚰 Inlet Valve | Controls water entry into the drum |
| ⚙️ Drum Motor | Controls drum movement |
| 💧 Drain Pump | Drains water from the machine |
| 🔒 Door Lock | Locks the door during operation |
| 🔔 Buzzer | Signals completion or error |

The output indicators change dynamically as the controller transitions between states.

---

## 🖥️ Technologies Used

<p>

- HTML5 — Structure
- CSS3 — Styling and responsive design
- JavaScript — FSM logic and interactive functionality
- SVG — State diagram rendering

</p>

### Core Concepts

- Finite State Machine (FSM)
- Deterministic Finite Automaton (DFA)
- Moore Machine
- State transition functions
- Input alphabet
- Accepting states
- Trap states
- Event-driven programming

---

## 🚀 Getting Started

Run the project locally without installing any dependencies.

### Clone the Repository

```bash
git clone https://github.com/pachauriaditya/washing-machine-finite-state-machine-fsm-.git
```

### Navigate to the Project

```bash
cd washing-machine-finite-state-machine-fsm-
```

### Run the Simulator

Open `index.html` in your browser.

Alternatively, use **Live Server** in Visual Studio Code for a local preview.

---

## 🧪 Testing

### Manual Simulation

Use the interactive input buttons to simulate the controller:

```text
s → f → t → e → f → t → e → t
```

Observe the state changes, output indicators, state diagram, and event log.

### Input String Testing

Enter an input string into the String Tester to verify whether the controller reaches the accepting state.

**Valid Example:**

```text
sfteftet
```

Expected result:

```text
Accepted — Ends in Done
```

Invalid symbols are detected and reported by the simulator.

---

## 📂 Project Structure

```text
washing-machine-finite-state-machine-fsm-/
│
├── index.html
├── README.md
└── Washing Machine Controller – FSM.html
```

---

## 👨‍💻 Contributors

- **Aditya Srivastava**
- **Aditya Pachauri**

---

## 🎓 Purpose

This project was developed as an educational simulation to demonstrate the application of Finite State Machines in modeling real-world systems.

It provides a practical understanding of how inputs, states, transitions, outputs, and safety conditions work together to control a sequential system.

---

<p align="center">
  Made using FSM concepts
</p>

