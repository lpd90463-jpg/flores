// Sincronizar las letras con la canción
var audio = document.querySelector("audio");
var lyrics = document.querySelector("#lyrics");

// Array de objetos que contiene cada línea y su tiempo de aparición en segundos
var lyricsData = [

{ text: "Qué bien te miras ahí siendo tú", time: 0 },
{ text: "Tú no te me alejes, no me dejes", time: 5 },
{ text: "Que el viento está muy frío", time: 9 },
{ text: "Y no traje suéter", time: 12 },
{ text: "Después de ti yo ya no quiero nada", time: 16 },
{ text: "Solo envejecer", time: 20 },
{ text: "Que nos separen los años y la muerte", time: 23 },
{ text: "Pero ya no queda nada", time: 27 },
{ text: "Solo el sentimiento de lo que un día fuimos", time: 30 },
{ text: "Atrás en el tiempo", time: 34 },
{ text: "Tú y yo aquí en mi cama", time: 37 },
{ text: "El día se pasa lento", time: 40 },
{ text: "Haciendo travesuras", time: 43 },
{ text: "Son noches de sexo", time: 46 },

{ text: "Voy a salir a buscarte", time: 49 },
{ text: "Me la paso borracho con unas bandidas", time: 53 },
{ text: "Y en el putero los martes", time: 58 },
{ text: "Los jueves ya ni me lastiman", time: 62 },
{ text: "Lo que me lastima baby es extrañarte", time: 66 },
{ text: "Ni la mota me pone contento", time: 71 },
{ text: "Lo que yo necesito mami es besarte", time: 75 },

{ text: "Piénsalo y hacemos el amor", time: 80 },
{ text: "Uno vuelve a donde fue feliz", time: 84 },
{ text: "Yo sé que lo nuestro terminó", time: 88 },
{ text: "Solo dame una noche pa' mí", time: 92 },

{ text: "Siento el cuerpo tenso", time: 98 },
{ text: "Cómo no te pienso", time: 101 },
{ text: "Si nomás te fuiste y me pongo a temblar", time: 104 },
{ text: "En el cenicero me encontré una chora", time: 109 },
{ text: "Que tenía todavía tu labial", time: 113 },

{ text: "Te lo juro mi niña que me acordé", time: 117 },
{ text: "Que ya no se puede pues algo se rompió", time: 121 },
{ text: "No existe solución", time: 126 },
{ text: "No hay cómo curarlo", time: 129 },
{ text: "Si nada te cambió nada podré hacer yo", time: 132 },

{ text: "Voy a salir a buscarte", time: 137 },
{ text: "Me la paso borracho con unas bandidas", time: 141 },
{ text: "Y en el putero los martes", time: 146 },
{ text: "Los jueves ya ni me lastiman", time: 150 },
{ text: "Lo que me lastima baby es extrañarte", time: 154 },
{ text: "Ni la mota me pone contento", time: 159 },
{ text: "Lo que yo necesito mami es besarte", time: 163 },

{ text: "Piénsalo y hacemos el amor", time: 167 },
{ text: "Uno vuelve a donde fue feliz", time: 171 },
{ text: "Yo sé que lo nuestro terminó", time: 175 },
{ text: "Solo dame una noche pa' mí", time: 179 }

];

// Animar las letras
function updateLyrics() {
  var time = Math.floor(audio.currentTime);
  var currentLine = lyricsData.find(
    (line) => time >= line.time && time < line.time + 6
  );

  if (currentLine) {

    var fadeInDuration = 0.1;
    var opacity = Math.min(1, (time - currentLine.time) / fadeInDuration);

    lyrics.style.opacity = opacity;
    lyrics.innerHTML = currentLine.text;

  } else {

    lyrics.style.opacity = 0;
    lyrics.innerHTML = "";

  }
}

setInterval(updateLyrics, 1000);




// ocultar después de 6 segundos
setTimeout(ocultarTitulo, 6000);