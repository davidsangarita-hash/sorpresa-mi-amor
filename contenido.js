/* ============================================================
   ✏️ SOLO EDITAS ESTE ARCHIVO (textos, fotos y ajustes)
   ============================================================ */
const CONFIG = {
  nombre: "Mi amor",            // el nombre de ella
  de: "Tu nombre",              // tu nombre (sale en los cupones)
  titulo: "Nuestro calendario de adviento",
  subtitulo: "24 días, 24 sorpresas. Abre una cada día.",
  pie: "Hecho con amor para ti ♥",
  // true = TODO desbloqueado, sin fechas ni esperas (SOLO para probarlo). Cámbialo a false antes de subirlo.
  modoPrueba: false,
  // Fecha en que se abre la puerta 1 (formato AAAA-MM-DD). La puerta 2 se abre al día siguiente, etc.
  fechaInicio: "2026-12-01",
  // Cómo se desbloquean las puertas:
  //  "fecha" = cada puerta se abre a partir de su fecha (si se le pasó un día, puede abrir las atrasadas)
  //  "24h"   = una puerta cada 24 horas desde la última que abrió, sin importar la fecha
  //  "ambos" = tiene que haber llegado la fecha Y haber pasado 24 horas desde la última
  desbloqueo: "fecha",
  // false = ella elige cualquier puerta ya desbloqueada. true = solo la siguiente en orden (1, 2, 3…)
  ordenSecuencial: false,
  horasEntreApertura: 24
};

/* Tipos: "foto", "cupon" o "mensaje".
   FOTO:    img = ruta de la foto (carpeta "fotos"), texto = frase de la polaroid
   CUPON:   titulo + texto
   MENSAJE: titulo + texto                                              */
const DIAS = {
  1:{tipo:"foto",   img:"fotos/1.jpg",  texto:"Nuestra historia de amor siempre sera nuestro mejor regalo ♥"},
  2:{tipo:"cupon",  titulo:"Una cena todo pago", texto:"Elige el restaurante y yo pago. Tú solo llegas con hambre."},
  3:{tipo:"mensaje",titulo:"Algo que me encanta de ti", texto:"Tu forma de ser y la forma en la que me enamoras cada dia."},
  4:{tipo:"foto",   img:"fotos/4.jpg",  texto:"Un día dulce, como tú"},
  5:{tipo:"cupon",  titulo:"Masaje de 20 minutos", texto:"Válido en cualquier momento, sin excusas y sin cronómetro."},
  6:{tipo:"foto",   img:"fotos/6.jpg",  texto:"Mi lugar favorito es a tu lado"},
  7:{tipo:"mensaje",titulo:"Un recuerdo", texto:"Recuerdo todos los dias en los que peleamos por ver quien se ama mas mientras hacemos vemos videitos."},
  8:{tipo:"cupon",  titulo:"Noche de película", texto:"Tú eliges la película, yo pongo las palomitas y las cobijas."},
  9:{tipo:"foto",   img:"fotos/9.jpg",  texto:"14/02/2026, nuestro San Valentín"},
  10:{tipo:"mensaje",titulo:"Gracias por…", texto:"Gracias por ser la mejor novia del mundo."},
  11:{tipo:"cupon", titulo:"Picnic", texto:"Picnic con tus cosas favoritas juegos y mucho amor."},
  12:{tipo:"foto",  img:"fotos/12.jpg", texto:"Tu cumpleaños y mi mejor beso"},
  13:{tipo:"mensaje",titulo:"Mi plan contigo", texto:"Conocer el mundo a tu lado y tener una linda familia contigo."},
  14:{tipo:"cupon", titulo:"Día sin pelear por la música", texto:"Tú pones la playlist todo el día. Yo no digo nada."},
  15:{tipo:"foto",  img:"fotos/15.jpg", texto:"Mi plan favorito siempre eres tú"},
  16:{tipo:"mensaje",titulo:"Lo que me hace reír de ti", texto:"Tu forma de ser cuando eres consentida cuando me hablas como une bebe chitita."},
  17:{tipo:"cupon", titulo:"Un antojo cumplido", texto:"Dime qué se te antoja y voy por ello."},
  18:{tipo:"foto",  img:"fotos/18.jpg", texto:"Orgulloso de ti, mi azafata favorita ✈"},
  19:{tipo:"mensaje",titulo:"Una promesa", texto:"Te prometo ser el mejor novio del mundo y mejorar cada dia mas para siempre estar juntos."},
  20:{tipo:"cupon", titulo:"Tarde de planes de ella", texto:"Tú mandas toda la tarde. Yo solo te sigo."},
  21:{tipo:"foto",  img:"fotos/21.jpg", texto:"Por si me extrañas ♥"},
  22:{tipo:"mensaje",titulo:"Si pudiera pedir un deseo", texto:"Casarnos y tener 2 hijos con nuestro zoologico."},
  23:{tipo:"cupon", titulo:"Un abrazo de 1 minuto", texto:"Largo, sin soltar, canjeable las veces que quieras."},
  24:{tipo:"foto",  img:"fotos/24.jpg", texto:"Feliz Navidad, mi amor. Te amo ♥"}
};
