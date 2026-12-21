# OMS lab inventory; read-only, no audio, no installation and no network.
[CmdletBinding()]
param([switch]$SelfTest)
$ErrorActionPreference = 'Stop'
function Test-EndpointLabel([string]$Label,[string]$Expected) {
    if ([string]::IsNullOrWhiteSpace($Label)) { return $false }
    return $Label.Equals($Expected,[StringComparison]::OrdinalIgnoreCase) -or
        $Label.EndsWith("($Expected)",[StringComparison]::OrdinalIgnoreCase) -or
        $Label.StartsWith("$Expected (",[StringComparison]::OrdinalIgnoreCase)
}
function Get-InventoryState($RootCount,$RootHealthy,$RenderCount,$CaptureCount,$SecureBoot,$Hvci) {
    if ($null -in @($RootCount,$RootHealthy,$RenderCount,$CaptureCount,$SecureBoot,$Hvci)) { return 'unknown' }
    if ($RootCount -ne 1 -or -not $RootHealthy -or $RenderCount -ne 1 -or $CaptureCount -ne 1 -or -not $SecureBoot -or -not $Hvci) { return 'not-ready' }
    return 'inventory-ready-only'
}
if ($SelfTest) {
    if (-not (Test-EndpointLabel 'Haut-parleurs (Microphone Studio Virtual Audio Input)' 'Microphone Studio Virtual Audio Input')) { throw 'Localized endpoint not matched' }
    if (Test-EndpointLabel 'External Microphone Studio Virtual Mic clone' 'Microphone Studio Virtual Mic') { throw 'Unrelated endpoint matched' }
    if ((Get-InventoryState 1 $true 1 1 $true $true) -ne 'inventory-ready-only') { throw 'Expected ready inventory' }
    if ((Get-InventoryState 1 $true 2 1 $true $true) -ne 'not-ready') { throw 'Ambiguous endpoints not rejected' }
    if ((Get-InventoryState 0 $false 0 0 $true $true) -ne 'not-ready') { throw 'Missing driver not rejected' }
    if ((Get-InventoryState 1 $true 1 1 $true $false) -ne 'not-ready') { throw 'Missing HVCI not rejected' }
    if ((Get-InventoryState 1 $true 1 1 $null $true) -ne 'unknown') { throw 'Unknown Secure Boot must not pass' }
    Write-Output 'PASS: inventory logic fixtures, no system queries'
    return
}
if (-not $IsWindows) { throw 'Windows and PowerShell 7 required.' }
$report=[ordered]@{
    schema='oms-lab-inventory-v1'
    at_utc=[DateTime]::UtcNow.ToString('o')
    windows_build=$null; windows_version=$null; architecture=$null
    secure_boot=$null; hvci_running=$null
    oms_roots=$null; oms_root_healthy=$null
    render_name_matches=$null; capture_name_matches=$null
    published_inf=$null; driver_version=$null
    inventory_state='unknown'
    caveat='Read-only inventory; matching endpoint names alone do not prove parentage, signature, audio routing or certification.'
}
try {
    $os=Get-CimInstance Win32_OperatingSystem -ErrorAction Stop
    $report.windows_build=$os.BuildNumber
    $report.windows_version=$os.Version
    $report.architecture=[System.Runtime.InteropServices.RuntimeInformation]::OSArchitecture.ToString()
} catch { }
try { $report.secure_boot=[bool](Confirm-SecureBootUEFI -ErrorAction Stop) } catch { }
try {
    $dg=Get-CimInstance -Namespace root\Microsoft\Windows\DeviceGuard -ClassName Win32_DeviceGuard -ErrorAction Stop
    if ($null -ne $dg.SecurityServicesRunning) { $report.hvci_running=2 -in $dg.SecurityServicesRunning }
} catch { }
try {
    $roots=@(Get-PnpDevice -PresentOnly -Class Media -ErrorAction Stop | Where-Object { $_.InstanceId -like 'ROOT\OMSVIRTUALAUDIO\*' })
    $identified=@(foreach($root in $roots) {
        $ids=(Get-PnpDeviceProperty -InstanceId $root.InstanceId -KeyName DEVPKEY_Device_HardwareIds -ErrorAction Stop).Data
        if ('ROOT\OMSVirtualAudio' -in $ids) { $root }
    })
    $report.oms_roots=$identified.Count
    $report.oms_root_healthy=($identified.Count -eq 1 -and $identified[0].Status -eq 'OK')
    if ($identified.Count -eq 1) {
        try {
            $inf=(Get-PnpDeviceProperty -InstanceId $identified[0].InstanceId -KeyName DEVPKEY_Device_DriverInfPath -ErrorAction Stop).Data
            if ($inf -match '^oem[0-9]{1,10}\.inf$') { $report.published_inf=$inf }
            $ver=(Get-PnpDeviceProperty -InstanceId $identified[0].InstanceId -KeyName DEVPKEY_Device_DriverVersion -ErrorAction Stop).Data
            if ($ver -match '^\d+(\.\d+){1,3}$') { $report.driver_version=$ver }
        } catch { }
    }
} catch { }
try {
    $endpoints=@(Get-PnpDevice -PresentOnly -Class AudioEndpoint -ErrorAction Stop | Where-Object {$_.Status -eq 'OK'})
    $report.render_name_matches=@($endpoints | Where-Object {Test-EndpointLabel $_.FriendlyName 'Microphone Studio Virtual Audio Input'}).Count
    $report.capture_name_matches=@($endpoints | Where-Object {Test-EndpointLabel $_.FriendlyName 'Microphone Studio Virtual Mic'}).Count
} catch { }
$report.inventory_state=Get-InventoryState $report.oms_roots $report.oms_root_healthy $report.render_name_matches $report.capture_name_matches $report.secure_boot $report.hvci_running
$report | ConvertTo-Json -Depth 4
