$ErrorActionPreference = "Stop"

$mavenVersion = "3.9.6"
$mavenUrl = "https://dlcdn.apache.org/maven/maven-3/$mavenVersion/binaries/apache-maven-$mavenVersion-bin.zip"
$installDir = "$PSScriptRoot\backend\tools"
$mavenDir = "$installDir\apache-maven-$mavenVersion"
$zipFile = "$installDir\maven.zip"

if (-not (Test-Path $mavenDir)) {
    Write-Host "Downloading Maven $mavenVersion..."
    New-Item -ItemType Directory -Force -Path $installDir | Out-Null
    
    # Use curl as it's often more reliable on Windows than Invoke-WebRequest
    curl.exe -L -o $zipFile $mavenUrl
    
    if (-not (Test-Path $zipFile)) {
        Write-Error "Failed to download Maven."
    }

    Write-Host "Extracting Maven..."
    # Use tar if available (Windows 10+)
    tar -xf $zipFile -C $installDir
    
    Remove-Item $zipFile
    Write-Host "Maven installed successfully!"
} else {
    Write-Host "Maven is already installed."
}
