Unicode true
Name "Microphone Studio Ultimate 2.0 beta.2"
OutFile "../OBS-Microphone-Studio-Setup-2.0-beta.2-x64.exe"
InstallDir "$LOCALAPPDATA\Programs\Microphone Studio Ultimate"
RequestExecutionLevel user
SetCompressor /SOLID zlib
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
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "DisplayName" "Microphone Studio Ultimate 2.0 beta.2"
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "UninstallString" '"$INSTDIR\Uninstall.exe"'
 WriteRegStr HKCU "Software\Microsoft\Windows\CurrentVersion\Uninstall\OMSUltimateBeta" "DisplayVersion" "2.0.0-beta.2"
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
