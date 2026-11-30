# 🧺 Washing Machine Controller – Finite State Machine

A **Washing Machine Controller** implemented using a **Deterministic Finite Automaton (DFA)**. This project simulates the operation of an automatic washing machine by transitioning between different states based on user inputs and sensor events.

The controller follows a predefined washing cycle, ensuring that each stage is executed in the correct order. It also handles safety conditions, such as detecting when the door is opened during operation.

---

## 📌 Project Overview

The Washing Machine Controller is a browser-based interactive simulation of a washing machine using the concept of a **Finite State Machine (FSM)**.

The machine progresses through a sequence of washing operations, including:

- Initial idle state
- Water filling
- Washing
- Draining
- Rinsing
- Spinning
- Completion

Each transition is triggered by a specific input symbol. Invalid transitions are ignored, while safety violations can move the machine into an error state.

---

## ⚙️ Features

- 🔄 Interactive state transitions
- 🧠 DFA-based controller logic
- 📊 Visual state diagram
- 📋 Transition table
- 💡 Output indicators for:
  - Inlet Valve
  - Drum Motor
  - Drain Pump
  - Door Lock
  - Buzzer
- 🚪 Door-open safety detection
- ❌ Error / trap state
- 🔁 Reset functionality
- ▶️ Automatic washing cycle simulation
- 🧪 Input string testing
- 📝 Event log for state transitions
- 🌙 Light and dark theme support
- 📱 Responsive UI

---

## 🔄 Washing Cycle

The washing machine follows this sequence:

1. **Idle** – Machine is waiting for the start command.
2. **Fill 1** – Water enters the drum.
3. **Wash** – Drum motor operates to wash clothes.
4. **Drain 1** – Water is drained.
5. **Fill 2** – Fresh water enters for rinsing.
6. **Rinse** – Clothes are rinsed.
7. **Drain 2** – Water is drained again.
8. **Spin** – Drum spins to remove excess water.
9. **Done** – Washing cycle is successfully completed.

---

## 🔤 Input Alphabet (Σ)

| Symbol | Meaning |
|---|---|
| `s` | Start button pressed |
| `f` | Water level is full |
| `t` | Timer finished |
| `e` | Drum is empty |
| `d` | Door opened |
| `r` | Reset |

---

## 🧩 States (Q)

The controller contains 10 states:

| State | Description |
|---|---|
| `Idle` | Waiting for the start command |
| `Fill1` | First water filling phase |
| `Wash` | Washing operation |
| `Drain1` | First draining phase |
| `Fill2` | Second water filling phase |
| `Rinse` | Rinsing operation |
| `Drain2` | Second draining phase |
| `Spin` | Spin cycle |
| `Done` | Accepting state |
| `Error` | Trap state for safety violations |

---

## 🔀 State Transition Logic

The machine transitions between states according to the following sequence:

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

### 🚨 Safety Condition

If the door is opened (`d`) during an active washing cycle, the controller transitions to the `Error` state.

```text
Fill1, Wash, Drain1, Fill2, Rinse, Drain2, Spin
                    |
                    | d (Door Open)
                    v
                  Error
```

The `Error` state is a trap state until the reset input (`r`) is received.

---

## 📊 Transition Table

| State | `s` | `f` | `t` | `e` | `d` | `r` |
|---|---|---|---|---|---|
| Idle | Fill1 | – | – | – | – |
| Fill1 | – | Wash | – | Error | – |
| Wash | – | – | Drain1 | Error | – |
| Drain1 | – | – | – | Fill2 | Error |
| Fill2 | – | Rinse | – | Error | – |
| Rinse | – | – | Drain2 | Error | – |
| Drain2 | – | – | – | Spin | Error |
| Spin | – | – | Done | Error | – |
| Done | – | – | – | – | Idle |
| Error | – | – | – | – | Idle |

> **Note:** A dash (`–`) represents an input that leaves the machine in the same state.

---

## 🎯 Accepted Input String

The following input sequence completes the washing cycle:

```text
s f t e f t e t
```

Or without spaces:

```text
sfteftet
```

### Sequence Breakdown

| Input | State Transition | Operation |
|---|---|---|
| `s` | Idle → Fill1 | Start washing |
| `f` | Fill1 → Wash | Water filled |
| `t` | Wash → Drain1 | Washing timer completed |
| `e` | Drain1 → Fill2 | First drain completed |
| `f` | Fill2 → Rinse | Rinse water filled |
| `t` | Rinse → Drain2 | Rinsing completed |
| `e` | Drain2 → Spin | Second drain completed |
| `t` | Spin → Done | Spin cycle completed |

The string is **accepted** because the controller reaches the final accepting state `Done`.

---

## 🧮 Formal Definition

The washing machine is represented by a DFA:

\[
M = (Q, \Sigma, \delta, q_0, F)
\]

Where:

- **Q** = Set of states
- **Σ** = Input alphabet
- **δ** = Transition function
- **q₀** = Initial state
- **F** = Set of accepting states

```text
Q  = {Idle, Fill1, Wash, Drain1, Fill2, Rinse, Drain2, Spin, Done, Error}

Σ  = {s, f, t, e, d, r}

q₀ = Idle

F  = {Done}
```

The transition function is:

\[
\delta : Q \times \Sigma \rightarrow Q
\]

The machine accepts strings that take it from `Idle` to `Done`.

---

## 💡 Output Indicators

The controller also displays output indicators based on the current state.

| Output | Purpose |
|---|---|
| 🚰 Inlet Valve | Controls water entry |
| ⚙️ Drum Motor | Controls drum rotation |
| 💧 Drain Pump | Removes water |
| 🔒 Door Lock | Keeps the door locked during operation |
| 🔔 Buzzer | Indicates completion or error |

---

## 🖥️ Technologies Used

- HTML5
- CSS3
- JavaScript
- SVG (for state diagram visualization)
- Finite State Machine / DFA concepts

---

## 🚀 How to Run

1. Clone the repository:

```bash
git clone https://github.com/your-username/washing-machine-controller.git
```

2. Open the project folder:

```bash
cd washing-machine-controller
```

3. Open `index.html` in your browser.

No additional installation or dependencies are required.

---

## 🧪 Testing the Controller

You can test the machine in two ways:

### 1. Manual Testing
Click input buttons (`s`, `f`, `t`, `e`, `d`, `r`) to move the controller between states.

### 2. String Testing
Enter an input string in the String Tester.

Example:

```text
sfteftet
```

The simulator checks whether the sequence ends in the accepting state `Done`.

---

## 📚 Concepts Demonstrated

- Deterministic Finite Automata (DFA)
- Finite State Machines (FSM)
- State transitions
- Input alphabets
- Accepting and trap states
- Moore Machine outputs
- Event-driven programming
- Interactive web simulation

---

## 👨‍💻 Author

**Aditya Srivastava**
 /n **Aditya Pachauri**

---

⭐ If you found this project interesting, feel free to explore and improve it!
