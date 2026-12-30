# CarsonOS-Mobile

An AI-first, AOSP-based Android operating system project.

## Project status

**Platform base:** Android Open Source Project (AOSP)  
**Native app work:** Started — Carson Launcher 0.1.0  
**Device target:** Not selected  
**Bootable ROM:** Not available yet

CarsonOS-Mobile is intended to become a distinct Android experience built on AOSP. Native Android implementation is now underway; the browser prototype is only a visual reference.

## Native implementation

- `launcher/` — native Kotlin + Jetpack Compose Android Home app.
  - Registers as a selectable Android launcher.
  - Discovers installed launcher activities.
  - Provides a home screen, app drawer, and app launching.
- Root Gradle configuration — Android application build setup.
- `prototype/` — browser-only UI reference; not part of the Android runtime.

See [launcher/README.md](launcher/README.md) for build instructions and current limitations.

## AOSP status

This repository does **not** yet contain a bootable ROM, AOSP platform source, device tree, kernel, vendor files, or device-specific build configuration. A supported device and AOSP branch must be selected before those parts can be integrated responsibly.

## Development approach

1. Keep implementation in real native source code wherever the platform supports it.
2. Use AI assistance for research, code drafting, testing, and review.
3. Prefer small, reviewable Git commits and automated checks.
4. Use cloud build infrastructure where practical.
5. Do not claim device compatibility until it has been built and tested on that device.
6. Keep AI features modular, optional, and transparent about data handling.

## Repository map

- `docs/PROJECT_CHARTER.md` — goals, scope, and principles.
- `docs/ARCHITECTURE.md` — AOSP architecture and open decisions.
- `docs/FEATURES.md` — product feature priorities.
- `launcher/` — native Android launcher app.
- `prototype/` — browser design reference.

## License

No project license has been selected yet. Until one is added, all rights are reserved by default.
