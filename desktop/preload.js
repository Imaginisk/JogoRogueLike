const{contextBridge,ipcRenderer}=require('electron');
contextBridge.exposeInMainWorld('veuApp',{sair:()=>ipcRenderer.send('sair'),tela:()=>ipcRenderer.send('tela')});
