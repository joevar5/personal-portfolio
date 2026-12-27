---
title: "JSON Trace"
summary: "Paste JSON and read it as a graph or a tree, so deep structures are easy to follow."
order: 2
status: "Live"
image: "/images/json-trace.jpg"
link: "https://json-trace.netlify.app/"
repo: "https://github.com/joevar5/json-visualizer-main"
---

## The problem

Raw JSON is fine for machines. Thousands of lines of braces are not fine for people.

## How it works

JSON Trace treats the data as a directed graph and lays it out from left to right. Only the nodes on screen are drawn, so large documents stay usable.

## What you can do

- See the whole structure, then zoom into one value
- Search every key and value
- Edit with the Monaco editor
- Export the graph as an image
