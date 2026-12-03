# Recorta un PNG a ancho x alto desde la esquina superior izquierda (lo usa renderizar.sh)
param([string]$In, [string]$Out, [int]$W, [int]$H)
Add-Type -AssemblyName System.Drawing
$src = [System.Drawing.Bitmap]::FromFile($In)
$rect = New-Object System.Drawing.Rectangle 0, 0, $W, $H
$crop = $src.Clone($rect, $src.PixelFormat)
$src.Dispose()
$crop.Save($Out, [System.Drawing.Imaging.ImageFormat]::Png)
$crop.Dispose()
