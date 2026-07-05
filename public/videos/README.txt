Drop an original, royalty-cleared MP4 loop here named "hero-loop.mp4" and the
Hero section will automatically play it (muted, looping) on top of the
generative canvas backdrop. If no file is present, the site falls back
gracefully to the generative CinematicBackdrop canvas — no missing-asset
errors, no blank screen.

Recommended spec: 1920x1080, H.264, 8-15s seamless loop, under 6MB for fast
first paint. Keep it muted-safe (no reliance on audio) since autoplay
requires muted video in every major browser.
