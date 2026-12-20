Unicode true
Name "Microphone Studio Ultimate 2.0 beta"
OutFile "../OBS-Microphone-Studio-Setup-2.0-beta-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\Microphone Studio Ultimate"
RequestExecutionLevel user
SetCompressor /SOLID lzma
Page components
Page instfiles
UninstPage uninstConfirm
UninstPage instfiles
Section "Application" SEC01
 SectionIn RO
 SetOutPath "$INSTDIR"
 File /r "../dist/win-unpacked/*"
 WriteUninstaller "$INSTDIR\Uninstall.exe"
 CreateDirectory "$SMPROGRAMS\Microphone Studio Ultimate"
 CreateShortcut "$SMPROGRAMS\Microphone Studio Ultimate\Microphone Studio Ultimate.lnk" "$INSTDIR\OBS Microphone Studio.exe"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "DisplayName" "Microphone Studio Ultimate 2.0 beta"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "DisplayVersion" "2.0.0-beta.1"
SectionEnd
Section /o "Raccourci Bureau"
 CreateShortcut "$DESKTOP\Microphone Studio Ultimate.lnk" "$INSTDIR\OBS Microphone Studio.exe"
SectionEnd
Section "Uninstall"
 Delete "$DESKTOP\Microphone Studio Ultimate.lnk"
 Delete "$SMPROGRAMS\Microphone Studio Ultimate\Microphone Studio Ultimate.lnk"
 RMDir "$SMPROGRAMS\Microphone Studio Ultimate"
 DeleteRegKey HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta"
 RMDir /r "$LOCALAPPDATA\Programs\Microphone Studio Ultimate"
SectionEnd
