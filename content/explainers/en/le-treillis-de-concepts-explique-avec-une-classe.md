---
title: The concept lattice, explained with a classroom
summary: How to group pupils by what they have in common, without guessing anything, and why explainable AI cares.
tldr: Formal Concept Analysis arranges objects into a hierarchy of groups, each defined exactly by the properties all its members share.
---

When I was a primary school teacher, I often grouped my pupils: those who struggle with arithmetic, those who already read well, those who sing in the choir. These groups overlapped, and I made them in my head. Formal Concept Analysis (FCA) does the same thing, but leaves nothing to chance. It is the method at the heart of my thesis, and it explains itself very well with a classroom.

## A table, and nothing else

We start from a table. Objects in the rows, properties in the columns, a cross when the object has the property. Take five pupils and four properties:

| Pupil | Glasses | Likes maths | Football | Choir |
|---|:-:|:-:|:-:|:-:|
| Awa | | × | | × |
| Ben | × | × | × | |
| Chantal | × | × | | |
| Didier | | | × | |
| Esther | | × | | × |

This table is called a **formal context**. It is all the method needs: no distance, no probability, no parameter to tune.

## Two questions you can always ask

From the table, you can always ask two questions.

1. For a group of pupils: **which properties do they all have in common?** For Awa and Esther, the answer is "likes maths" and "choir".
2. For a list of properties: **which pupils have all of them?** For "glasses", the answer is Ben and Chantal.

A **concept** is a pair (group of pupils, list of properties) that answer each other perfectly: the properties are exactly those that every pupil in the group shares, and the group contains exactly the pupils who have all these properties. The group is called the concept's **extent**, the list its **intent**.

For readers who like definitions: if A is a set of objects and B a set of properties, write A′ for the properties shared by all the objects of A, and B′ for the objects that have all the properties of B. The pair (A, B) is a formal concept if and only if A′ = B and B′ = A.

## The concepts of our classroom

Take "glasses". The pupils who wear glasses are Ben and Chantal. But what do they have in common? Glasses, and also a liking for maths. So the concept is not just "glasses", it is ({Ben, Chantal}, {glasses, maths}). The table has just taught us something: in this classroom, everyone who wears glasses likes maths.

Doing this for every combination, we find exactly seven concepts:

| Extent (pupils) | Intent (shared properties) |
|---|---|
| Awa, Ben, Chantal, Didier, Esther | none |
| Awa, Ben, Chantal, Esther | maths |
| Ben, Didier | football |
| Awa, Esther | maths, choir |
| Ben, Chantal | glasses, maths |
| Ben | glasses, maths, football |
| no pupil | all four properties |

The first and the last are the two extremes: the whole class, which shares no property, and the empty group, which "has" every property since no pupil is there to contradict it.

## From the most general to the most precise

These concepts order themselves naturally. A concept is **more specific** than another when its group of pupils is included in the other's. The smaller the group, the longer the list of shared properties: the two always move in opposite directions.

We can draw this order as a diagram, with the most general concept at the top and the most specific at the bottom:

- at the top, the whole class;
- below it, "maths" (four pupils) and "football" (Ben and Didier);
- under "maths" come "maths and choir" (Awa, Esther) and "glasses and maths" (Ben, Chantal);
- Ben alone sits under both "glasses and maths" and "football": that is where the two branches meet;
- at the very bottom, the empty group.

This diagram is a **lattice**: any two concepts always have a smallest common concept above them and a largest common concept below them. This is a general result of the theory, established by Rudolf Wille in the early 1980s and set out in the book by Bernhard Ganter and Rudolf Wille, *Formal Concept Analysis: Mathematical Foundations* (Springer, 1999).

## What the lattice tells us

Without computing anything more, the diagram describes the class:

- **everyone who wears glasses likes maths**, since "glasses" never appears without "maths";
- **every choir member likes maths**, for the same reason;
- **no choir member plays football or wears glasses**: the only concept that brings these properties together is the empty group;
- Ben is the pupil who bridges the "football" group and the "glasses and maths" group.

These rules are not estimates. They hold for every row of the table, and you can point to the pupil who confirms them or the one who would contradict them.

## Why explainable AI cares

A neural network gives an answer and a confidence score, but that score does not say whether the prediction is consistent with the regularities actually present in the data. Concept analysis, on the other hand, gives named groups you can check.

Look at our seven concepts again. Three of them are enough to rebuild the whole table: "maths and choir" (Awa, Esther), "glasses and maths" (Ben, Chantal) and "football" (Ben, Didier). Every cross in the table belongs to at least one of these three rectangles, and none of them contains an empty cell. So the class can be described with three **factors** instead of four properties. That is the idea of Boolean matrix factorisation, and it is what I use in my thesis, with the GreCon and GreConD algorithms.

The plan is to build classifiers from these factors, run them alongside a neural network without modifying it, and turn their disagreement into a measure of uncertainty. When the network predicts something the factors contradict, we can say which properties are the problem.

The first phase also taught me a lesson in humility. On the Pima diabetes data, my factor-based classifiers reach the same accuracy as the one published by Makhalova and Trnecka (0.66), but stay below a simple logistic regression (0.74). The reason: with the binarisation used, 24 of the 26 factors contained a single property. Single-property factors add no structure beyond the table itself. In our classroom, it would be as if every group only brought together pupils who share one thing. The whole point of the method comes from properties that go together, and that is what the next phases are about.
