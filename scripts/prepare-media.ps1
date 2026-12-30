# K1RA Media Prep Helper (requires FFmpeg installed locally)
# Generates:
#   1. Compressed WebP poster frame
#   2. Short muted 4-second preview loop (fast hover/tap playback)
#   3. Full web-streamable MP4 with faststart (progressive streaming)
#
# Usage example (PowerShell):
#   .\scripts\prepare-media.ps1 -InputFile "C:\videos\ad01.mp4" -Slug "ad-01"

param(
    [Parameter(Mandatory = $true)]
    [string]$InputFile,

    [Parameter(Mandatory = $true)]
    [string]$Slug,

    [string]$OutDir = ".\media-out"
)

if (-not (Get-Command ffmpeg -ErrorAction SilentlyContinue)) {
    Write-Error "FFmpeg is not installed or not in PATH. Install it via: winget install Gyan.FFmpeg"
    exit 1
}

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null

# 1. Poster image (frame at 1s, max width 720px, WebP)
ffmpeg -y -ss 00:00:01 -i $InputFile -vframes 1 -vf "scale='min(720,iw)':-2" -quality 78 "$OutDir\$Slug-poster.webp"

# 2. Silent 4-second hover preview loop (no audio track, 540px wide, lightweight)
ffmpeg -y -i $InputFile -t 4 -an -vf "scale='min(540,iw)':-2" -c:v libx264 -crf 30 -preset veryfast -movflags +faststart "$OutDir\$Slug-preview.mp4"

# 3. Full video (H.264 + AAC, faststart for instant seeking, max 1080p)
ffmpeg -y -i $InputFile -vf "scale='min(1080,iw)':-2" -c:v libx264 -crf 24 -preset medium -c:a aac -b:a 128k -movflags +faststart "$OutDir\$Slug-full.mp4"

Write-Host ""
Write-Host "Done! Output files written to $OutDir :" -ForegroundColor Green
Get-ChildItem "$OutDir\$Slug-*" | Select-Object Name, @{Name='SizeMB';Expression={[math]::Round($_.Length / 1MB, 2)}}
