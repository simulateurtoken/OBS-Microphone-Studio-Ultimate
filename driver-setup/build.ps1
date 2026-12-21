[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$PackageDir,
    [Parameter(Mandatory)][string]$ManifestPath,
    [Parameter(Mandatory)][string]$SignTool,
    [Parameter(Mandatory)][string]$OutputDir
)
$ErrorActionPreference='Stop'
& (Join-Path $PSScriptRoot '../driver-validation/verify-package.ps1') -PackageDir $PackageDir -ManifestPath $ManifestPath -SignTool $SignTool
if(Test-Path -LiteralPath $OutputDir) {throw 'Choisir un nouveau répertoire de sortie.'}
$pkg=Get-Content -LiteralPath $ManifestPath -Raw | ConvertFrom-Json
if($pkg.files.Count -ne 3 -or $pkg.catalog -ne 'OmsAudio.cat' -or 'OmsAudio.sys' -notin $pkg.files.name) {throw 'Paquet OMS attendu absent.'}
$stage=New-Item -ItemType Directory -Path (Join-Path ([IO.Path]::GetTempPath()) ('OMS-prepare-'+[Guid]::NewGuid().ToString('N')))
try {
    foreach($f in $pkg.files) {
        $dst=Join-Path $stage.FullName $f.name
        Copy-Item -LiteralPath (Join-Path $PackageDir $f.name) -Destination $dst
        if((Get-FileHash -LiteralPath $dst -Algorithm SHA256).Hash -ne $f.sha256){throw 'Paquet modifié après validation.'}
    }
    Copy-Item -LiteralPath $ManifestPath -Destination (Join-Path $stage.FullName 'driver-package.json')
    dotnet publish (Join-Path $PSScriptRoot 'OMS.DriverSetup.csproj') -c Release -r win-x64 --self-contained true -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true "-p:DriverPayloadDir=$($stage.FullName)" -o $OutputDir
    if($LASTEXITCODE -ne 0){throw 'Build du setup pilote échoué.'}
    Write-Host 'Candidat non signé. Relecture, signature éditeur et tests Windows réels obligatoires avant intégration.'
}finally {Remove-Item -LiteralPath $stage.FullName -Recurse -Force}
