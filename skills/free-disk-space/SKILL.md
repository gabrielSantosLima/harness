---
name: Free disk space
description: Scan disk usage with diskpeek and reclaim space on Windows, including WSL virtual disks. Use when the user asks to free disk space, clean caches, compact WSL, find large files, remove build or package caches, or diagnose a full drive.
---

# Free disk space

Use diskpeek to measure the disk, classify the findings and delete only what the
user explicitly approves.

Default: no. Scan and report first; never delete without approval.

## 1. Prepare the CLI (Windows)

diskpeek supports Windows only for now. On another OS, stop and say so.

Run the helper from this skill directory:

```powershell
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/diskpeek.ps1 ensure
```

It reads the latest GitHub release, compares it with the installed CLI and
installs or updates diskpeek when it is missing or outdated. It uses the official
installer and never deletes anything.

## 2. Scan

Ask which drive or profile to scan. Default to `%USERPROFILE%` for the user
profile and use `C:\` only when the user wants the whole system drive.

```powershell
# Totals, largest top-level items and largest files
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/diskpeek.ps1 scan -Path "<path>" -Top 40

# Largest files above a threshold
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/diskpeek.ps1 big -Path "<path>" -Min 1GB -Top 50

# Cache folders by name
powershell -NoProfile -ExecutionPolicy Bypass -File scripts/diskpeek.ps1 dirs -Path "<path>" -Names "node_modules,venv,.venv,envs" -Min 300MB
```

Also scan `%LOCALAPPDATA%` and `%APPDATA%` for app caches, and check
`C:\Windows\Temp` and the recycle bin for obvious junk. Pass `-Threads <n>` to
cap CPU use on a busy machine.

## 3. Classify findings

Read `references/cleanup-catalog.md` and group every candidate into:

- **Safe**: regenerable caches and generated files (package-manager caches, temp,
  crash dumps, build output, `node_modules`, recycle bin).
- **Caution**: data that costs time or cannot be regenerated (WSL, Docker,
  emulators, model files, conda envs, user media, app profiles).
- **Never**: Windows, Program Files, `Windows\Installer`,
  `System Volume Information`, `ProgramData\Package Cache`, `.git`, user
  documents, secrets and license data.

## 4. Report and ask for approval

Show one table with path, size, category and the exact command. State the
estimated reclaim and the risk. Ask for explicit approval per group. Never delete
the Caution group without a second confirmation.

## 5. Clean

Delete only the approved paths.

- Prefer official tools: `npm cache clean --force`, `pnpm store prune`,
  `uv cache clean`, `pip cache purge`, `docker system prune -a --volumes`.
- For caches and build output, use
  `Remove-Item -LiteralPath <path> -Recurse -Force` and skip locked files.
- For `node_modules`, delete only inside project folders and tell the user to run
  the package manager again.
- For WSL and Docker, stop the engine, use the supported compact command when it
  exists, and explain that compaction can take minutes. Never use unsafe sparse
  flags.
- Clear the recycle bin only after approval.

Never delete the Never group. Never run `git clean`, `git reset` or a formatter.

## 6. Verify

Re-run the scan and compare free space before and after. Report deleted paths,
skipped or locked paths and the final free space.

## 7. Compact the WSL disk (optional)

Compaction only returns unallocated blocks to Windows. Clean inside the distro
first, then:

1. Stop Docker Desktop if it uses WSL, then run `wsl --shutdown`.
2. Trim free blocks as root:
   `wsl -d <distro> -u root -- bash -lc 'fstrim -av'`.
3. Find the distro VHDX, usually
   `%LOCALAPPDATA%\Packages\<distro>\LocalState\ext4.vhdx`.
4. Run `diskpart` **as administrator** and accept the UAC prompt:

   ```text
   select vdisk file="<path>\ext4.vhdx"
   attach vdisk readonly
   compact vdisk
   detach vdisk
   exit
   ```

5. Verify the VHDX size and free space, then start WSL and Docker again.

`Optimize-VHD` needs Hyper-V and admin. When it is unavailable, `diskpart` is the
supported fallback. Never force `--set-sparse --allow-unsafe`; it is disabled for
a corruption risk. Do not compact a VHDX that is in use, and ask before touching
Docker's data disk.

## Boundaries

- Read-only until the user approves each group.
- Never delete user documents, `.git`, Windows system files, installed programs or
  package caches the OS owns.
- Never compact WSL or Docker without explaining the trade-off and getting
  approval.
- No secrets, tokens or credentials in commands or reports.
- No commits, pushes or tags.
