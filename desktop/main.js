/* Janela do Véu das Cinzas para computador */
const{app,BrowserWindow,ipcMain,powerSaveBlocker,shell}=require('electron'),path=require('path');
app.commandLine.appendSwitch('force_high_performance_gpu');app.commandLine.appendSwitch('autoplay-policy','no-user-gesture-required');
if(!app.requestSingleInstanceLock())app.quit();
let w;const cria=()=>{w=new BrowserWindow({width:1280,height:720,minWidth:900,minHeight:560,fullscreen:!process.env.VEU_JANELA,backgroundColor:'#0b0710',show:false,autoHideMenuBar:true,title:'Véu das Cinzas',icon:path.join(__dirname,'icone.png'),webPreferences:{preload:path.join(__dirname,'preload.js'),contextIsolation:true,nodeIntegration:false,sandbox:true,backgroundThrottling:true}});
 w.removeMenu();w.once('ready-to-show',()=>w.show());w.loadFile(path.join(__dirname,'jogo.html'));
 w.webContents.on('will-navigate',e=>e.preventDefault());w.webContents.setWindowOpenHandler(({url})=>{if(/^https:\/\//.test(url))shell.openExternal(url);return{action:'deny'}});
 w.webContents.on('before-input-event',(e,i)=>{if(i.type!=='keyDown')return;if(i.key==='F11'||i.alt&&i.key==='Enter'){w.setFullScreen(!w.isFullScreen());e.preventDefault()}if(i.control&&/^[rwRW+=\-0]$/.test(i.key))e.preventDefault()})};
app.whenReady().then(()=>{powerSaveBlocker.start('prevent-display-sleep');cria()});app.on('second-instance',()=>{if(w){if(w.isMinimized())w.restore();w.focus()}});app.on('window-all-closed',()=>app.quit());
ipcMain.on('sair',()=>app.quit());ipcMain.on('tela',()=>w&&w.setFullScreen(!w.isFullScreen()));
