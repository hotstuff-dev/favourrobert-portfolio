Add-Type -AssemblyName System.Drawing
$here = "C:\ProgramData\Corel\Messages\540227504_999925\EN\MessageCache1\Workflow\New folder\portfolio"
$tmp = Join-Path $here "preview\_raw"
$frames = @(
  @("Homepage", "home"),
  @("Case study 01 · Lifecycle strategy", "work-rillwork-lifecycle-strategy"),
  @("Case study 02 · Lead capture", "work-rillwork-lead-capture"),
  @("Case study 03 · Welcome & activation", "work-rillwork-activation"),
  @("Case study 04 · Trial conversion", "work-rillwork-trial-conversion"),
  @("Case study 05 · Retention & win-back", "work-rillwork-retention-winback"),
  @("Case study 06 · Dealintent trial to paid", "work-dealintent-trial-to-paid")
)
$vw = 390
$frameW = 390 + 2 * 18   # device bezel
$gap = 56
$top = 150
$board = New-Object System.Drawing.Bitmap(($frames.Count * ($frameW + $gap) + $gap), 20000)
$g = [System.Drawing.Graphics]::FromImage($board)
$g.Clear([System.Drawing.ColorTranslator]::FromHtml("#F3EEE3"))
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
$font = New-Object System.Drawing.Font("Segoe UI", 15, [System.Drawing.FontStyle]::Bold)
$fontSm = New-Object System.Drawing.Font("Segoe UI", 12)
$brush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#111111"))
$gapBrush = New-Object System.Drawing.SolidBrush([System.Drawing.ColorTranslator]::FromHtml("#D9541E"))
$g.DrawString("Mobile preview · 390px viewport", $font, $brush, 56, 56)
$g.DrawString("Rendered in Chrome at phone width. Each screen is shown full length, top to bottom.", $fontSm, $brush, 56, 88)
$tallest = 0
$x = $gap
foreach ($f in $frames) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $tmp ($f[1] + ".png")))
  $scale = $vw / $img.Width
  $h = [int][math]::Round($img.Height * $scale)
  # trim trailing blank rows
  $src = New-Object System.Drawing.Bitmap($img, ($vw), $h)
  $src.Save((Join-Path $tmp ("fit-" + $f[1] + ".png")), [System.Drawing.Imaging.ImageFormat]::Png)
  if ($h -gt $tallest) { $tallest = $h }
  $img.Dispose(); $src.Dispose()
  $x += $frameW + $gap
}
$boardH = $top + $tallest + 120
$board = New-Object System.Drawing.Bitmap(($frames.Count * ($frameW + $gap) + $gap), $boardH)
$g = [System.Drawing.Graphics]::FromImage($board)
$g.Clear([System.Drawing.ColorTranslator]::FromHtml("#F3EEE3"))
$g.TextRenderingHint = [System.Drawing.Text.TextRenderingHint]::AntiAlias
$g.DrawString("Mobile preview · 390px viewport", $font, $brush, 56, 56)
$g.DrawString("Rendered in Chrome at phone width, shown full length.", $fontSm, $brush, 56, 88)
$x = $gap
$maxH = 0
foreach ($f in $frames) {
  $img = [System.Drawing.Image]::FromFile((Join-Path $tmp ("fit-" + $f[1] + ".png")))
  if ($img.Height -gt $maxH) { $maxH = $img.Height }
  $g.DrawImage($img, $x, $top, $vw, $img.Height)
  $g.DrawString($f[0], $fontSm, $brush, $x, ($top - 24))
  $x += $frameW + $gap
  $img.Dispose()
}
$boardH = $top + $maxH + 90
$final = New-Object System.Drawing.Bitmap($board.Width, $boardH)
$g2 = [System.Drawing.Graphics]::FromImage($final)
$g2.DrawImage($board, 0, 0)
$final.Save((Join-Path $here "preview\mobile-preview.png"), [System.Drawing.Imaging.ImageFormat]::Png)
"$($final.Width) x $($final.Height)"
