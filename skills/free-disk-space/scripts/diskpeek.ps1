#Requires -Version 5.1
[CmdletBinding()]
param(
    [ValidateSet('ensure', 'scan', 'big', 'dirs')]
    [string]$Command = 'ensure',
    [string]$Path = '',
    [int]$Top = 40,
    [string]$Min = '1GB',
    [string]$Names = 'node_modules,venv,.venv,envs',
    [int]$Threads = 0,
    [string]$InstallDir = (Join-Path $env:LOCALAPPDATA 'Programs\diskpeek'),
    [switch]$NoPath
)

$ErrorActionPreference = 'Stop'

if (-not $IsWindows -and $env:OS -ne 'Windows_NT') {
    throw 'diskpeek supports Windows only for now.'
}

$repo = 'gabrielSantosLima/diskpeek'
$installerUrl = "https://raw.githubusercontent.com/$repo/main/install.ps1"
$exe = Join-Path $InstallDir 'diskpeek.exe'

function Get-LatestVersion {
    $release = Invoke-RestMethod `
        -Uri "https://api.github.com/repos/$repo/releases/latest" `
        -Headers @{ 'User-Agent' = 'harness-free-disk-space' }
    return $release.tag_name.TrimStart('v')
}

function Get-InstalledVersion {
    if (-not (Test-Path -LiteralPath $exe)) {
        return $null
    }
    try {
        $output = & $exe --version 2>$null
    } catch {
        return $null
    }
    if ($output -match '(\d+\.\d+\.\d+)') {
        return $Matches[1]
    }
    return $null
}

function Ensure-Diskpeek {
    $latest = Get-LatestVersion
    $installed = Get-InstalledVersion

    if ($installed -eq $latest) {
        Write-Host "diskpeek $installed is up to date."
    } else {
        $reason = if ($installed) { "updating $installed -> $latest" } else { "installing $latest" }
        Write-Host "diskpeek: $reason"
        $tmp = Join-Path ([IO.Path]::GetTempPath()) ("diskpeek-installer-" + [guid]::NewGuid().ToString('N') + '.ps1')
        try {
            Invoke-WebRequest -Uri $installerUrl -OutFile $tmp -UseBasicParsing
            if ($NoPath) {
                & $tmp -Version $latest -InstallDir $InstallDir -NoPath
            } else {
                & $tmp -Version $latest -InstallDir $InstallDir
            }
        } finally {
            Remove-Item -LiteralPath $tmp -Force -ErrorAction SilentlyContinue
        }
    }

    if (-not (Test-Path -LiteralPath $exe)) {
        $found = Get-Command diskpeek -ErrorAction SilentlyContinue
        if ($found) {
            return $found.Source
        }
        throw 'diskpeek was not installed.'
    }

    if (-not $NoPath) {
        $env:Path = "$env:Path;$InstallDir"
    }
    return $exe
}

if (-not $Path) {
    $Path = $env:USERPROFILE
}

$binary = Ensure-Diskpeek

switch ($Command) {
    'ensure' { & $binary --version }
    'scan' { & $binary scan $Path --top $Top --threads $Threads }
    'big' { & $binary big $Path --min $Min --top $Top --threads $Threads }
    'dirs' { & $binary dirs $Path --names $Names --min $Min --threads $Threads }
}
