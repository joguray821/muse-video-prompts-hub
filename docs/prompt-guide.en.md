# Muse Video Prompt Guide

Original notes from this repository, following the six-part structure
commonly used in the community. For ready-made implementations, see the
listed skill projects.

## Six-part structure

A stable video prompt usually covers six parts. Order is flexible, but
missing parts cause failures:

1. **Subject**: who/what. Age range, hairstyle, outfit, distinctive
   features — but never a real person's name to impersonate them.
2. **Scene**: place, time, weather, background elements. Specific scenes
   keep the frame from drifting.
3. **Action**: what the subject does, with a clear start and end state.
   One main action per segment; long action chains deform.
4. **Camera**: shot size (close-up/medium/wide), position
   (handheld/POV/locked-off), movement (push-in/pan/orbit/static).
   Slight handheld shake is key to a candid, documentary feel.
5. **Light & style**: natural light/neon/golden hour, film look/raw phone
   look/cinematic, color tone. Two or three style words are enough.
6. **Duration & constraints**: total length, aspect ratio (9:16 vertical /
   16:9 horizontal), consistency requirements (same person, same outfit),
   and things that must not appear.

## 30-second videos: multi-segment stitching

- Split 30 seconds into 3–5 segments, one shot and one action each.
  Reuse identical subject and scene descriptions across segments.
- End each segment with a clear final state, and repeat that state at the
  start of the next segment for smoother cuts.
- Generate the first segment to lock the character and style before
  batch-generating the rest.
- Check frames after generation (face, hands, outfit, background text)
  and regenerate only the broken segment.

## Character consistency

- Repeat the exact same subject description in every segment; do not
  paraphrase it.
- Prefer a reference image when available, and state "same person / same
  outfit as the reference".
- Change only one variable per segment — not outfit, hairstyle, and scene
  all at once.

## Common failures

| Symptom | Likely cause | Fix |
|---|---|---|
| Deformed face/hands | Close-up + complex gestures | Fewer gestures, wider shot, simpler action |
| Inconsistent character | Subject description changes per segment | Reuse the description verbatim |
| Looks staged, not candid | No handheld feel or environment detail | Add slight shake, ambient background, passersby |
| Camera drifts | Multiple movements in one prompt | One camera movement per segment |
| Garbled text | Asking for signs/subtitles in-frame | Avoid in-frame text; add captions later |
| Stiff motion | Static description only | Describe the motion process and rhythm |

## Before publishing

- Check rights for real likenesses, brands, and copyrighted characters.
- Label AI-generated content as your platform requires.
- Do not present generated footage as real recordings.
