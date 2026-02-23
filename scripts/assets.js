var gota = new Image();
gota.src = "sprites/GOTA.png"
var spriteHidrante = new Image();
spriteHidrante.src = "sprites/hidranteObject.png"
var rIcon = new Image();
rIcon.src = "sprites/Ricon.png"

function DesenharAssets(){
    // Desenhar HUD
    contexto.drawImage(gota, 83, 5, 60, 60)
    contexto.strokeStyle = 'black';
    contexto.strokeRect(140 , 22, 150, 20);
    contexto.fillStyle = "blue";
    contexto.fillRect(140, 22, 15*tanque, 20);


    // Desenhar Hidrante
    contexto.drawImage(spriteHidrante, hidrante.x, hidrante.y, hidrante.comprimento, hidrante.altura);

    // Desenhar botão de recarregar
    if (zone) contexto.drawImage(rIcon, hidrante.x + 20, hidrante.y - 40, 60, 60);
}