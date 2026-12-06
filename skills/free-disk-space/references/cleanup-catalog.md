# Cleanup catalog

Use diskpeek results to build a per-machine report. Delete only what the user
approves, and prefer the official command for each tool.

## Safe (regenerates or is disposable)

| Category | Examples | Reclaim with |
| --- | --- | --- |
| GPU shader caches | `%LOCALAPPDATA%\NVIDIA\DXCache`, `GLCache` | delete the folder; the driver rebuilds it |
| JavaScript caches | `%LOCALAPPDATA%\npm-cache`, `pnpm\store`, `Yarn\Cache` | `npm cache clean --force`, `pnpm store prune` |
| Python caches | `pip\cache`, `uv\cache`, `__pycache__`, `.pytest_cache` | `pip cache purge`, `uv cache clean` |
| Build caches | `.gradle\caches`, `target`, `dist`, `build`, `.next`, `.turbo` | stop the build, then delete |
| Temp and crash data | `%TEMP%`, `C:\Windows\Temp`, `CrashDumps`, `*.dmp`, `hs_err_pid*.log` | delete contents; skip locked files |
| Browser caches | `Cache`, `Code Cache`, `GPUCache`, `Service Worker\CacheStorage` | browser settings or delete cache folders |
| Recycle bin | `C:\$Recycle.Bin` | `Clear-RecycleBin -Force` |
| Windows Update leftovers | `C:\Windows\SoftwareDistribution\Download` | stop `wuauserv`, delete contents |
| Project dependencies | `node_modules` inside project folders | delete, then `npm install` or `pnpm install` |
| Old installers | duplicate `*.msi` or `*.exe` in Downloads or Temp | delete after checking |

## Caution (ask twice)

| Category | Why | Supported action |
| --- | --- | --- |
| WSL disk | `ext4.vhdx` is a real filesystem | `wsl --shutdown`, then `wsl --manage <distro> --optimize-size` when available; otherwise export and import |
| Docker disk | images, volumes and build cache | `docker system prune -a --volumes -f`; compact only with Docker Desktop |
| Android emulators | system images and AVDs | SDK Manager and AVD Manager |
| AI models | LM Studio, Ollama, Hugging Face | delete unused models only |
| Conda | environments and package cache | `conda env remove -n <name>`, `conda clean --all` |
| App profiles | browser, editor or game data | the app's own reset or cleanup flow |
| Downloads and media | user files | never bulk-delete; ask per item |

## Never delete

- `C:\Windows`, `System32`, `WinSxS`, `C:\Program Files`, `C:\Program Files (x86)`.
- `C:\Windows\Installer`, `C:\ProgramData\Package Cache`, `C:\System Volume Information`.
- `.git` directories, source code, `Cargo.lock`, `package-lock.json` or `pnpm-lock.yaml`.
- User documents, desktop, pictures, videos, downloads, secrets, `.ssh` or `.env`.
- Installed programs, drivers and license or activation data.

## Notes

- Skip reparse points, junctions and symlinks; diskpeek already ignores them.
- Locked files: stop the owning app, or skip the file and report it.
- Record free space with `Get-PSDrive C` before and after.
- Use `Remove-Item -LiteralPath` so brackets and spaces are safe.

## WSL compaction

Compaction only reclaims unallocated blocks. Clean inside WSL first, then trim
and compact the VHDX.

```powershell
wsl --shutdown
wsl -d <distro> -u root -- bash -lc 'fstrim -av'
# Then in an elevated terminal:
diskpart
select vdisk file="<path>\ext4.vhdx"
attach vdisk readonly
compact vdisk
detach vdisk
exit
```

- `Optimize-VHD` requires Hyper-V and admin; `diskpart` works on Windows Home.
- Stop Docker Desktop before `wsl --shutdown`; start it again after.
- Never use `--set-sparse --allow-unsafe`.
- Never compact a VHDX that is in use.
- Verify with `Get-PSDrive C` and the VHDX file size.
