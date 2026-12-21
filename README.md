<div align="center">

<img src="falsity-logo.png" width="88" alt="Falsity">

<h1>Falsity</h1>

<p><strong>A local deepfake check for video calls.</strong><br>
It marks where the picture stops behaving like a camera.<br>
No model. No cloud. No upload.</p>

<p>
  <img src="docs/assets/un-emblem.svg" width="24" alt="Emblem of the United Nations">
  Made for the UN Feminism &amp; AI programme. Falsity is not a UN product.
</p>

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

<a href="https://oldpengwin.github.io/falsity/"><img width="100%" src="docs/assets/demo.gif" alt="Falsity film: a simulated call with an AI-generated face, the Falsity overlay marking the frame, then the end card."></a>

<p><sub>The 15-second film. The 1970 telephone still is public domain; the modern call, face and voice are synthetic. <a href="https://oldpengwin.github.io/falsity/">Watch it with sound</a>.</sub></p>

</div>

## Install

Windows 10 version 2004 or later, 64-bit. No Python. No administrator password.

| Installer | Portable zip |
|---|---|
| [**Falsity-Setup-0.1.0.exe**](https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-Setup-0.1.0.exe) | [Falsity-0.1.0-windows-x64.zip](https://github.com/oldpengwin/falsity/releases/download/v0.1.0/Falsity-0.1.0-windows-x64.zip) |
| Per-user install with a Start Menu shortcut, uninstaller and optional desktop shortcut. | Run `Falsity.exe` from any folder. |

The installer is the cleaner route. It writes to your user folder and needs no
administrator rights. The build is unsigned, so Windows SmartScreen may warn. The
SHA-256 is published with the release.

## What it does

- **Watches the call.** It starts from the frame already on your screen.
- **Calibrates locally.** A short baseline of this call, on this machine.
- **Surfaces the difference.** A heat field grows where the picture stops
  agreeing with itself.
- **Gives evidence.** `clear`, `watch`, `anomaly` or `low-evidence` — never a
  verdict.
- **Stays local.** No account, no recording, no telemetry, no upload.

## Use

1. Start Falsity.
2. Move or resize the frame so its central area covers the speaker's face and
   enough background remains visible.
3. Wait for calibration. The title bar shows the band.
4. Move to a new speaker and let it calibrate again.

The picture area is click-through. The window does not take keyboard focus.

The method is fixed and deterministic. There is no pre-trained model, no learned
face detector, no model runtime and no training on your calls.

## The film

A 15-second adaptation of the narrative beats in *Television Commercials:
Telephone* (1970): a communication technology becomes trusted, the face becomes
synthetic, and the picture gets a second look.

- **Archive still:** Prelinger Archives, public domain.
- **Modern call:** simulated, with an AI-generated subject and voice. It is not a
  recording of a real person or a real call.
- **Falsity overlay:** simulated in the film.
- **Storyboard:** [STORYBOARD.md](STORYBOARD.md).

## Limits and source

Falsity is not a certified deepfake detector. It does not identify the method and
never proves that a face is real or fake. Treat the bands as evidence for a person
to weigh, not as the sole basis for a legal, disciplinary, employment or safety
decision. A hard gradient, heavy recompression, a dark room, fast motion or an
end-to-end generator can remove the traces it looks for.

The public build is the live overlay. It is compiled, not open source. The
detector source is private. The release contains no model weights, no model
runtime and no detector source. The executable is unsigned; verify the published
SHA-256.

## Questions

The [site FAQ](https://oldpengwin.github.io/falsity/#faq) covers the model,
privacy, Windows requirements, the source and the official-UN question.

## Credits

The film uses a public-domain still from [Television Commercials:
Telephone](https://archive.org/details/Televisi1970) (1970), Prelinger Archives,
public domain, via Internet Archive. The modern call, face and voice are
synthetic.

The UN emblem is the official emblem of the United Nations, used as the programme
mark. Falsity is not a UN product.

Site type: Bricolage Grotesque. The film's small metadata uses Geist. Both are
SIL Open Font License 1.1; licences are in `docs/assets/fonts/`.

The compiled release includes the Python runtime, NumPy, SciPy, OpenCV, Pillow,
mss, PyAudioWPatch and their bundled libraries. See
[THIRD-PARTY-NOTICES.txt](THIRD-PARTY-NOTICES.txt) and the `licenses/` folder.

## Licence

Falsity is freeware. See [LICENSE.md](LICENSE.md).

## Links

- [Website](https://oldpengwin.github.io/falsity/)
- [Releases](https://github.com/oldpengwin/falsity/releases)
- [Licence](LICENSE.md)
- [Third-party notices](THIRD-PARTY-NOTICES.txt)
