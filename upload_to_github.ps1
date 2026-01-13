# PowerShell script to upload flowstate-plumbing-pro to GitHub

$RepoUrl = "https://github.com/vaughanmarketingsolutions/testrepo-123321.git"
$CommitMessage = "Initial commit: Upload FlowState Plumbing Pro"

Write-Host "Preparing to upload to $RepoUrl..." -ForegroundColor Cyan

# Initialize Git if not already done
if (-not (Test-Path ".git")) {
    Write-Host "Initializing Git repository..."
    git init
} else {
    Write-Host "Git repository already initialized."
}

# Add all files
Write-Host "Adding files..."
git add .

# Commit
Write-Host "Committing changes..."
git commit -m $CommitMessage

# Rename branch to main
git branch -M main

# Configure remote
$remotes = git remote
if ($remotes -contains "origin") {
    Write-Host "Updating existing 'origin' remote..."
    git remote set-url origin $RepoUrl
} else {
    Write-Host "Adding 'origin' remote..."
    git remote add origin $RepoUrl
}

# Push
Write-Host "Pushing to GitHub..." -ForegroundColor Cyan
git push -u origin main

if ($?) {
    Write-Host "Upload successful!" -ForegroundColor Green
} else {
    Write-Host "Upload failed. Please check the error messages above." -ForegroundColor Red
}

Read-Host -Prompt "Press Enter to exit"
