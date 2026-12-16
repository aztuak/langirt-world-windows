$ErrorActionPreference="Stop"
Set-Location $PSScriptRoot
New-Item -ItemType Directory -Force assets,bin,sdk | Out-Null
if (!(Test-Path webview.zip)) {
 Invoke-WebRequest -UseBasicParsing -Uri https://api.nuget.org/v3-flatcontainer/microsoft.web.webview2/1.0.2903.40/microsoft.web.webview2.1.0.2903.40.nupkg -OutFile webview.zip
}
if ((Get-FileHash webview.zip).Hash -ne "EF128016DD1E51C59178C827ED5B8AA3322C57AFA8675D930F8109505542AD74") { throw "SDK checksum mismatch" }
Expand-Archive webview.zip -DestinationPath sdk -Force
Copy-Item sdk/lib/net462/Microsoft.Web.WebView2.Core.dll,sdk/lib/net462/Microsoft.Web.WebView2.WinForms.dll,sdk/runtimes/win-x64/native/WebView2Loader.dll,sdk/LICENSE.txt,sdk/NOTICE.txt bin
Copy-Item package/LICENSE bin/Three-LICENSE.txt
python build.py
if ($LASTEXITCODE) {throw "Game build failed"}
python desktop.py
if ($LASTEXITCODE) {throw "Desktop build failed"}
& "$env:windir/Microsoft.NET/Framework64/v4.0.30319/csc.exe" /nologo /target:winexe /platform:x64 /win32icon:game.ico /resource:game.bin,game /out:bin/LangirtWorld.exe /r:bin/Microsoft.Web.WebView2.Core.dll /r:bin/Microsoft.Web.WebView2.WinForms.dll Metadata.cs Desktop.cs
if ($LASTEXITCODE) {throw "Compile failed"}
Copy-Item LICENSE bin/LangirtWorld-LICENSE.txt
