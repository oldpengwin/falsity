# Falsity

![Falsity](falsity-logo.png)

A deterministic live deepfake-anomaly overlay for Windows.

Falsity sits over a video call, looks at the picture underneath, and shows a
continuous heat field where the stream departs from its own calibrated
behaviour. It uses fixed statistical, photometric, physical and audio tests.
There are no pretrained weights, no learned face detector, no neural network and
no model download.

It is free to download and use. The detector source is not included in this
repository or in the compiled release.

![Falsity heat field](heat.png)

*The measured field on a synthetic test pair. The overlay is excluded from
screen capture, so it does not appear in your own shared screen.*

## Download

Go to [Releases](https://github.com/oldpengwin/falsity/releases/latest) and
download the Windows x64 zip.

- Windows 10 version 2004 or later, x64.
- No Python installation is required.
- Extract the zip to a writable folder and run `Falsity.exe`.

The executable is not code-signed. Windows SmartScreen may warn on first run;
verify the SHA-256 published with the release before running it.

## Use

1. Start `Falsity.exe`.
2. Resize or move the frame so its central area covers the speaker's face and
   enough background remains visible.
3. Wait for calibration to finish. The title bar shows the current band.
4. Move the frame to a new speaker and let it calibrate again.

The picture area is click-through. Only the title bar and borders are
interactive, so you can move and resize the window without stealing clicks from
the call. The window is excluded from screen capture and does not take keyboard
focus.

The title bar reports one of:

- `clear` — the measured traces are close to the stream's own baseline.
- `watch` — one or more traces are outside the baseline.
- `anomaly` — several independent traces disagree strongly.
- `low-evidence` — too much of the framed scene is changing to support a stable
  comparison.

This is evidence relative to a baseline, not a verdict of "real" or "fake". A
hard gradient, a heavy platform recompression, a dark room, fast motion or an
end-to-end generator can all remove the traces the overlay looks for.

## What is in this build

- The live screen overlay with the framed central region.
- Deterministic frame, block, light-field, geometry and temporal tests.
- Framed face/background physics checks.
- Optional WASAPI loopback audio checks when the loopback device is available.
- No pretrained weights and no model runtime.

This compiled release is the live overlay. The separate file bitstream,
provenance and steganography tools in the development build are not included.
The optional active light-probe sender is also not included: its virtual-camera
dependency is GPLv2, which would require the detector source to be released
under GPLv2. The overlay still contains the probe correlation path for
externally supplied probe timelines.

The overlay is aimed at live video. Audio is treated as a consistency signal,
not as a speaker-recognition or voice-authenticity model.

## Privacy

- No telemetry, no background upload and no account.
- Captured frames, audio samples, scores and calibration live in memory on this
  PC. The app writes a local log under `%LOCALAPPDATA%\Falsity`.
- No network request is made unless a sealed endpoint is explicitly configured
  through the environment. The shipped build does not contain a configured
  endpoint.
- The app does not record a video file.

## Limits

Falsity is not a certified deepfake detector. It does not identify which
manipulation was used and it never proves that a person is real. It reports
anomaly relative to the stream's own baseline.

The detector works best when:

- the overlay is placed over a face with some real background;
- the capture is at least 28 fps;
- lighting is reasonably stable;
- the platform has not heavily recompressed the stream.

No feature here is unbiased in the statistical sense. Deterministic tests can
still carry assumptions about cameras, lighting, framing, compression and
platforms. Treat the bands as evidence for a person to weigh, not as proof.

## Feedback

Open an issue in this repository for a reproducible bug or an artifact that
trips the field. Do not use Falsity as the sole basis for a legal,
disciplinary, employment or safety decision.

## Licence

Falsity is freeware. See [LICENSE.md](LICENSE.md).

## Third-party components

See [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) and the `licenses/` folder.
The compiled release includes the Python runtime, NumPy, SciPy, OpenCV, Pillow,
mss, PyAudioWPatch and their bundled libraries.
