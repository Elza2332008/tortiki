$ErrorActionPreference = 'SilentlyContinue'
$root = $PSScriptRoot
$port = 8090
$mime = @{
  '.html' = 'text/html; charset=utf-8'
  '.css'  = 'text/css; charset=utf-8'
  '.js'   = 'application/javascript; charset=utf-8'
  '.svg'  = 'image/svg+xml'
  '.png'  = 'image/png'
  '.jpg'  = 'image/jpeg'
  '.jpeg' = 'image/jpeg'
  '.webp' = 'image/webp'
  '.json' = 'application/json'
  '.xml'  = 'application/xml'
  '.txt'  = 'text/plain; charset=utf-8'
  '.ico'  = 'image/x-icon'
  '.mp4'  = 'video/mp4'
}
$listener = New-Object System.Net.Sockets.TcpListener([System.Net.IPAddress]::Loopback, $port)
try { $listener.Start() } catch { Write-Host "Не удалось запустить сервер на порту $port"; exit 1 }
Write-Host ""
Write-Host "  Сайт:    http://localhost:$port/index.html"
Write-Host "  Админка: http://localhost:$port/admin.html"
Write-Host "  Пароль админки: admin"
Write-Host ""
Write-Host "  Остановить сервер: Ctrl+C"
Write-Host ""
while ($true) {
  $client = $listener.AcceptTcpClient()
  try {
    $stream = $client.GetStream()
    $stream.ReadTimeout = 1200
    $stream.WriteTimeout = 2000
    $reader = New-Object System.IO.StreamReader($stream, [System.Text.Encoding]::ASCII)
    $line = $reader.ReadLine()
    if ($line) {
      $parts = $line.Split(' ')
      if ($parts.Length -ge 2) {
        $urlPath = $parts[1].Split('?')[0]
        $path = [System.Uri]::UnescapeDataString($urlPath)
        if ($path -eq '/') { $path = '/index.html' }
        $rel = $path.TrimStart('/').Replace('/', '\')
        $file = Join-Path $root $rel
        $full = [System.IO.Path]::GetFullPath($file)
        $rootFull = [System.IO.Path]::GetFullPath($root)
        if ($full.StartsWith($rootFull) -and (Test-Path $full -PathType Leaf)) {
          $ext = [System.IO.Path]::GetExtension($full).ToLower()
          $ct = $mime[$ext]; if (-not $ct) { $ct = 'application/octet-stream' }
          $bytes = [System.IO.File]::ReadAllBytes($full)
          $head = "HTTP/1.1 200 OK`r`nContent-Type: $ct`r`nContent-Length: $($bytes.Length)`r`nCache-Control: no-store`r`nConnection: close`r`n`r`n"
          $hb = [System.Text.Encoding]::ASCII.GetBytes($head)
          $stream.Write($hb, 0, $hb.Length)
          $stream.Write($bytes, 0, $bytes.Length)
        } else {
          $body = [System.Text.Encoding]::UTF8.GetBytes("Not found")
          $head = "HTTP/1.1 404 Not Found`r`nContent-Type: text/plain; charset=utf-8`r`nContent-Length: $($body.Length)`r`nConnection: close`r`n`r`n"
          $hb = [System.Text.Encoding]::ASCII.GetBytes($head)
          $stream.Write($hb, 0, $hb.Length)
          $stream.Write($body, 0, $body.Length)
        }
      }
    }
    $stream.Flush()
  } catch { }
  $client.Close()
}
