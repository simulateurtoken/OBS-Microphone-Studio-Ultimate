param([Parameter(Mandatory=$true)][string]$File)
$ErrorActionPreference = 'Stop'
$config = Get-Content release-config.json -Raw | ConvertFrom-Json
if ([string]::IsNullOrWhiteSpace($config.publisherName) -or $config.publisherName -notmatch 'CN=') { throw 'Sujet complet du certificat non configuré' }
$sig = Get-AuthenticodeSignature -LiteralPath (Resolve-Path -LiteralPath $File).Path
if ($sig.Status -ne 'Valid' -or $null -eq $sig.SignerCertificate -or $sig.SignerCertificate.Subject -cne $config.publisherName) { throw 'Signature absente, invalide ou éditeur inattendu' }
Write-Host 'Signature Authenticode vérifiée.'
