---
title: Edge or Cloud, where should a video be processed?
summary: Should a video be analysed next to the camera or in a data centre? An answer with the figures from our VidP-Edge project.
tldr: Processing next to the camera saves the network and survives outages, the Cloud brings computing power; a good system decides what to do where, and measures it.
---

Picture two cameras in two different places, connected to the Internet by a slow, unreliable link. We want every video to be viewable on a public web page, in several qualities, with subtitles. Where should that work happen: next to the cameras, on small machines, or in a powerful data centre?

That is the question behind our cloud computing project, VidP-Edge. Here is how we answered it, and why the answer is neither "everything on site" nor "everything in the Cloud".

## The two extremes

**Send everything to the Cloud.** The cameras send raw video, a powerful server does everything. It is simple, and the server can use large models. But every second of video crosses the network, and the day the connection drops, nothing arrives any more. In our project, this is the reference mode, the one the others are compared against.

**Do everything on site.** A machine next to the camera, called an Edge node, does all the processing and only sends the result. The network is relieved, the video does not leave the site until we decide it should, and an outage does not stop the work. But these machines are small. We assumed the worst case: 2 virtual processors and 4 GB of memory per machine.

## Four criteria to choose

To decide where each task goes, we look at four things.

- **Bandwidth.** How many bytes cross the network. On a link limited to 5 or 10 Mbit/s, it is the scarce resource.
- **Latency.** The time between the moment a scene is filmed and the moment it appears, subtitled, on the page.
- **Computing power.** Some tasks need more than a small machine can give.
- **Privacy and resilience.** What stays on site is less exposed, and keeps working when the link drops.

No location wins on all four. The whole point is to split the work.

## What our Edge does

In VidP-Edge, each Edge node does a lot by itself:

1. it cuts the video into 6-second segments and encodes them in 360p and 480p, in the HLS format a browser can play;
2. it cuts the audio into blocks of about 30 seconds, skips those where nobody speaks, and produces a first subtitle with a small transcription model;
3. it stores everything in a queue on disk before sending, and only deletes an item once the Cloud has confirmed receiving it;
4. it keeps the original in a separate space.

That queue changes everything during an outage. We measured that a webcam video, in 360p and 480p, produces about 2.3 Mbit/s. A two-minute outage therefore piles up about 35 MB, which then has to be caught up: about 104 seconds at 5 Mbit/s, 36 seconds at 10 Mbit/s. If the connection becomes really too slow, the Edge only sends the 360p, then only the metadata, and catches up on the rest from the original when the link comes back. Nothing is thrown away.

## The surprise: what the Edge is not good at

At first, we thought the Edge would also produce the final subtitles. The measurements said no. On our French videos, the small model that keeps up on the Edge machine got more than one word in five wrong. No model light enough gave acceptable quality.

So we split the work differently. The Edge produces a **draft** of the subtitles, shown straight away. It also sends the audio, compressed in Opus at about 24 kbit/s, roughly 1% of the volume of the video. The Cloud transcribes this audio with a much larger model and replaces the draft with the **final version**. During an outage, the draft remains the only subtitle available, and the page says so.

To me, this is the best illustration of the trade-off: audio travels almost for free on the network, while transcription is heavy to compute. So we send what is light, and compute where the power is.

## Deciding on the fly

One case remains: the Edge is overloaded, but the network is fine. Our system can then hand a whole stream over to the Cloud for a while. The Edge stops transcribing that stream and only sends the audio, which the Cloud processes.

This decision follows simple, readable rules rather than a learned model: how long the queue can hold out, the processing delay, and the confidence of the transcription model. A minimum time between two decisions stops the system from constantly wavering from one side to the other. A rule you can read is a rule you can also explain and measure.

## What is left to prove

The Cloud does not have infinite power either. On a machine of the same size, the large transcription model cannot keep up with two streams in real time: the final subtitles arrive late, and that delay is shown rather than hidden.

We are now entering the measurement phase: latency, bytes sent and saved compared with the "everything in the Cloud" mode, losses during an outage, recovery time. The decision rules were written before the measurements, so that the conclusion would not be fitted to the figures.

If I had to sum up what this project taught me in one sentence: the real question is not "Edge or Cloud?", but "which task, where, and how do I prove it?".
