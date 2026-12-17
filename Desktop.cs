using System;
using System.Drawing;
using System.IO;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;
class GameWindow:Form {
 WebView2 web=new WebView2();
 FormWindowState old;
 bool full, test;
 [STAThread] static int Main(string[] args){
 Application.EnableVisualStyles();
 Application.Run(new GameWindow(args.Length>0 && args[0]=="--test"));
 return Environment.ExitCode;
 }
 GameWindow(bool testing){
 test=testing;Text="Langırt World";Icon=Icon.ExtractAssociatedIcon(Application.ExecutablePath);
 BackColor=Color.FromArgb(7,16,32);MinimumSize=new Size(720,420);
 StartPosition=FormStartPosition.CenterScreen;ClientSize=new Size(1100,650);
 web.Dock=DockStyle.Fill;Controls.Add(web);Shown+=Open;
 web.KeyDown+=(o,e)=>{if(e.KeyCode==Keys.F11){
 if(!full){old=WindowState;WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.None;WindowState=FormWindowState.Maximized;}
 else{WindowState=FormWindowState.Normal;FormBorderStyle=FormBorderStyle.Sizable;WindowState=old;}
 full=!full;e.Handled=true;}};
 }
 async void Open(object sender,EventArgs args){
 try{
 string dir=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData),"LangirtWorld",test?"Test":"Profile");
 var env=await CoreWebView2Environment.CreateAsync(null,dir);
 await web.EnsureCoreWebView2Async(env);
 var w=web.CoreWebView2;
 w.Settings.AreDefaultContextMenusEnabled=false;w.Settings.IsZoomControlEnabled=false;
 w.Settings.AreBrowserAcceleratorKeysEnabled=false;
 string home="https://langirt-world.invalid/";
 w.AddWebResourceRequestedFilter(home+"*",CoreWebView2WebResourceContext.All);
 w.WebResourceRequested+=(s,e)=>{
 if(e.Request.Uri==home)e.Response=env.CreateWebResourceResponse(typeof(GameWindow).Assembly.GetManifestResourceStream("game"),200,"OK","Content-Type: text/html; charset=utf-8\r\nCache-Control: no-store");
 else e.Response=env.CreateWebResourceResponse(null,404,"Missing","");
 };
 w.NavigationStarting+=(s,e)=>{if(e.Uri!=home)e.Cancel=true;};
 w.NavigationCompleted+=async(s,e)=>{
 web.Focus();
 if(test){var result=await w.ExecuteScriptAsync(@"(()=>{
 $('go').click();
 if(!running || !document.querySelector('canvas') || typeof keyboard!=='function')return false;
 P.recent=[];
 launch('free',1);
 for(let n=0;n<5;n++){delay=0;x=8.3;z=0;step(.001)}
 if(running || panel.hidden || P.recent[0]?.score!=='5 – 0')return false;
 panel.querySelectorAll('button')[1].click();
 if(!running || points.join()!=='0,0' || level!==1)return false;
 for(let i=0;i<11;i++){launch('free',3);points=[i%5,5];finish(1)}
 matchHistory();
 return panel.querySelectorAll('p').length===10 && JSON.parse(localStorage.lw2).recent.length===10
 })()");
 Environment.ExitCode=result=="true"?0:2;Close();}
 };
 w.Navigate(home);
 }catch(Exception ex){Environment.ExitCode=1;if(!test)MessageBox.Show("Microsoft Edge WebView2 Runtime gereklidir. "+ex.Message,Text);Close();}
 }
}
