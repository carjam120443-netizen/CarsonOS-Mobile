# Initial Architecture

## 1. Platform foundation

CarsonOS-Mobile will use AOSP as its base. AOSP is a source platform, not a ready-made universal image for every Android phone. A usable device build requires a compatible combination of platform source, device configuration, kernel, vendor components, and build/release configuration.

## 2. High-level layers

The intended architecture follows the standard Android platform structure:

1. **Applications** — system apps and user-facing experiences.
2. **Android framework** — public and system APIs, system services, and framework behavior.
3. **Android Runtime (ART) and core libraries** — application execution environment.
4. **Native system components** — native services, libraries, media, graphics, and hardware abstraction interfaces.
5. **Hardware Abstraction Layers (HALs)** — interfaces between Android platform services and device implementations.
6. **Linux kernel and device-specific components** — hardware drivers, kernel configuration, and vendor/device integration.

CarsonOS-Mobile-specific changes should be placed in the highest suitable layer and avoid unnecessary modifications to lower-level platform components.

## 3. Proposed repository organization

The repository will grow as concrete implementation work is approved. A possible future layout:

```text
CarsonOS-Mobile/
├── .github/
│   └── workflows/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── PROJECT_CHARTER.md
│   └── decisions/
├── device/          # Device-specific configuration, when a target is selected
├── vendor/          # Vendor integration, subject to licensing and availability
├── kernel/          # Kernel source/configuration, if maintained here
├── packages/        # CarsonOS-Mobile-specific apps or components
└── README.md
```

This is a planning layout, not a claim that these directories currently exist or that all source should live in this repository. AOSP itself is a multi-repository project and is normally obtained using its documented source workflow.

## 4. Build strategy

Early work should remain documentation-, research-, and GitHub-first. Build infrastructure should be introduced only after the target AOSP branch and device are selected.

A full Android platform build is resource-intensive. Cloud runners may be suitable only if their storage, memory, runtime, and persistence limits meet the requirements. CI should not be configured with a workflow that predictably fails due to insufficient resources.

## 5. Device integration requirements

Before selecting a phone as a target, investigate:

- Exact model and hardware revision.
- Bootloader unlock availability and restrictions.
- Existing AOSP-compatible device configuration and kernel sources.
- Vendor blobs and redistribution constraints.
- Partition layout, boot image format, and recovery/update mechanism.
- Display, touch, audio, camera, modem, Wi-Fi, Bluetooth, sensors, and power management support.
- Device encryption and verified boot implications.

No device is currently selected.

## 6. Security baseline

The project should preserve Android's security model, including application sandboxing, permission enforcement, SELinux enforcement, secure update/signing practices, and verified boot where supported by the target. Security-sensitive changes require a written rationale and testing plan.

## 7. Open architecture decisions

| Decision | Status |
|---|---|
| AOSP as upstream base | Selected |
| Initial AOSP branch | Open |
| First device target | Open |
| UI/launcher direction | Open |
| System app set | Open |
| Build and release pipeline | Open |
| Signing and OTA strategy | Open |

## 8. References

- AOSP documentation: https://source.android.com/docs
- AOSP source setup: https://source.android.com/docs/setup
- Android security: https://source.android.com/docs/security