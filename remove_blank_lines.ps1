param( [string]$file )
$content = Get-Content $file -Encoding UTF8
$newContent = $content | Where-Object { $_.Trim() -ne "" }
# 使用 .NET 方法避免 BOM
[System.IO.File]::WriteAllLines($file, $newContent, [System.Text.UTF8Encoding]::new($false))