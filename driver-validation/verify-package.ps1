# Non-installing gate for an already-approved signed driver package.
# The expected file hashes are supplied through an independent reviewed manifest.
[CmdletBinding()]
param(
    [Parameter(Mandatory)][string]$PackageDir,
    [Parameter(Mandatory)][string]$ManifestPath,
    [Parameter(Mandatory)][string]$SignTool
)
$ErrorActionPreference='Stop'
$root=(Resolve-Path -LiteralPath $PackageDir).Path
$signtoolPath=(Resolve-Path -LiteralPath $SignTool).Path
$toolSig=Get-AuthenticodeSignature -LiteralPath $signtoolPath
if($toolSig.Status -ne 'Valid' -or $toolSig.SignerCertificate.Subject -notmatch '(^|,\s*)O=Microsoft Corporation(,|$)') {throw 'SignTool Microsoft non approuvé.'}
$m=Get-Content -LiteralPath $ManifestPath -Raw | ConvertFrom-Json
if($m.catalog -notmatch '^[a-zA-Z0-9_-]+\.cat$') {throw 'Nom de catalogue invalide.'}
$files=@($m.files)
if($files.Count -lt 3) {throw 'Manifeste incomplet.'}
$names=@()
foreach($f in $files) {
    if($f.name -notmatch '^[a-zA-Z0-9_-]+\.(sys|inf|cat|dll)$' -or $f.sha256 -notmatch '^[0-9a-fA-F]{64}$') {throw 'Entrée invalide.'}
    if($names -contains $f.name) {throw 'Entrée dupliquée.'}
    $names+=$f.name
    $path=Join-Path $root $f.name
    $item=Get-Item -LiteralPath $path
    if($item.PSIsContainer -or ($item.Attributes -band [IO.FileAttributes]::ReparsePoint)) {throw 'Fichier non ordinaire.'}
    if((Get-FileHash -LiteralPath $path -Algorithm SHA256).Hash -ne $f.sha256) {throw "Empreinte invalide: $($f.name)"}
}
if(@($names | Where-Object {$_ -like '*.inf'}).Count -ne 1 -or @($names | Where-Object {$_ -like '*.sys'}).Count -ne 1 -or @($names | Where-Object {$_ -like '*.cat'}).Count -ne 1 -or $names -notcontains $m.catalog) {throw 'Un seul INF/SYS/CAT attendu.'}
$actual=@(Get-ChildItem -LiteralPath $root -Force)
if($actual.Count -ne $names.Count -or @($actual | Where-Object {$_.Name -notin $names}).Count) {throw 'Fichier supplémentaire ou manquant.'}
$cat=Join-Path $root $m.catalog
& $signtoolPath verify /kp $cat
if($LASTEXITCODE -ne 0) {throw 'Catalogue rejeté par la politique kernel.'}
foreach($n in $names | Where-Object {$_ -ne $m.catalog}) {
    & $signtoolPath verify /kp /c $cat (Join-Path $root $n)
    if($LASTEXITCODE -ne 0) {throw "Fichier non couvert par le catalogue: $n"}
}
Write-Host 'Vérifications cryptographiques réussies. Ne prouvent ni la réussite HLK, ni le raccordement au setup, ni le fonctionnement audio.'
