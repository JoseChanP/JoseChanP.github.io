---
layout: project
title: CUDA Matrix Multiply
description: A GPU matrix-multiply kernel, tuned by fitting the work to the chip's fast on-board memory.
importance: 8
category: main
card_image: /assets/img/projects/cuda_vs_cublas.svg
card_fit: contain
card_result: "24× faster than the naive kernel, 84% of NVIDIA's own library"
result: 24× faster than the naive kernel
result_label: 3,908 GFLOPS at n = 2,048 on a Tesla T4. That is 84% of the course's reference speed for NVIDIA's cuBLAS library.
dates: November 2026 (CSE 260)
team: Team of two
role: Wrote the kernel and the report
tools: [CUDA, C++, Tesla T4, Roofline analysis]
media: /assets/img/projects/cuda_vs_cublas.svg
media_alt: Bar chart comparing the kernel with cuBLAS at five matrix sizes. The kernel reaches between 81 and 93 percent of cuBLAS.
---

## The problem

A naive GPU matrix multiply spends most of its time waiting for memory. The chip can do far more arithmetic than its main memory can feed it, so the speed comes from how data moves.

## How it works

1. **Copy small tiles into shared memory.** Each block of threads loads the pieces it needs into the fast memory on the chip and reuses them.
2. **Keep results in registers.** Each thread works on its own small patch of the output and writes it once at the end.
3. **Tune the shapes.** I tested block and tile sizes against a roofline model, which shows whether a kernel is limited by memory or by arithmetic.

## Result

At n = 2,048 the naive kernel runs at 160 GFLOPS and the tuned one at 3,908. Across all five sizes, it reaches 81% to 93% of cuBLAS.

## What failed and how I fixed it

- **Tiles were too big.** Each thread block used so much shared memory that only one could run on a processor at a time. Halving the tile depth from 64 to 32 let two run side by side.
- **Part of the answer was missing.** An early version stopped one of its loops too soon, so every output skipped some terms. Counting how often each loop ran led me to the wrong limit.

## Related work

In the same course I split a 2D wave simulation across many processors with MPI. It reached 16.0 billion points per second on 384 cores, with 85% scaling efficiency from 128 cores.

The course doesn't allow posting solution code. I'm happy to talk through the design.
