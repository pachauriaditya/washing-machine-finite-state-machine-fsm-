# Washing machine controller

A deterministic finite automaton with outputs (Moore machine). Press the input buttons to feed symbols to the controller, or run a whole string and see if it ends in the accepting state.

## State diagram

Double ring = accepting state (Done). Dashed ring = trap state (Error). Door open (d) from any running state, Fill1 to Spin, goes to Error. Inputs not drawn on a state leave it unchanged.

## Controller

Current state

Idle

## Event log

## String tester

## Transition table δ

## Formal definition

```
M = (Q, Σ, δ, q0, F)
Q  = {Idle, Fill1, Wash, Drain1, Fill2, Rinse, Drain2, Spin, Done, Error}
Σ  = {s, f, t, e, d, r}
     s start pressed     f water level full    t timer finished
     e drum empty        d door opened         r reset
q0 = Idle
F  = {Done}
δ  : Q × Σ → Q  (table above, a dot means the state stays the same)
Accepted language: strings that drive the machine from Idle to Done,
e.g. s f t e f t e t  (fill, wash, drain, fill, rinse, drain, spin, done)
```