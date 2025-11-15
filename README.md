# Pratical example of a DRY (Dont repeat yourself) principle

This repository shows the difference between **code with repetition** and **code refatored** using DRY principle.

## What is FRY?

It´s a programing principle which says:

- "Each knowledge portion has to have a unique representation, not ambiguous and definitive within a system".

In pratical terms:

- **everytime you repeat a code, it can be improved.**

In this example, we have 2 versions that solve the same problem:

- `without DRY`: duplicated code.
- `with DRY`: refactored one, using reusable functions

---

We have 3 products:

- Books
- Eletronics
- Clothes

For each type, we need:

- Calculate the total price based in the quantity
- Apply discount for big quantities
- Calculate the taxes
- Show the formated results

In the `not-DRY` version, each prodcut has a single function that repeats the logic in several places.
In the `DRY` one, we group the same logic in reusable functions

---

## How to run this project

Requirements:

- [Node.js](https://nodejs.org)

Install the dependencies:

```bash
npm install

