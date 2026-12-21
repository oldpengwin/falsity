<div align="center">

<img src="falsity-logo.png" width="88" alt="Falsity">

<h1>Falsity</h1>

<p><strong>A second look at every frame.</strong></p>

<p>A local overlay for video calls. It shows where the picture stops behaving like a camera.</p>

<img src="docs/assets/un-programme-badge.svg" width="458" alt="Made for the UN Feminism and AI programme">

<p>
  <img src="https://img.shields.io/badge/Windows-10%2B-1D4CFF?style=flat-square&amp;logo=windows&amp;logoColor=white" alt="Windows 10+">
  <img src="https://img.shields.io/badge/method-deterministic-009EDB?style=flat-square" alt="Deterministic method">
  <img src="https://img.shields.io/badge/model%20weights-none-FF5D3A?style=flat-square" alt="No model weights">
  <img src="https://img.shields.io/badge/cloud-none-009EDB?style=flat-square" alt="No cloud">
  <img src="https://img.shields.io/github/v/release/oldpengwin/falsity?style=flat-square&amp;color=1D4CFF" alt="Latest release">
  <img src="https://img.shields.io/github/downloads/oldpengwin/falsity/total?style=flat-square&amp;color=FF5D3A" alt="Downloads">
</p>

<p>
  <a href="https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-Setup-0.1.0.exe"><img src="https://img.shields.io/badge/Download-Windows%20installer-1D4CFF?style=for-the-badge&amp;logo=windows&amp;logoColor=white" alt="Download the Windows installer"></a>
  <a href="https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-0.1.0-windows-x64.zip"><img src="https://img.shields.io/badge/Portable-zip-050C2A?style=for-the-badge" alt="Download the portable zip"></a>
</p>

<a href="https://oldpengwin.github.io/falsity/"><img width="100%" src="docs/assets/demo.gif" alt="Found advert, 1970 — recut with Falsity. A public-domain telephone commercial shows a mountain railway, then cuts to Falsity's heat field."></a>

<p><sub>Found advert, 1970 — recut with Falsity. Footage: <a href="https://archive.org/details/Televisi1970">Television Commercials: Telephone</a>, Prelinger Archives, public domain. <a href="https://oldpengwin.github.io/falsity/">Watch the full film with sound</a>.</sub></p>

</div>

## Install

Windows 10 version 2004 or later, 64-bit. No Python. No administrator password.

| Installer | Portable zip |
|---|---|
| [**Falsity-Setup-0.1.0.exe**](https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-Setup-0.1.0.exe) | [Falsity-0.1.0-windows-x64.zip](https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-0.1.0-windows-x64.zip) |
| Per-user install with a Start Menu shortcut, uninstaller and optional desktop shortcut. | Run `Falsity.exe` from any folder. |

The installer is the cleaner route. It writes to your user folder and does not need administrator rights. The build is not code-signed, so Windows SmartScreen may warn. The SHA-256 is published with the release.

Both packages are the same live overlay. No model weights, no model runtime and no model download.

## What it does

- **Watches the call.** A heat field grows where the picture stops agreeing with itself.
- **Calibrates locally.** A short baseline of this call, on this machine.
- **Stays out of the way.** The picture area is click-through; the edges move and resize.
- **Gives evidence.** `clear`, `watch`, `anomaly` or `low-evidence` — never a verdict.
- **Leaves no trace.** No account, no recording, no telemetry, no cloud.

## How it works

1. **Read the stream.** It begins with the frame already on your screen: light, edge, motion and timing.
2. **Measure the normal.** It waits for a short baseline of this call, on this computer. Nothing leaves the room.
3. **Surface the difference.** A heat field grows where the picture stops agreeing with itself. You get a direction to look, not a verdict.

The method is fixed and deterministic. There is no pre-trained model, no learned face detector and no training on your calls.

## Use

1. Start Falsity.
2. Resize or move the frame so its central area covers the speaker's face and enough background remains visible.
3. Wait for calibration. The title bar shows the current band.
4. Move the frame to a new speaker and let it calibrate again.

The picture area is click-through, so it does not steal clicks from the call. The window is excluded from screen capture and does not take keyboard focus.

| Band | What it means |
|---|---|
| **clear** | The measured traces are close to the stream's own baseline. |
| **watch** | One or more traces are outside the baseline. |
| **anomaly** | Several independent traces disagree strongly. |
| **low-evidence** | Too much of the framed scene is changing to support a stable comparison. |

This is evidence relative to a baseline, not a verdict of "real" or "fake".

## Privacy

- **No upload.** The call is not sent anywhere.
- **No model.** No weights, no runtime, no training.
- **No recording.** Falsity does not save the meeting.
- **No account.** No sign-in, no telemetry, no background upload.
- Frames, scores and the baseline stay in memory on this PC. A local log is written under `%LOCALAPPDATA%\Falsity`.
- No network request is made unless a sealed endpoint is explicitly configured through the environment. The shipped build has no configured endpoint.

## Made for the UN Feminism & AI programme

Synthetic media is used to impersonate, harass and silence. Falsity is a small, local instrument for the people who have to look twice.

**A second look is a form of care.**

The programme badge is a project mark, not an official UN product seal.

## What it is not

Falsity is not a certified deepfake detector. It does not identify which manipulation was used and it never proves that a person is real. It reports an anomaly relative to the stream's own baseline.

It works best when:

- the overlay sits over a face with some real background;
- the capture is at least 28 fps;
- lighting is reasonably stable;
- the platform has not heavily recompressed the stream.

A hard gradient, a heavy platform recompression, a dark room, fast motion or an end-to-end generator can all remove the traces the overlay looks for. No feature here is unbiased in the statistical sense; deterministic tests still carry assumptions about cameras, lighting, framing, compression and platforms.

Treat the bands as evidence for a person to weigh. Do not use Falsity as the sole basis for a legal, disciplinary, employment or safety decision.

## The public build

This release is the live overlay. The private development source also contains file-forensics tools and an optional active-probe sender; neither is in the public build. The release contains no model weights, no model runtime and no detector source.

The executable is unsigned. Use the published SHA-256 to verify the download.

## Questions

<details>
<summary>Is Falsity a deepfake detector?</summary>
<p>It is a deterministic anomaly indicator. It shows where the picture stops agreeing with itself so a person can look closer. It does not certify a face as real or fake.</p>
</details>

<details>
<summary>Does it use a trained model?</summary>
<p>No. The build contains no pre-trained weights and no model runtime. There is no model download and no training on your calls.</p>
</details>

<details>
<summary>Why is the source not public?</summary>
<p>The public build is compiled, not open source. The release page includes the licence, third-party notices and checksums. The detector source is kept private.</p>
</details>

<details>
<summary>Does it work on macOS or Linux?</summary>
<p>No. The public build is Windows 10 or later, 64-bit.</p>
</details>

## Credits

Advert footage: [Television Commercials: Telephone](https://archive.org/details/Televisi1970) (1970), Prelinger Archives, public domain, via Internet Archive. The advert is recut as a Falsity piece.

The test subject in the synthetic heat field is generated, not a recording of a person.

Site type: Bricolage Grotesque and Geist, SIL Open Font License 1.1. Licences are in `docs/assets/fonts/`.

The compiled release includes the Python runtime, NumPy, SciPy, OpenCV, Pillow, mss, PyAudioWPatch and their bundled libraries. See [THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) and the `licenses/` folder.

## Licence

Falsity is freeware. See [LICENSE.md](LICENSE.md).

## Links

- [Website](https://oldpengwin.github.io/falsity/)
- [Releases](https://github.com/oldpengwin/falsity/releases)
- [Licence](LICENSE.md)
- [Third-party notices](THIRD-PARTY-NOTICES.txt)

Open an issue for a reproducible bug or an artifact that trips the field.
