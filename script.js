let player={};
let enemy={vida:120,mana:50,atk:18,def:10};

const magias=["Fogo","Água","Vento","Terra","Raio","Vácuo","Plasma","Gelo","Sombra","Luz"];

function startGame(){
  const name=document.getElementById('player-name').value||"Herói";
  const pClass=document.getElementById('player-class').value;
  const element=document.getElementById('player-element').value;

  let vida=100, mana=50, atk=20, def=10;
  if(pClass==="Tank"){vida=180;def=15;atk=12;}
  if(pClass==="Healer"){vida=100;mana=100;atk=10;}
  if(pClass==="Warrior"){vida=130;atk=25;def=8;}
  if(pClass==="Mage"){vida=90;mana=120;atk=15;def=5;}

  player={nome:name,classe:pClass,elemento:element,vida,mana,atk,def};

  document.getElementById('create-screen').style.display='none';
  document.getElementById('game-screen').style.display='block';

  atualizarStatus();
  logBatalha(`Personagem ${name} criado! Classe: ${pClass}, Elemento: ${element}`);
}

function atualizarStatus(){
  document.getElementById('player-status').innerText=
    `${player.nome} - Vida: ${player.vida} | Mana: ${player.mana}`;
  document.getElementById('enemy-status').innerText=
    `Inimigo - Vida: ${enemy.vida} | Mana: ${enemy.mana}`;

  document.getElementById('player-vida').style.width = player.vida+'%';
  document.getElementById('player-mana').style.width = player.mana+'%';
  document.getElementById('enemy-vida').style.width = enemy.vida+'%';
  document.getElementById('enemy-mana').style.width = enemy.mana+'%';
}

function logBatalha(text){
  const logDiv=document.getElementById('log-batalha');
  const p=document.createElement('p');
  p.textContent=text;
  logDiv.appendChild(p);
  logDiv.scrollTop=logDiv.scrollHeight;
}

function acao(acao){
  const magiaEscolhida=magias[Math.floor(Math.random()*magias.length)];

  if(acao==='atacar'){
    let dano=Math.max(0,player.atk-enemy.def);
    enemy.vida-=dano;
    logBatalha(`${player.nome} atacou e causou ${dano} de dano!`);
  }
  if(acao==='magia'){
    if(player.mana>=15){
      player.mana-=15;
      let dano=player.atk+Math.floor(Math.random()*20);
      enemy.vida-=dano;
      logBatalha(`${player.nome} lançou magia ${magiaEscolhida} e causou ${dano} de dano!`);
    } else logBatalha("Mana insuficiente!");
  }
  if(acao==='curar'){
    if(player.mana>=15){
      player.mana-=15;
      let cura=30;
      player.vida+=cura;
      if(player.vida>100) player.vida=100;
      logBatalha(`${player.nome} curou ${cura} de vida!`);
    } else logBatalha("Mana insuficiente!");
  }
  if(acao==='defender'){
    player.def+=5;
    logBatalha(`${player.nome} se defendeu! (+5 DEF)`);
  }

  if(enemy.vida>0){
    let acaoEnemy=Math.random()<0.7?'atacar':'magia';
    const magiaInimigo=magias[Math.floor(Math.random()*magias.length)];
    if(acaoEnemy==='atacar'){
      let dano=Math.max(0,enemy.atk-player.def);
      player.vida-=dano;
      logBatalha(`Inimigo atacou e causou ${dano} de dano!`);
    } else if(enemy.mana>=15){
      enemy.mana-=15;
      let dano=enemy.atk+Math.floor(Math.random()*15);
      player.vida-=dano;
      logBatalha(`Inimigo lançou magia ${magiaInimigo} e causou ${dano} de dano!`);
    }
  }

  atualizarStatus();
  if(player.vida<=0) logBatalha("💀 Você perdeu!");
  if(enemy.vida<=0) logBatalha("🏆 Você venceu!");
}
