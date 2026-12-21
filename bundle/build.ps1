param(
  [Parameter(Mandatory=$true)][string]$PayloadDir,
  [Parameter(Mandatory=$true)][string]$OutputDir,
  [string]$DriverPackageDir,
  [string]$DriverManifest,
  [string]$SignTool
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath $PayloadDir).Path
$m=Get-Content -LiteralPath (Join-Path $root 'bundle.json') -Raw | ConvertFrom-Json
function Check-Payload($Name,$Expected) {
  $p=Join-Path $root $Name
  if ($null -eq $Expected -or $Expected.sha256 -notmatch '^[0-9a-fA-F]{64}$' -or $Expected.certSha256 -notmatch '^[0-9a-fA-F]{64}$') { throw "Empreintes non configurées : $Name" }
  if (-not (Test-Path -LiteralPath $p -PathType Leaf)) { throw "Composant manquant : $Name" }
  if ((Get-FileHash -LiteralPath $p -Algorithm SHA256).Hash -ne $Expected.sha256) { throw "Empreinte incorrecte : $Name" }
  $sig=Get-AuthenticodeSignature -LiteralPath $p
  if ($sig.Status -ne 'Valid' -or $null -eq $sig.SignerCertificate) { throw "Signature non valide : $Name" }
  $fingerprint=$sig.SignerCertificate.GetCertHashString([System.Security.Cryptography.HashAlgorithmName]::SHA256)
  if ($fingerprint -ne $Expected.certSha256) { throw "Éditeur inattendu : $Name" }
}
Check-Payload 'app-setup.exe' $m.app
Check-Payload 'driver-setup.exe' $m.driver
if (Test-Path -LiteralPath $OutputDir) {throw 'Choisir un nouveau répertoire de sortie'}
# Require a separately reviewed signed driver package, not just a signed setup EXE.
if (-not $DriverPackageDir -or -not $DriverManifest -or -not $SignTool) {
  throw 'Paquet SYS/INF/CAT signé et manifeste de contrôle obligatoires.'
}
& (Join-Path $PSScriptRoot '../driver-validation/verify-package.ps1') -PackageDir $DriverPackageDir -ManifestPath $DriverManifest -SignTool $SignTool
# A maintainer still must verify that the signed driver setup actually embeds this exact package.
dotnet publish (Join-Path $PSScriptRoot 'OMS.Bundle.csproj') -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true "-p:BundlePayloadDir=$root" -o $OutputDir
if ($LASTEXITCODE -ne 0) {throw 'Compilation du lanceur échouée'}
Write-Host 'CANDIDAT NON SIGNÉ : ne pas distribuer. Signature Authenticode du lanceur, tests de bout en bout et approbation de publication nécessaires.'
