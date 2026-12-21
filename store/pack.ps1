param([ValidateSet("test","submission")][string]$Mode = "test")
$ErrorActionPreference = 'Stop'
if ($Mode -eq 'submission') {
  if (-not $env:STORE_IDENTITY_NAME -or -not $env:STORE_PUBLISHER -or -not $env:STORE_PUBLISHER_DISPLAY_NAME -or -not $env:STORE_DISPLAY_NAME -or -not $env:STORE_PACKAGE_VERSION) { throw 'Identité Partner Center manquante' }
}
$Sdk = Join-Path ${env:ProgramFiles(x86)} 'Windows Kits\10\bin'
$MakeAppx = Get-ChildItem (Join-Path $Sdk '*\x64\makeappx.exe') -File | Sort-Object FullName -Descending | Select-Object -First 1
if (-not $MakeAppx) { throw 'MakeAppx.exe absent du SDK Windows' }
if (Test-Path 'store-stage') { throw 'Choisir un espace de compilation propre' }
node store/prepare-msix.cjs $Mode dist/win-unpacked store-stage
if ($LASTEXITCODE -ne 0) { throw 'Préparation MSIX échouée' }
New-Item -ItemType Directory -Path store-output -Force | Out-Null
if ($Mode -eq 'test') { $Name = 'OMS-TEST-NON-PUBLIABLE-x64.msix' } else { $Name = "OMS-STORE-${env:STORE_PACKAGE_VERSION}-x64.msix" }
$Package = Join-Path (Resolve-Path store-output).Path $Name
& $MakeAppx.FullName pack /d (Resolve-Path store-stage).Path /p $Package /o
if ($LASTEXITCODE -ne 0 -or -not (Test-Path $Package)) { throw 'Échec de création du MSIX' }
Add-Type -AssemblyName System.IO.Compression.FileSystem
$Zip = [System.IO.Compression.ZipFile]::OpenRead($Package)
try {
  # MakeAppx uses OPC part names; handle Windows separators and percent-encoded spaces.
  $Entries = @{}
  foreach ($Item in $Zip.Entries) {
    $Path = [Uri]::UnescapeDataString($Item.FullName.Replace([char]92,[char]47))
    if ($Entries.ContainsKey($Path)) { throw "Entrée dupliquée : $Path" }
    $Entries[$Path] = $Item
  }
  foreach ($Required in @('AppxManifest.xml','AppxBlockMap.xml','App/OBS Microphone Studio.exe','App/resources/app.asar','StoreAssets/StoreLogo.png')) {
    if (-not $Entries.ContainsKey($Required)) { throw "Entrée manquante : $Required" }
  }
  $Entry = $Entries['AppxManifest.xml']
  $Reader = [System.IO.StreamReader]::new($Entry.Open())
  try { [xml]$ActualManifest = $Reader.ReadToEnd() } finally { $Reader.Dispose() }
  [xml]$ExpectedManifest = Get-Content store-stage/AppxManifest.xml -Raw
  if ($ActualManifest.Package.Identity.Name -cne $ExpectedManifest.Package.Identity.Name -or $ActualManifest.Package.Identity.Publisher -cne $ExpectedManifest.Package.Identity.Publisher -or $ActualManifest.Package.Identity.Version -cne $ExpectedManifest.Package.Identity.Version -or $ActualManifest.Package.Properties.DisplayName -cne $ExpectedManifest.Package.Properties.DisplayName -or $ActualManifest.Package.Properties.PublisherDisplayName -cne $ExpectedManifest.Package.Properties.PublisherDisplayName) { throw 'Identité MSIX différente de la configuration' }
  if ($Entries.ContainsKey('App/resources/app-update.yml')) { throw 'Flux de mise à jour externe interdit' }
} finally { $Zip.Dispose() }
$Hash = (Get-FileHash -Algorithm SHA256 $Package).Hash.ToLowerInvariant()
"$Hash  $Name" | Set-Content -Encoding utf8NoBOM (Join-Path (Resolve-Path store-output).Path 'SHA256SUMS.txt')
Write-Host "MSIX non signé vérifié : $Name"
