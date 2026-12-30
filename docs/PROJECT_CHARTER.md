# CarsonOS-Mobile Project Charter

## 1. Vision

CarsonOS-Mobile is a custom Android operating system project built on the Android Open Source Project (AOSP). It will develop its own identity and user experience while retaining Android application compatibility wherever the selected platform and device allow.

## 2. Current goals

- Establish a clear product identity and technical direction.
- Understand the AOSP platform layers before modifying them.
- Keep platform changes modular and documented.
- Prioritize security, privacy, stability, accessibility, and maintainability.
- Make early development AI-assisted and GitHub-first.
- Delay hardware-specific work until a supported test device is deliberately selected.

## 3. Non-goals for the foundation stage

- Claiming support for any phone before a device target is selected and tested.
- Publishing flashable images before boot, recovery, encryption, radio, camera, and other essential functions are validated.
- Replacing AOSP components without a documented reason.
- Treating generated code as trusted without review and testing.

## 4. Development principles

### AOSP-first
Use AOSP as the upstream platform foundation. Track upstream versions and document any divergence.

### Security by design
Preserve Android security boundaries, verified boot expectations, SELinux enforcement, app sandboxing, and platform permission controls. Any proposed change that weakens a security boundary requires explicit technical justification and review.

### Privacy by design
Minimize data collection, make sensitive behavior understandable, and avoid hidden telemetry.

### Maintainability
Prefer small changes, clear ownership, reproducible steps, and automated validation.

### AI-assisted, human-reviewed
AI may help research, draft documentation, generate code, and review changes. Human review and test evidence are required before changes are treated as complete.

### Hardware honesty
Device compatibility must be backed by a named target, relevant source/configuration, and real test results.

## 5. Project stages

1. **Foundation:** charter, architecture, contribution rules, and decision log.
2. **Product definition:** interface direction, feature requirements, privacy/security requirements, and release goals.
3. **Platform research:** select an AOSP release and investigate device-target requirements.
4. **Prototype:** build a minimal platform configuration for the selected target.
5. **Validation:** test boot, core hardware, security, stability, and update behavior.
6. **Release engineering:** reproducible builds, signing strategy, release notes, and support policy.

Stages may be revisited as evidence changes.

## 6. Decisions still open

- Initial AOSP release/branch.
- First supported device.
- Product name/branding details beyond CarsonOS-Mobile.
- Interface and launcher direction.
- Additional apps and platform features.
- Update, signing, and release strategy.
- Project license.

## 7. Definition of progress

A task is not complete merely because code was generated. Completion should include the relevant review, validation, documentation, and test evidence.