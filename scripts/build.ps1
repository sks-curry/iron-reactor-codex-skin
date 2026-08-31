[CmdletBinding()]
param()

$ErrorActionPreference = 'Stop'
$projectRoot = Split-Path -Parent $PSScriptRoot
$distRoot = Join-Path $projectRoot 'dist'
$themeRoot = Join-Path $distRoot 'Iron-Reactor-Static-Theme'
$zipPath = Join-Path $distRoot 'Iron-Reactor-Static-Theme.zip'

node (Join-Path $PSScriptRoot 'build.mjs')

if (Test-Path -LiteralPath $zipPath) {
    Remove-Item -LiteralPath $zipPath -Force
}

Compress-Archive -LiteralPath @(
    (Join-Path $themeRoot 'background.png'),
    (Join-Path $themeRoot 'theme.json'),
    (Join-Path $themeRoot 'theme.css')
) -DestinationPath $zipPath -CompressionLevel Optimal

Get-Item -LiteralPath $zipPath | Select-Object FullName, Length
