// Contenido original de Impulsa. Todo el texto es propio.

export type AreaId = 'mente' | 'dinero' | 'emociones' | 'proposito';

export interface Area {
  id: AreaId;
  nombre: string;
  emoji: string;
  color: string;
  descripcion: string;
}

export const AREAS: Area[] = [
  { id: 'mente', nombre: 'Mente', emoji: '🧠', color: '#7c9cff', descripcion: 'Cómo piensas y por qué crees lo que crees.' },
  { id: 'dinero', nombre: 'Dinero', emoji: '💰', color: '#f5b942', descripcion: 'Tu relación con el valor, la abundancia y el riesgo.' },
  { id: 'emociones', nombre: 'Emociones', emoji: '🌊', color: '#4fd1c5', descripcion: 'Sentir sin ahogarte y entender lo que sientes.' },
  { id: 'proposito', nombre: 'Propósito', emoji: '🧭', color: '#f687b3', descripcion: 'Hacia dónde vas y para qué.' },
];

// ---------- Niveles (metáfora: el ascenso) ----------
export interface Nivel {
  n: number;
  nombre: string;
  xp: number; // XP mínimo para alcanzarlo
  frase: string;
}

export const NIVELES: Nivel[] = [
  { n: 1, nombre: 'Base', xp: 0, frase: 'Todo ascenso empieza por darte cuenta de dónde estás.' },
  { n: 2, nombre: 'Sendero', xp: 100, frase: 'Ya elegiste caminar. Eso ya te separa de la inercia.' },
  { n: 3, nombre: 'Ladera', xp: 300, frase: 'Cuesta arriba se ven cosas que en el llano no.' },
  { n: 4, nombre: 'Refugio', xp: 650, frase: 'Aprendiste a descansar sin abandonar.' },
  { n: 5, nombre: 'Cresta', xp: 1100, frase: 'Ves tus patrones antes de que te arrastren.' },
  { n: 6, nombre: 'Cumbre', xp: 1800, frase: 'La vista cambia cuando cambias tú.' },
  { n: 7, nombre: 'Horizonte', xp: 2800, frase: 'Ya no subes para llegar: subes porque eres así.' },
];

export const XP = {
  reto: 30,
  mision: 15,
  dilemaRonda: 40,
  leccion: 25,
  diario: 20,
  publicar: 10,
  impulsar: 2,
};

// ---------- Reto mental diario: creencias para cuestionar ----------
export interface Creencia {
  area: AreaId;
  creencia: string;
  nuevaMirada: string;
  pregunta: string;
}

export const CREENCIAS: Creencia[] = [
  { area: 'dinero', creencia: 'El dinero cambia a las personas.', nuevaMirada: 'El dinero amplifica lo que ya eras. Si te da miedo, quizá temes lo que verías en ti.', pregunta: '¿Qué harías distinto si tuvieras el doble de ingresos? ¿Eso te gusta o te asusta?' },
  { area: 'mente', creencia: 'Si lo pienso mucho, tomaré mejor la decisión.', nuevaMirada: 'Pensar de más suele ser miedo disfrazado de prudencia. La claridad viene de actuar y corregir.', pregunta: '¿Qué decisión llevas semanas “analizando”? ¿Cuál sería el paso más pequeño hoy?' },
  { area: 'emociones', creencia: 'Llorar es de débiles.', nuevaMirada: 'Llorar es el cuerpo procesando lo que la mente no alcanza. Reprimirlo cuesta más energía que sentirlo.', pregunta: '¿Qué emoción te enseñaron a esconder de niño? ¿Quién te lo enseñó?' },
  { area: 'proposito', creencia: 'Tengo que encontrar mi pasión antes de empezar.', nuevaMirada: 'La pasión casi nunca se encuentra: se construye haciendo algo el tiempo suficiente para volverte bueno.', pregunta: '¿Qué harías aunque no te pagaran durante un mes?' },
  { area: 'dinero', creencia: 'Hablar de dinero es de mala educación.', nuevaMirada: 'El silencio sobre el dinero solo beneficia a quien ya sabe negociar.', pregunta: '¿Sabes cuánto gana alguien que hace lo mismo que tú? ¿Por qué no?' },
  { area: 'mente', creencia: 'Yo soy así y no puedo cambiar.', nuevaMirada: 'Eres así porque lo has repetido. Lo que se repite se puede re-entrenar.', pregunta: '¿Qué rasgo tuyo das por fijo? ¿Cuándo fue la última vez que no actuaste así?' },
  { area: 'emociones', creencia: 'Si me enojo, pierdo el control.', nuevaMirada: 'El enojo es información: señala un límite cruzado. Lo que pierde el control es reprimirlo hasta explotar.', pregunta: '¿Qué límite tuyo fue cruzado la última vez que te enojaste?' },
  { area: 'proposito', creencia: 'Ya es demasiado tarde para mí.', nuevaMirada: 'Dentro de cinco años tendrás la misma edad hagas o no hagas el cambio.', pregunta: '¿Qué empezarías hoy si supieras que tienes 30 años más por delante?' },
  { area: 'dinero', creencia: 'Para ganar más tengo que trabajar más horas.', nuevaMirada: 'El ingreso crece con el valor y el alcance, no con el cansancio.', pregunta: '¿Qué parte de tu trabajo genera el 80% del valor?' },
  { area: 'mente', creencia: 'Lo que piensan los demás de mí importa mucho.', nuevaMirada: 'La mayoría está demasiado ocupada pensando en sí misma para pensar en ti.', pregunta: '¿A quién intentas impresionar sin que lo sepa?' },
  { area: 'emociones', creencia: 'Necesito que me entiendan para estar bien.', nuevaMirada: 'Entenderte a ti es suficiente para sostenerte. Ser comprendido es un regalo, no un requisito.', pregunta: '¿Qué parte de ti esperas que otros validen?' },
  { area: 'proposito', creencia: 'El éxito es llegar a una meta.', nuevaMirada: 'Las metas se alcanzan y desaparecen. Lo que queda es la persona en la que te convertiste para alcanzarlas.', pregunta: '¿En quién te estás convirtiendo con tu rutina actual?' },
  { area: 'dinero', creencia: 'Los ricos son egoístas.', nuevaMirada: 'Si crees eso, una parte de ti evitará la riqueza para no volverse “malo”.', pregunta: '¿Qué juicio tienes sobre quien gana mucho dinero? ¿De dónde salió?' },
  { area: 'mente', creencia: 'Equivocarme es fracasar.', nuevaMirada: 'Equivocarte es pagar la matrícula de algo que ya no tendrás que aprender.', pregunta: '¿Cuál fue el error que más te enseñó?' },
  { area: 'emociones', creencia: 'Si pongo límites, me van a dejar.', nuevaMirada: 'Quien se va por un límite sano no se iba a quedar por quién eres, sino por lo que le dabas.', pregunta: '¿Qué “sí” dijiste esta semana que era un “no”?' },
  { area: 'proposito', creencia: 'Necesito motivación para empezar.', nuevaMirada: 'La motivación aparece después de empezar, no antes. La acción es la chispa.', pregunta: '¿Qué tarea de dos minutos podrías hacer ahora mismo?' },
  { area: 'dinero', creencia: 'Ahorrar es suficiente para estar seguro.', nuevaMirada: 'La seguridad real viene de tu capacidad de generar valor, no solo de guardar.', pregunta: '¿Qué habilidad tuya podría generar ingresos si mañana perdieras tu empleo?' },
  { area: 'mente', creencia: 'Tengo que ser productivo todo el tiempo.', nuevaMirada: 'El descanso no es la pausa del trabajo: es parte del trabajo.', pregunta: '¿Cuándo descansaste sin sentir culpa por última vez?' },
  { area: 'emociones', creencia: 'Estar solo es estar triste.', nuevaMirada: 'La soledad elegida es el lugar donde te escuchas sin interferencia.', pregunta: '¿Qué descubres de ti cuando nadie te ve?' },
  { area: 'proposito', creencia: 'Tengo que tener todo claro antes de moverme.', nuevaMirada: 'La claridad es consecuencia del movimiento. Nadie ve el camino completo desde el inicio.', pregunta: '¿Cuál es el siguiente paso visible, aunque no veas el resto?' },
  { area: 'mente', creencia: 'Si fuera bueno, no me costaría.', nuevaMirada: 'Que algo cueste no significa que no sea para ti; significa que estás creciendo.', pregunta: '¿Qué abandonaste porque “te costaba demasiado”?' },
];

// ---------- Misiones diarias ----------
export interface Mision {
  id: string;
  texto: string;
  area: AreaId;
}

export const MISIONES: Mision[] = [
  { id: 'm1', area: 'mente', texto: 'Escribe tres pensamientos que repites sin darte cuenta.' },
  { id: 'm2', area: 'emociones', texto: 'Nombra en voz alta la emoción que sientes ahora.' },
  { id: 'm3', area: 'dinero', texto: 'Revisa en qué gastaste ayer. Sin juzgar, solo observa.' },
  { id: 'm4', area: 'proposito', texto: 'Escribe una frase sobre la persona que quieres ser en un año.' },
  { id: 'm5', area: 'emociones', texto: 'Agradece algo concreto a alguien, por mensaje o en persona.' },
  { id: 'm6', area: 'mente', texto: 'Pasa 10 minutos sin teléfono. Nota qué aparece.' },
  { id: 'm7', area: 'dinero', texto: 'Identifica un gasto que haces por impulso emocional.' },
  { id: 'm8', area: 'proposito', texto: 'Haz hoy la tarea que más has estado posponiendo.' },
  { id: 'm9', area: 'emociones', texto: 'Di “no” a algo que no quieres hacer.' },
  { id: 'm10', area: 'mente', texto: 'Cuestiona una opinión tuya: busca un buen argumento contrario.' },
  { id: 'm11', area: 'dinero', texto: 'Escribe cuánto quieres ganar en 12 meses y por qué esa cifra.' },
  { id: 'm12', area: 'proposito', texto: 'Pregúntale a alguien cercano en qué te ve brillar.' },
  { id: 'm13', area: 'emociones', texto: 'Respira 4-7-8 tres veces antes de tu próxima conversación difícil.' },
  { id: 'm14', area: 'mente', texto: 'Escribe un error de esta semana y lo que te enseñó.' },
  { id: 'm15', area: 'dinero', texto: 'Aprende una cosa nueva sobre inversión o finanzas (5 min).' },
  { id: 'm16', area: 'proposito', texto: 'Elimina una actividad que no te acerca a lo que quieres.' },
];

// ---------- Dilemas: situaciones que revelan patrones ----------
export type Patron = 'complacer' | 'controlar' | 'evitar' | 'consciente';

export const PATRONES: Record<Patron, { nombre: string; emoji: string; color: string; descripcion: string }> = {
  complacer: { nombre: 'Complacer', emoji: '🎭', color: '#f687b3', descripcion: 'Priorizas la aprobación ajena por encima de tus necesidades. Tu reto: decir lo que piensas aunque incomode.' },
  controlar: { nombre: 'Controlar', emoji: '🛡️', color: '#f5b942', descripcion: 'Buscas seguridad dominando el resultado. Tu reto: confiar y soltar lo que no depende de ti.' },
  evitar: { nombre: 'Evitar', emoji: '🌫️', color: '#a0aec0', descripcion: 'Te alejas de lo incómodo para no sentirlo. Tu reto: quedarte un poco más con lo difícil.' },
  consciente: { nombre: 'Consciente', emoji: '✨', color: '#4fd1c5', descripcion: 'Respondes desde la claridad, no desde la reacción. Sigue entrenando esa pausa.' },
};

export interface Dilema {
  id: string;
  situacion: string;
  opciones: { texto: string; patron: Patron }[];
}

export const DILEMAS: Dilema[] = [
  { id: 'd1', situacion: 'Un amigo te pide dinero prestado por tercera vez. Aún no te ha pagado las anteriores.', opciones: [
    { texto: 'Se lo presto, no quiero que se enoje.', patron: 'complacer' },
    { texto: 'Le exijo que primero me pague lo anterior.', patron: 'controlar' },
    { texto: 'Dejo de contestarle unos días.', patron: 'evitar' },
    { texto: 'Le digo con calma que no puedo y por qué.', patron: 'consciente' },
  ] },
  { id: 'd2', situacion: 'En una junta, tu jefe presenta como suya una idea que tú le compartiste.', opciones: [
    { texto: 'No digo nada; mejor no hacer olas.', patron: 'evitar' },
    { texto: 'Lo felicito por la idea frente a todos.', patron: 'complacer' },
    { texto: 'Lo corrijo de inmediato frente al equipo.', patron: 'controlar' },
    { texto: 'Hablo con él en privado sobre cómo me sentí.', patron: 'consciente' },
  ] },
  { id: 'd3', situacion: 'Tu pareja llega de mal humor y no te dice por qué.', opciones: [
    { texto: 'Le pregunto una y otra vez hasta que me diga.', patron: 'controlar' },
    { texto: 'Hago todo para que se sienta mejor, aunque yo esté cansado.', patron: 'complacer' },
    { texto: 'Me encierro en mi cuarto con el teléfono.', patron: 'evitar' },
    { texto: 'Le digo que estoy disponible cuando quiera hablar.', patron: 'consciente' },
  ] },
  { id: 'd4', situacion: 'Recibes una crítica dura sobre un proyecto en el que trabajaste mucho.', opciones: [
    { texto: 'Me justifico punto por punto.', patron: 'controlar' },
    { texto: 'Pido perdón aunque no esté de acuerdo.', patron: 'complacer' },
    { texto: 'Cambio de tema y no vuelvo a tocarlo.', patron: 'evitar' },
    { texto: 'Separo lo útil de lo personal y pregunto más.', patron: 'consciente' },
  ] },
  { id: 'd5', situacion: 'Te invitan a un plan el fin de semana y no tienes ganas de ir.', opciones: [
    { texto: 'Voy de todos modos para no quedar mal.', patron: 'complacer' },
    { texto: 'No respondo el mensaje.', patron: 'evitar' },
    { texto: 'Propongo otro plan que me acomode más a mí.', patron: 'controlar' },
    { texto: 'Agradezco y digo honestamente que hoy no.', patron: 'consciente' },
  ] },
  { id: 'd6', situacion: 'Tienes una oportunidad laboral que te emociona, pero implica riesgo.', opciones: [
    { texto: 'La dejo pasar; mejor lo seguro.', patron: 'evitar' },
    { texto: 'Pido opinión a todos y hago lo que diga la mayoría.', patron: 'complacer' },
    { texto: 'No la tomo hasta tener garantía de que saldrá bien.', patron: 'controlar' },
    { texto: 'Evalúo el peor escenario y decido si puedo sostenerlo.', patron: 'consciente' },
  ] },
  { id: 'd7', situacion: 'Un familiar opina sobre cómo deberías vivir tu vida.', opciones: [
    { texto: 'Le doy la razón para evitar conflicto.', patron: 'complacer' },
    { texto: 'Discuto hasta que reconozca que se equivoca.', patron: 'controlar' },
    { texto: 'Le escucho, agradezco y decido por mí.', patron: 'consciente' },
    { texto: 'Dejo de visitarle.', patron: 'evitar' },
  ] },
  { id: 'd8', situacion: 'Cometes un error que afecta a tu equipo.', opciones: [
    { texto: 'Espero a que nadie lo note.', patron: 'evitar' },
    { texto: 'Lo reconozco y propongo cómo arreglarlo.', patron: 'consciente' },
    { texto: 'Me disculpo de más y me castigo días.', patron: 'complacer' },
    { texto: 'Lo arreglo solo, sin decirle a nadie, a mi manera.', patron: 'controlar' },
  ] },
  { id: 'd9', situacion: 'Ves en redes que alguien de tu edad logró lo que tú quieres.', opciones: [
    { texto: 'Cierro la app y me siento mal el resto del día.', patron: 'evitar' },
    { texto: 'Me pongo un plan agresivo para alcanzarlo ya.', patron: 'controlar' },
    { texto: 'Le doy like y le escribo felicitándole aunque me duela.', patron: 'complacer' },
    { texto: 'Me pregunto qué me revela esa envidia sobre lo que quiero.', patron: 'consciente' },
  ] },
  { id: 'd10', situacion: 'Un cliente te pide un descuento que no es justo para tu trabajo.', opciones: [
    { texto: 'Acepto, no quiero perderlo.', patron: 'complacer' },
    { texto: 'Explico mi valor y ofrezco opciones sin bajar mi precio.', patron: 'consciente' },
    { texto: 'Pongo condiciones estrictas para todo lo demás.', patron: 'controlar' },
    { texto: 'Dejo pasar el correo y no contesto.', patron: 'evitar' },
  ] },
];

// ---------- Rutas de aprendizaje ----------
export interface Leccion {
  id: string;
  area: AreaId;
  titulo: string;
  minutos: number;
  premium: boolean;
  cuerpo: string[];
  idea: string;
  quiz: { pregunta: string; opciones: string[]; correcta: number };
}

export const LECCIONES: Leccion[] = [
  // Mente
  { id: 'l-m1', area: 'mente', titulo: 'El piloto automático', minutos: 3, premium: false,
    cuerpo: ['Cerca de la mitad del día actuamos por hábito, no por decisión. El cerebro ahorra energía repitiendo lo conocido.', 'El problema no es el piloto automático, sino no saber a dónde está programado para llevarte.', 'Darte cuenta es el primer acto de libertad: lo que observas, deja de controlarte del todo.'],
    idea: 'No puedes cambiar lo que no ves.',
    quiz: { pregunta: '¿Cuál es el primer paso para cambiar un hábito?', opciones: ['Fuerza de voluntad', 'Observarlo', 'Castigarte'], correcta: 1 } },
  { id: 'l-m2', area: 'mente', titulo: 'Creencias heredadas', minutos: 4, premium: false,
    cuerpo: ['Muchas de tus creencias no las elegiste: las heredaste de tu familia, tu escuela y tu entorno antes de los 7 años.', 'Una creencia no es verdad por sentirse cierta. Es solo un pensamiento que repetiste tanto que se volvió invisible.', 'Pregúntate: ¿esta idea es mía o me la dieron?'],
    idea: 'Lo familiar no es lo mismo que lo verdadero.',
    quiz: { pregunta: '¿Qué hace que una creencia se sienta verdadera?', opciones: ['Que sea un hecho', 'La repetición', 'La lógica'], correcta: 1 } },
  { id: 'l-m3', area: 'mente', titulo: 'El diálogo interno', minutos: 4, premium: true,
    cuerpo: ['La voz con la que te hablas define el techo de lo que intentas.', 'Prueba esto: si un amigo te hablara como tú te hablas, ¿seguirías siendo su amigo?', 'Cambiar el tono interno no es positividad forzada; es precisión amable.'],
    idea: 'Háblate como a alguien que quieres ver crecer.',
    quiz: { pregunta: 'Un diálogo interno sano es…', opciones: ['Siempre positivo', 'Preciso y amable', 'Exigente y duro'], correcta: 1 } },
  { id: 'l-m4', area: 'mente', titulo: 'Atención como moneda', minutos: 5, premium: true,
    cuerpo: ['Donde pones tu atención, pones tu vida. Las apps compiten por ella porque vale dinero.', 'Recuperar tu atención es recuperar tu capacidad de elegir.', 'Elige un momento al día sin estímulos externos y defiéndelo.'],
    idea: 'Tu atención es tu recurso más valioso.',
    quiz: { pregunta: '¿Por qué las apps compiten por tu atención?', opciones: ['Porque vale dinero', 'Por diversión', 'Por casualidad'], correcta: 0 } },
  // Dinero
  { id: 'l-d1', area: 'dinero', titulo: 'Tu historia con el dinero', minutos: 4, premium: false,
    cuerpo: ['Antes de saber sumar ya habías aprendido qué significaba el dinero en tu casa: escasez, pelea, premio o seguridad.', 'Esa historia sigue decidiendo cuánto te permites ganar, gastar y pedir.', 'Escribe la frase sobre el dinero que más escuchaste de niño.'],
    idea: 'Tu cuenta bancaria refleja tu historia antes que tu talento.',
    quiz: { pregunta: '¿Cuándo se forma la mayoría de tus creencias sobre el dinero?', opciones: ['En la infancia', 'En tu primer empleo', 'Al invertir'], correcta: 0 } },
  { id: 'l-d2', area: 'dinero', titulo: 'Valor, no tiempo', minutos: 3, premium: false,
    cuerpo: ['Cobrar por hora pone un techo a tus ingresos: el día solo tiene 24.', 'El mercado no paga esfuerzo, paga problemas resueltos.', 'Pregúntate: ¿qué problema resuelvo y para cuántas personas?'],
    idea: 'Tus ingresos crecen con el valor y el alcance.',
    quiz: { pregunta: '¿Qué paga el mercado?', opciones: ['El esfuerzo', 'Problemas resueltos', 'Las horas'], correcta: 1 } },
  { id: 'l-d3', area: 'dinero', titulo: 'Gastos emocionales', minutos: 4, premium: true,
    cuerpo: ['Muchas compras no compran objetos: compran alivio, estatus o pertenencia.', 'Antes de comprar, pregúntate qué emoción quieres cambiar.', 'Espera 48 horas en compras no esenciales. Si el deseo sigue, cómpralo sin culpa.'],
    idea: 'Cada compra impulsiva es una emoción sin nombre.',
    quiz: { pregunta: 'La regla sugerida para compras no esenciales es…', opciones: ['Comprar de inmediato', 'Esperar 48 horas', 'Nunca comprar'], correcta: 1 } },
  { id: 'l-d4', area: 'dinero', titulo: 'Interés compuesto, también en ti', minutos: 5, premium: true,
    cuerpo: ['Un 1% de mejora diaria no se nota en una semana, pero transforma un año.', 'Lo mismo pasa con el dinero invertido y con las habilidades.', 'El secreto no es la intensidad: es la constancia.'],
    idea: 'Lo pequeño y constante vence a lo grande y esporádico.',
    quiz: { pregunta: '¿Qué hace funcionar el interés compuesto?', opciones: ['La intensidad', 'La suerte', 'La constancia'], correcta: 2 } },
  // Emociones
  { id: 'l-e1', area: 'emociones', titulo: 'Nombrar para domar', minutos: 3, premium: false,
    cuerpo: ['Poner nombre a una emoción reduce su intensidad. No es magia: tu cerebro pasa de reaccionar a observar.', 'Ve más allá de “bien” o “mal”: frustrado, decepcionado, inquieto, aliviado.', 'Mientras más palabras tengas, más opciones tienes.'],
    idea: 'Lo que nombras, lo puedes gestionar.',
    quiz: { pregunta: '¿Qué pasa al nombrar una emoción?', opciones: ['Se intensifica', 'Baja su intensidad', 'Desaparece'], correcta: 1 } },
  { id: 'l-e2', area: 'emociones', titulo: 'Límites sanos', minutos: 4, premium: false,
    cuerpo: ['Un límite no es un muro contra otros: es una puerta que decides cuándo abrir.', 'Poner límites incomoda al principio porque rompe acuerdos que nunca firmaste.', 'Un límite claro se dice una vez y se sostiene con acciones.'],
    idea: 'Un límite es un acto de respeto, para ti y para el otro.',
    quiz: { pregunta: 'Un límite se sostiene principalmente con…', opciones: ['Acciones', 'Discusiones', 'Explicaciones largas'], correcta: 0 } },
  { id: 'l-e3', area: 'emociones', titulo: 'La ansiedad como mensajera', minutos: 5, premium: true,
    cuerpo: ['La ansiedad es energía de anticipación sin dirección.', 'Pregúntale: ¿qué estás tratando de proteger?', 'Darle una acción concreta, por pequeña que sea, la transforma en enfoque.'],
    idea: 'La ansiedad pide dirección, no silencio.',
    quiz: { pregunta: '¿Qué transforma la ansiedad en enfoque?', opciones: ['Ignorarla', 'Una acción concreta', 'Distraerse'], correcta: 1 } },
  { id: 'l-e4', area: 'emociones', titulo: 'Perdonar no es olvidar', minutos: 4, premium: true,
    cuerpo: ['Perdonar es dejar de pagar una deuda emocional que el otro quizá ni sabe que tiene.', 'No significa justificar ni volver a confiar.', 'Significa recuperar la energía que gastas recordando.'],
    idea: 'El perdón libera primero a quien perdona.',
    quiz: { pregunta: 'Perdonar significa…', opciones: ['Justificar lo ocurrido', 'Recuperar tu energía', 'Volver a confiar'], correcta: 1 } },
  // Propósito
  { id: 'l-p1', area: 'proposito', titulo: 'Valores antes que metas', minutos: 4, premium: false,
    cuerpo: ['Una meta sin valores claros te puede llevar muy lejos… en la dirección equivocada.', 'Tus valores son lo que defiendes aunque te cueste.', 'Elige tres. Revisa si tu agenda de esta semana los refleja.'],
    idea: 'Tu agenda revela tus valores reales.',
    quiz: { pregunta: '¿Qué revela tus valores reales?', opciones: ['Lo que dices', 'Tu agenda', 'Tus metas'], correcta: 1 } },
  { id: 'l-p2', area: 'proposito', titulo: 'El mínimo paso visible', minutos: 3, premium: false,
    cuerpo: ['La parálisis llega cuando miras la montaña completa.', 'Divide hasta que el siguiente paso sea ridículamente pequeño.', 'Haz ese paso hoy. Mañana verás el siguiente.'],
    idea: 'Avanza con lo que ves, no con lo que te falta ver.',
    quiz: { pregunta: '¿Cómo vencer la parálisis?', opciones: ['Planear todo', 'Dar un paso pequeño', 'Esperar motivación'], correcta: 1 } },
  { id: 'l-p3', area: 'proposito', titulo: 'Identidad primero', minutos: 5, premium: true,
    cuerpo: ['“Quiero correr un maratón” es una meta. “Soy alguien que corre” es una identidad.', 'Los hábitos duran cuando confirman quién crees ser.', 'Cada acción es un voto por la persona que quieres ser.'],
    idea: 'Cada acción es un voto por tu identidad.',
    quiz: { pregunta: '¿Qué sostiene los hábitos a largo plazo?', opciones: ['La identidad', 'La disciplina', 'Las recompensas'], correcta: 0 } },
  { id: 'l-p4', area: 'proposito', titulo: 'Servir como brújula', minutos: 4, premium: true,
    cuerpo: ['El propósito rara vez está en lo que quieres obtener; suele estar en lo que puedes dar.', 'Pregúntate: ¿qué problema me duele lo suficiente como para dedicarle años?', 'Ahí suele haber una pista.'],
    idea: 'El propósito aparece donde tu talento se cruza con una necesidad.',
    quiz: { pregunta: 'El propósito suele encontrarse en…', opciones: ['Lo que obtienes', 'Lo que puedes dar', 'Lo que otros esperan'], correcta: 1 } },
];

// ---------- Comunidad: publicaciones de ejemplo ----------
export interface Publicacion {
  id: string;
  autor: string;
  texto: string;
  impulsos: number;
  fecha: string; // ISO
  mia?: boolean;
}

export const PUBLICACIONES_SEMILLA: Publicacion[] = [
  { id: 'p1', autor: 'Andrea · Nivel 4', texto: 'Hoy me di cuenta de que digo “estoy bien” en automático. No estaba bien. Lo dije en voz alta y algo se soltó.', impulsos: 48, fecha: '2026-11-28T18:20:00Z' },
  { id: 'p2', autor: 'Luis · Nivel 2', texto: 'Llevo 12 días seguidos. No he cambiado mi vida, pero sí cómo me hablo en la mañana.', impulsos: 31, fecha: '2026-11-28T14:05:00Z' },
  { id: 'p3', autor: 'Mariana · Nivel 5', texto: 'El dilema del cliente que pide descuento me pegó. Esta semana sostuve mi precio por primera vez. Lo aceptó.', impulsos: 77, fecha: '2026-11-27T22:40:00Z' },
  { id: 'p4', autor: 'Jorge · Nivel 3', texto: '“Dentro de cinco años tendrás la misma edad hagas o no el cambio.” Me inscribí al curso que llevaba dos años posponiendo.', impulsos: 62, fecha: '2026-11-27T09:12:00Z' },
  { id: 'p5', autor: 'Sofía · Nivel 1', texto: 'Primer día. Mi patrón dominante salió “Complacer”. Duele, pero tiene todo el sentido.', impulsos: 19, fecha: '2026-11-26T20:55:00Z' },
];

export const RANKING_SEMILLA = [
  { nombre: 'Mariana', impulsos: 412 },
  { nombre: 'Andrea', impulsos: 356 },
  { nombre: 'Jorge', impulsos: 290 },
  { nombre: 'Luis', impulsos: 188 },
  { nombre: 'Sofía', impulsos: 97 },
  { nombre: 'Daniel', impulsos: 64 },
];

export const PROMPTS_DIARIO = [
  '¿Qué te dio energía hoy y qué te la quitó?',
  '¿Qué pensamiento se repitió más hoy?',
  '¿Qué evitaste hoy y por qué?',
  '¿De qué estás orgulloso, aunque sea pequeño?',
  '¿Qué le dirías a tu yo de hace un año?',
  '¿Qué emoción no te permitiste sentir hoy?',
  '¿Qué harías mañana si no tuvieras miedo?',
];

export const ESTADOS_ANIMO = [
  { id: 'radiante', emoji: '🤩', nombre: 'Radiante' },
  { id: 'bien', emoji: '🙂', nombre: 'Bien' },
  { id: 'neutral', emoji: '😐', nombre: 'Neutral' },
  { id: 'bajo', emoji: '😔', nombre: 'Bajo' },
  { id: 'tenso', emoji: '😣', nombre: 'Tenso' },
] as const;
