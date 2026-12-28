---
order: 42
key: "DOCKER"
art: "gauge"
title: "Make your Docker image smaller and prove the app still works"
topic: "Cloud and servers"
summary: "One prompt that shrinks an image under a new tag, runs it to check it, and reports the size before and after."
name: "Docker image diet"
what: "A prompt that shrinks a Docker image safely."
problem: "My Docker image is huge."
fix: "A smaller image that you have seen run."
time: "20 min"
needs: ["A coding agent such as Claude Code", "Docker", "A project with a Dockerfile"]
---

## What it does

A Docker image is the packaged copy of your app and everything it needs. A big one is slow to build, upload and start. This prompt makes your agent find what takes the space, write a leaner build, and test it. Your old image and Dockerfile stay as they are.

The main ideas come from Docker's [build best practices](https://docs.docker.com/build/building/best-practices/):

- **Multi-stage build:** build in one stage, then copy only the results into a clean one. See [multi-stage builds](https://docs.docker.com/build/building/multi-stage/).
- **Smaller base image:** the starting image, such as a `slim` or `alpine` version.
- **.dockerignore:** a list of files Docker must not copy in.
- **Cache order:** install packages before copying your code, so a code change does not reinstall everything.

## The prompt to copy

```
My Docker image is too big. The Dockerfile is [path]. The app starts with
[command] and listens on port [port]. To check it works: [URL or command].

1. Build the current image as [name]:before. Note its size.
2. Use docker history to show me the largest layers.
3. Write a new file, Dockerfile.slim. Do not change the old Dockerfile.
   Use a multi-stage build, a smaller base image, a good cache order and
   a non-root user. Add or update .dockerignore, keeping .env and .git out.
4. Build it as [name]:after.
5. Run both images, bound to 127.0.0.1, and do my check on each.
   Use fake settings, never real keys.
6. Report: size before and after, what you removed, anything that could
   behave differently, and whether the check passed.

Do not push any image, do not remove images or containers you did not
make, and do not run docker system prune. Ask before doing more.
```

## What good looks like

A real result from a small Node.js web app, built on an Apple silicon Mac. Before: `node:22`, everything copied in, all packages installed. After: two stages on `node:22-alpine`, production packages only.

```
IMAGE                  DISK USAGE   CONTENT SIZE
jv-guide-demo:before       1.67GB          408MB
jv-guide-demo:after         240MB         61.9MB
```

Both versions answered the test request with `ok`. Disk usage is the space taken on your machine. Content size is the compressed size, closer to what you upload. Your numbers will differ, mostly by base image.

## Ask next

```
Show me the largest things still inside [name]:after. Is each one needed
when the app runs?
```

```
Change one line in my source and rebuild. Which steps were not reused from
the cache, and can we fix that?
```

```
Run my full tests against the new image. What do they not cover?
```

## Common mistakes

- **Calling it done because it builds.** A missing file often shows up only when the app runs.
- **Switching to Alpine without testing.** Alpine uses a different core system library (musl), and some packages need extra work there. Try a `slim` image if it breaks.
- **Deleting files in a later step.** They still take space in the earlier layer. Use a second stage instead.
- **Forgetting .dockerignore.** `COPY . .` can carry `.env` files and keys into the image.
- **Comparing different measures.** Compare the same column before and after.
