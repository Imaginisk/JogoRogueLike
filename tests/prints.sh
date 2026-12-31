#!/bin/bash
# prints reais usados no acompanhamento (saem em docs/prints)
cd "$(dirname "$0")/.."
export OUT=docs/prints
CLR="mEnd.uniforms.hurt.value=0;NUM.forEach(n=>{n.t=9;n.e.style.display='none'});"
P0="\$('#toast').innerHTML='';banE.style.display='none';SIM(2);"
KO="for(const e of En)if(!e.wait){cancelAct(e);scene.remove(e.rig.g);e.gone=1}En=En.filter(e=>e.wait);for(const f of FX)f.e();FX.length=0;fxG.clear();"
python3 tests/shot.py --size 1600x900 \
"01_abertura=SIM(60)" \
"02_personagem=toPick();drawPick('paladino');SIM(60)" \
"03_exploracao=pr='humano';newRun('ranger','humano');P.eq.arma=mkItem({slot:'arma',type:'adaga',rar:0,first:1});recompute();equipLook();UI.close();$P0 $KO P.x=-2.2;P.z=6.2;P.yaw=ISO.yaw;snapCam();for(let i=0;i<30;i++){IN.y=1;IN.x=-.2;SIM(1)}IN.x=IN.y=0;ren.info.autoReset=false;ren.info.reset();renderAll();return JSON.stringify(ren.info.render)" \
"04_combate=newRun('guerreiro','humano');P.eq.arma=mkItem({slot:'arma',type:'espada',rar:0,first:1});recompute();equipLook();UI.close();$P0 P.hpM=9999;P.hp=9999;P.x=-1.6;P.z=1;snapCam();En.filter(e=>!e.wait).forEach((e,i)=>{e.x=-3.4+i*1.8;e.z=-1.4-i*.3;e.st='chase';e.cd=.1+i*.5});P.yaw=PI+.2;SIM(38);$CLR attack(0);SIM(13);mEnd.uniforms.hurt.value=0;P.hpM=136;P.hp=101" \
"05_defesa=P.hpM=9999;P.hp=9999;P.st='free';SIM(26);P.sta=P.stM;IN.guard=1;SIM(20);const e5=En.filter(e=>alive(e)&&!e.wait)[0];e5.x=P.x+Math.sin(P.yaw)*1.7;e5.z=P.z+Math.cos(P.yaw)*1.7;e5.yaw=Math.atan2(P.x-e5.x,P.z-e5.z);P.inv=0;P.gT=-9;SIM(1);$CLR hurtP(10,e5);SIM(3);mEnd.uniforms.hurt.value=0;P.hpM=136;P.hp=101" \
"06_segunda_leva=IN.guard=0;$KO P.hpM=9999;P.hp=9999;P.st='free';W.gate.o=1;W.gate.y=2.6;W.gate.m.position.y=2.6;SL.w=9;P.x=-5.6;P.z=1.6;P.yaw=-PI/2;snapCam();const a6=spawnV('saq',-8.6,.9,{st:'chase',yaw:1.6}),b6=spawnV('aco',-10,1.6,{st:'chase',yaw:1.6}),c6=spawnV('ara',-6.9,3.4,{st:'chase',yaw:2}),d6=spawnV('ara',-7.2,-1,{st:'chase',yaw:1});for(const e of [a6,b6,c6,d6])e.cd=.25;SIM(42);$CLR P.hpM=136;P.hp=118" \
"07_chefe=$KO P.hpM=9999;P.hp=9999;SL={w:3,r:1,t:3};P.x=.8;P.z=-1.2;P.st='free';P.yaw=PI;SIM(3);const b=G.boss;b.x=-.6;b.z=-4.4;b.cd=9;SIM(110);b.x=-.4;b.z=-4.2;startAct(b,'bSlam');for(let i=0;i<48;i++){P.x=1.6;P.z=-1;P.hp=9999;SIM(1)}$CLR P.hpM=136;P.hp=92" \
"08_passagem_secreta=$KO G.boss=null;for(const e of En)scene.remove(e.rig.g);En=[];SL.w=5;W.sec.hp=0;worldG.remove(W.sec.m);W.found=1;P.x=-9.2;P.z=6.4;P.yaw=-PI/2;P.st='free';snapCam();G.dist=14;ccd=14;\$('#toast').innerHTML='';banE.style.display='none';for(let i=0;i<46;i++){const a=-PI/2,f=[Math.sin(G.yaw),Math.cos(G.yaw)],dx=-1,dz=0;IN.y=dx*f[0]+dz*f[1];IN.x=-dx*f[1]+dz*f[0];SIM(1)}IN.x=IN.y=0;$CLR" 2>&1 | grep -v "proxy\|accounts\|Allowed\|If a host\|Use the"
