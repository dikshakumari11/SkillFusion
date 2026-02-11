$ErrorActionPreference = "Stop"
$installDir = "c:\Users\ACER\OneDrive\Desktop\SkillFusion\backend\tools"
$zipFile = "$installDir\maven.zip"
# Use the persistent archive URL
$mavenUrl = "https://archive.apache.org/dist/maven/maven-3/3.9.6/binaries/apache-maven-3.9.6-bin.zip"

Write-Host "Creating directory: $installDir"
if (-not (Test-Path $installDir)) {
    New-Item -ItemType Directory -Force -Path $installDir | Out-Null
}

Write-Host "Downloading Maven from archive..."
# Use -L to follow redirects, -k to ignore SSL if needed (though not recommended, sometimes helpful in corp envs)
& curl.exe -L -o $zipFile $mavenUrl

if (Test-Path $zipFile) {
    $size = (Get-Item $zipFile).Length
    Write-Host "Download complete. File size: $size bytes"
    
    if ($size -lt 1000000) {
        Write-Error "File too small. Download likely failed."
    }
    
    Write-Host "Extracting Maven..."
    # Remove existing directory if it exists to avoid conflicts
    if (Test-Path "$installDir\apache-maven-3.9.6") {
        Remove-Item -Recurse -Force "$installDir\apache-maven-3.9.6"
    }
    
    Expand-Archive -Path $zipFile -DestinationPath $installDir -Force
    
    Write-Host "Extraction complete."
    Remove-Item $zipFile
    
    $extractedDir = "$installDir\apache-maven-3.9.6"
    if (Test-Path $extractedDir) {
        Write-Host "Maven installed successfully to: $extractedDir"
    }
    else {
        Write-Error "Extraction failed or unexpected directory structure."
    }
}
else {
    Write-Error "Download failed. File not found."
}
