# Scans the "media" folder (and every folder inside it) and writes media-list.js,
# which the overlay reads. Browsers can't list folders on their own, so this is the
# only step that needs a script. Run with -Watch to keep it updating every 5 seconds.
param([switch]$Watch)

$here  = Split-Path -Parent $MyInvocation.MyCommand.Path
$root  = Join-Path $here 'media'
$out   = Join-Path $here 'media-list.js'
$exts  = '.png','.gif','.jpg','.jpeg','.webp','.avif','.apng','.svg','.bmp',
         '.mp4','.webm','.mov','.m4v','.mp3','.wav','.ogg','.m4a'

if (-not (Test-Path -LiteralPath $root)) { New-Item -ItemType Directory -Path $root | Out-Null }
$rootFull = (Resolve-Path -LiteralPath $root).Path.TrimEnd('\')
$last = $null

do {
    $files = @(Get-ChildItem -LiteralPath $rootFull -Recurse -File |
        Where-Object { $exts -contains $_.Extension.ToLower() } |
        ForEach-Object { $_.FullName.Substring($rootFull.Length + 1).Replace('\', '/') } |
        Sort-Object)

    $json = ConvertTo-Json -InputObject $files -Compress
    if ($files.Count -eq 0) { $json = '[]' }
    # Guarded so double-clicking this file in Windows does nothing instead of erroring.
    $text = "if (typeof window !== 'undefined') window.MEDIA_FILES = $json;"

    if ($text -ne $last) {
        # UTF-8 without a BOM: the overlay reads it fine, and Windows Script Host
        # (what runs .js files on double-click) chokes on a BOM.
        [IO.File]::WriteAllText($out, $text, (New-Object Text.UTF8Encoding $false))
        $last = $text
        Write-Host ("[{0}] media-list.js updated: {1} file(s)" -f (Get-Date -Format T), $files.Count)
    }
    if ($Watch) { Start-Sleep -Seconds 5 }
} while ($Watch)
