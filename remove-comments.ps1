$files = Get-ChildItem -Path . -Include *.js -Recurse -Exclude node_modules

foreach ($file in $files) {
    $content = Get-Content $file.FullName -Raw
    
    $content = $content -replace '(?m)^\s*//.*$', ''
    
    $content = $content -replace '/\*[\s\S]*?\*/', ''
    
    $content = $content -replace '(?m)^\s*$\n', ''
    
    Set-Content -Path $file.FullName -Value $content -NoNewline
    
    Write-Host "Processed: $($file.Name)"
}

Write-Host "`nDone! All comments removed from JavaScript files."
