# Prueba local sin instalar nada. Desde la carpeta del proyecto, en PowerShell:
#   powershell -ExecutionPolicy Bypass -File herramientas\servidor-local.ps1
# y abre http://localhost:8080/menu.html  (Ctrl+C para detenerlo)
param([string]$Raiz = (Join-Path $PSScriptRoot '..'), [int]$Puerto = 8080)
$tipos = @{ '.html'='text/html; charset=utf-8'; '.js'='application/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.png'='image/png'; '.jpg'='image/jpeg'; '.svg'='image/svg+xml'; '.pdf'='application/pdf'; '.mp4'='video/mp4' }
$l = New-Object System.Net.HttpListener
$l.Prefixes.Add("http://localhost:$Puerto/")
$l.Start()
Write-Output "Sirviendo $Raiz en http://localhost:$Puerto/"
$base = [IO.Path]::GetFullPath($Raiz)
while ($l.IsListening) {
  $ctx = $l.GetContext()
  try {
    $rel = [Uri]::UnescapeDataString($ctx.Request.Url.AbsolutePath.TrimStart('/'))
    if ($rel -eq '') { $rel = 'index.html' }
    $f = [IO.Path]::GetFullPath((Join-Path $base $rel))
    if ($f.StartsWith($base) -and (Test-Path $f -PathType Leaf)) {
      $b = [IO.File]::ReadAllBytes($f)
      $t = $tipos[[IO.Path]::GetExtension($f).ToLower()]; if (-not $t) { $t = 'application/octet-stream' }
      $ctx.Response.ContentType = $t
      $ctx.Response.OutputStream.Write($b, 0, $b.Length)
    } else { $ctx.Response.StatusCode = 404 }
  } catch { $ctx.Response.StatusCode = 500 }
  $ctx.Response.Close()
}
