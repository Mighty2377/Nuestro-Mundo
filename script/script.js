window.onload = function(){


let progreso = document.getElementById("progreso");

let texto = document.getElementById("textoCarga");

let porcentaje = 0;



let carga = setInterval(()=>{


porcentaje += 10;


if(progreso){

progreso.style.width = porcentaje + "%";

}



if(texto && porcentaje == 30){

texto.innerHTML=" Generando recuerdos...";

}



if(texto && porcentaje == 70){

texto.innerHTML=" Preparando aventura...";

}



if(porcentaje >= 100){


clearInterval(carga);



let pantallaCarga = document.getElementById("carga");

let mundo = document.querySelector(".mundo");


if(pantallaCarga){

pantallaCarga.style.display="none";

}


if(mundo){

mundo.style.display="flex";

}



}


},300);


};






function entrar(){


let musica = document.getElementById("musicaFondo");


if(musica){

musica.volume = 0.4;

musica.play();

}



let titulo = document.querySelector(".titulo");


if(titulo){

titulo.innerHTML = `

<h1> Mundo creado</h1>

<p>
Nuestra aventura está lista 
</p>

`;

}


}







function entrarCasa(){


let musica = document.getElementById("musicaFondo");


if(musica){

musica.volume = 0.15;

}



document.querySelector(".mundo").innerHTML = `


<div class="habitacion">


<h1> Nuestra casita </h1>


<p>
Nuestro lugar especial 
</p>



<div class="objetos">



<div class="objeto" onclick="abrirLibro()">

<img src="img/libro1.webp">

<p>Carta</p>

</div>




<div class="objeto" onclick="verFotos()">

<img src="img/objetos/cuadro.jpg">

<p>Recuerdos</p>

</div>




<div class="objeto" onclick="musica()">

<img src="img/objetos/jukebox.png.png">

<p>Música</p>

</div>




<div class="objeto" onclick="abrirCofre()">

<img src="img/objetos/cofre.png.png">

<p>Cofre</p>

</div>



</div>



<button onclick="salirCasa()">

Volver 

</button>


</div>


`;

}








function salirCasa(){

location.reload();

}








function verFotos(){


document.querySelector(".habitacion").innerHTML = `


<div class="pantallaRecuerdos">


<h1> Nuestros recuerdos </h1>



<div class="galeria deslizable">



<img onclick="abrirFoto('foto1.jpeg','Nuestra primera fotito juntos, nunca nos ibamos a imaginar lo que nos esperaria en el futuro ')" 
src="img/fotos/foto1.jpeg">



<img onclick="abrirFoto('foto2.jpeg','Una de mis fotos favoritas, me encanta como te ves de preciosa y me hace sentir mucha nostalgia ')" 
src="img/fotos/foto2.jpeg">



<img onclick="abrirFoto('foto3.jpeg','Esta foto representa uno de los mejores dias de mi vida, estaba tan feliz ese dia que hasta te propuse matrimonio. Por cierto, esa propuesta sigue en pié, amor de mi vida')" 
src="img/fotos/foto3.jpeg">



<img onclick="abrirFoto('foto4.jpeg','Esta foto tambien es muy especial, ya que era nuestro primer viajecito que haciamos, me sentía muy contento de poder viajar juntitos y disfrutar muchisimo de tu compañia y la de Teddy.')" 
src="img/fotos/foto4.jpeg">



<img onclick="abrirFoto('foto5.jpeg','Esta foto es muy, pero muy especial e importante ya que después pude conocer a tu familia y ganarme el cariño de ellos. Cosa que hasta el día de hoy me hace muy feliz y me siento muy afortunado..')" 
src="img/fotos/foto5.jpeg">



<img onclick="abrirFoto('foto6.jpeg','Es una foto ramdom, pero me gusta mucho ya que contigo puedo hacer muchisimas cosas y nunca aburrirme porque siempre tenemos algo por hacer, me encanta pasar tiempo contigo. ')" 
src="img/fotos/foto6.jpeg">



<img onclick="abrirFoto('foto7.jpeg','Nuestro primer año nuevo juntos, estaba tan feliz de poder pasar un año nuevo contigo, aunque esa noche discutimos porque no te ayudé con el parlante JAAJAJ. ')" 
src="img/fotos/foto7.jpeg">



<img onclick="abrirFoto('foto8.jpeg','Peleados, y hasta terminados pero durmiendo juntos, esta foto me encanta y te preguntarás ¿Por qué?, no lo se pero me encanta. ')" 
src="img/fotos/foto8.jpeg">



<img onclick="abrirFoto('foto9.jpeg','Conocí lugares que jamás pensé que conocería, y lo hice a tu lado, fue lo mejor del mundoo. Esa foto me fascina. ')" 
src="img/fotos/foto9.jpeg">



<img onclick="abrirFoto('foto10.jpeg','Nuestro ultimo diciembre juntos, quiero seguir pasando todos los diciembres que la vida me permita a tu lado, recibir cada año abrazado a ti y hacer muchos planes contigooo.')" 
src="img/fotos/foto10.jpeg">



</div>




<button onclick="entrarCasa()">

Volver 

</button>


</div>


`;

}







function abrirFoto(imagen, texto){


document.querySelector(".habitacion").innerHTML = `


<div class="pantallaRecuerdos">



<h1> Recuerdo </h1>



<img class="imagenRecuerdo" src="img/fotos/${imagen}">



<p class="descripcion">

${texto}

</p>




<button onclick="verFotos()">

Volver 

</button>



</div>


`;

}






function abrirLibro(){


document.querySelector(".habitacion").innerHTML = `


<div class="libro">


<div class="portada" onclick="abrirCarta()">




<h2>

Nuestro libro

</h2>


<p>

Toca para abrir 

</p>


</div>



<div class="pagina">


<h1> Para ti </h1>


<p class="textoCarta">




</p>


</div>


</div>




<button onclick="entrarCasa()">

Volver 

</button>


`;

}

function abrirCarta(){


document.querySelector(".libro").classList.add("abierto");



let texto = document.querySelector(".textoCarta");

let mensaje = 
"Hoy es un dia muy especial, y esto no lo digo solo por decirlo, es el dia mas especial de toda nuestra relación, hoy cumplimos 3 años, donde me he dado cuenta y me aseguro cada vez mas de que tu eres lo que quiero para mi el resto de mi vida, para mi es muy valioso y me siento tan afortunado de poder verte cada vez que me levanto y convencerme aún mas de que lo eres todo para mi, yo ya no veo una vida sin ti, y ni me atrevo a imaginarla porque no quiero que pase nunca, quiero estar contigo cada día y seguir compartiendo cada segundo de mi existencia contigo mi amor. Eres una mujer preciosa, cada vez me enamoras mas y aun me haces sentir esos nervios cuando te voy a ver, me alegra mucho poder compartir contigo todo este tiempo y me llena de felicidad saber que tu me amas y que siempre podré contar contigo mi amor, tu me haces compañía cuando mas lo necesito, me consuelas si me siento mal, me comprendes mejor que nadie, y me haces el hombre mas feliz del universo con tus besos, tus caricias, tu risa toda hermosa, tu belleza indescriptible y tu amor incondicional. Tu me llenas de un orgullo que no me cabe en el corazón, orgulloso de la mujer que eres y quieres ser, orgulloso de los planes que tienes contigo, orgulloso de que seas una mujer que se para duro con el que sea con tal de defender sus ideales, y orgulloso de la niña que creció y ahora es una mujer que está construyendo sus ideales futuro, ladrillo a ladrillo y quiero seguir estando presente cuando hayas completado tus metas. Quiero cumplir mil años a tu lado, hasta que el cuerpo no me de mas y mis ojos se cierren después de haber mirado por ultima vez a la mujer que fue el amor de mi vida, te amo con todos mis sentidos, te amo con toda mi fuerza, te amo con el corazón, y las dos cabezas, te amo con toda mi alma, mi bochaquita. Espero mucho que te este gustando esto, créeme que lo hice con todo el amor del mundo. Feliz tercer aniversario. De corazón: Migue";

texto.innerHTML="";


let i = 0;


let escribir = setInterval(()=>{


texto.innerHTML += mensaje[i];


i++;


if(i >= mensaje.length){

clearInterval(escribir);

}


},40);


}

function musica(){


document.querySelector(".habitacion").innerHTML = `


<h1>🎵 Jukebox 🎵</h1>


<div class="listaMusica">



<div class="cancion" onclick="reproducirCancion('musica.mp3.mp3')">

<img src="img/discos/disco1.webp">

<p>Like Do You - Joji</p>

</div>



<div class="cancion" onclick="reproducirCancion('cancion1.mp3')">

<img src="img/discos/disco2.webp">

<p>El Libro De La Vida - Te Amo Y Más</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion2.mp3')">

<img src="img/discos/disco3.webp">

<p>Café Tacvba - Eres</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion3.mp3')">

<img src="img/discos/disco4.png">

<p>Jósean Log - Beso</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion4.mp3')">

<img src="img/discos/disco5.webp">

<p>Juanes - Es Por Ti</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion5.mp3')">

<img src="img/discos/disco6.png">

<p>Miranda! - Perfecta</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion6.mp3')">

<img src="img/discos/disco7.webp">

<p>Kevin Kaarl - Si Supieras</p>

</div>




<div class="cancion" onclick="reproducirCancion('cancion7.mp3')">

<img src="img/discos/disco8.png">

<p>Siddhartha - Ser Parte</p>

</div>



</div>




<button onclick="entrarCasa()">

Volver 🏡

</button>


`;

}




function reproducirCancion(cancion){


let musica = document.getElementById("musicaFondo");


musica.src = "audio/" + cancion;


musica.play();


}


function reproducirCancion(cancion){


let musica = document.getElementById("musicaFondo");


musica.src = "audio/" + cancion;


musica.play();


}





function abrirCofre(){

    document.querySelector(".habitacion").innerHTML = `

    <div class="cofreVentana">

        <h1>Cofre de recuerdos</h1>

        <div class="itemsCofre">

            <div class="itemRecuerdo" onclick="abrirAventura()">
                <img src="img/items/pico.webp">
                <p>Aventura</p>
            </div>

            <div class="itemRecuerdo" onclick="abrirLibro()">
                <img src="img/items/libro.png">
                <p>Carta</p>
            </div>

            <div class="itemRecuerdo" onclick="verFotos()">
                <img src="img/items/flor.png">
                <p>Recuerdos</p>
            </div>

            

        </div>

        <button onclick="entrarCasa()">
            Volver
        </button>

    </div>

    `;

}




function mostrarRecuerdo(texto){


alert(texto);


}
function abrirAventura() {

    document.querySelector(".habitacion").innerHTML = `

    <div class="pantallaAventura">

        <h1>Nuestras Aventuras</h1>

        <div class="opcionesMapa">

            <div class="opcionMapa" onclick="verMapa1()">
                <img src="img/mapa.jpeg">
                <p>Mapa 1</p>
            </div>

            <div class="opcionMapa" onclick="verMapa2()">
                <img src="img/mapa2.jpeg">
                <p>Mapa 2</p>
            </div>

        </div>

        <button onclick="entrarCasa()">
            Volver
        </button>

    </div>

    `;

}
function verMapa1(){

    document.querySelector(".habitacion").innerHTML = `

    <div class="pantallaAventura">

        <h1>Mapa 1</h1>

        <img class="mapaAventura" src="img/mapa.jpeg">

        <button onclick="abrirAventura()">
            Volver a los mapas
        </button>

    </div>

    `;

}


function verMapa2(){

    document.querySelector(".habitacion").innerHTML = `

    <div class="pantallaAventura">

        <h1>Mapa 2</h1>

        <img class="mapaAventura" src="img/mapa2.jpeg">

        <button onclick="abrirAventura()">
            Volver a los mapas
        </button>

    </div>

    `;

}
function salirDelMundo(){

    document.body.innerHTML = `

    <div id="carga">

        <h1>Saliendo del mundo...</h1>

        <p id="textoSalida">
            Guardando progreso...
        </p>

        <div class="barra">
            <div id="progresoSalida"></div>
        </div>

    </div>

    `;

    let progreso = 0;

    let barra = document.getElementById("progresoSalida");

    let texto = document.getElementById("textoSalida");

    let intervalo = setInterval(() => {

        progreso++;

        barra.style.width = progreso + "%";

        if(progreso == 30){
            texto.innerHTML = "Guardando recuerdos...";
        }

        if(progreso == 60){
            texto.innerHTML = "Gracias por unirte a esta gran aventura.";
        }

        if(progreso == 90){
            texto.innerHTML = "Aquí va el mensaje que tú quieras escribir.";
        }

        if(progreso >= 100){

            clearInterval(intervalo);

            setTimeout(() => {

                document.body.innerHTML = `

<div class="pantallaFinal">

    <div class="petalosFinal">

        <img class="petaloFinal" src="img/petalo.png" style="left:5%;animation-duration:8s;">
        <img class="petaloFinal" src="img/petalo.png" style="left:18%;animation-duration:10s;">
        <img class="petaloFinal" src="img/petalo.png" style="left:32%;animation-duration:9s;">
        <img class="petaloFinal" src="img/petalo.png" style="left:50%;animation-duration:11s;">
        <img class="petaloFinal" src="img/petalo.png" style="left:70%;animation-duration:7s;">
        <img class="petaloFinal" src="img/petalo.png" style="left:90%;animation-duration:10s;">

    </div>

    <h1>Gracias por todo</h1>

    <p>
        Le doy gracias a la vida por haberte conocido, no se que hubiese sido de mi sin la persona tan maravillosa que eres, agradezco a Dios por darme cada día de vida contigo, las cosas no fueron como me las imaginé, resultaron ser muchisimo mejor de lo que me esperaba, estoy muy enamorado de ti y estos tres años me has llenado de vida y alegria, soy tan feliz de poder estar contigo y verte sonreir cada día, tambien espero poder seguirlo haciendo hasta el fin de mi vida porque quiero estar contigo toda mi existencia, tu me complementas y no sabes todas las cosas que haría por ti, por verte sonreír y verte feliz, perdoname por todo lo malo y gracias por todo lo bueno, te amo con toda mi alma y espero que podamos seguir compartiendo muchisimos años juntos, gracias por ser parte de esta gran aventura que es la vida, gracias por ser mi compañera y mi amiga, gracias por ser mi todo, te amo Nicole, nunca olvides eso.
    </p>

</div>

`;

            },1000);

        }

    },50);

}