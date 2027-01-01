// Contenido del curso. Para añadir lecciones basta con editar este archivo.
// Palabras:  inglés | español | dibujo | cómo suena (leído en español)
// Frases:    inglés | español
const words = s => s.trim().split('\n').map(l => {
  const [en, es, pic, say] = l.split('|').map(x => x.trim());
  return { en, es, pic, say };
});
const phrases = s => s.trim().split('\n').map(l => {
  const [en, es] = l.split('|').map(x => x.trim());
  return { en, es };
});
const L = (t, w, p) => ({ t, words: words(w), phrases: phrases(p) });

export const UNITS = [
  { t: 'Saluda y preséntate', lessons: [
    L('Hola y adiós', `hello|hola|👋|jelóu
goodbye|adiós|🚪|gudbái
please|por favor|🙏|plíis
thank you|gracias|💐|zénk iu
yes|sí|✅|iés
no|no|❌|nóu`, `Hello, how are you?|Hola, ¿cómo estás?
I am fine, thank you|Estoy bien, gracias
Yes, please|Sí, por favor
Goodbye, see you later|Adiós, hasta luego`),
    L('¿Quién eres?', `name|nombre|🏷️|néim
friend|amigo|🧑‍🤝‍🧑|frénd
man|hombre|👨|man
woman|mujer|👩|wúman
boy|chico|👦|bói
girl|chica|👧|guérl`, `My name is Tuki|Me llamo Tuki
What is your name?|¿Cómo te llamas?
She is my friend|Ella es mi amiga
Nice to meet you|Encantado de conocerte`),
    L('¿De dónde eres?', `country|país|🗺️|kántri
city|ciudad|🏙️|síti
house|casa|🏠|jáus
language|idioma|🗣️|lángüich
world|mundo|🌍|wérld
student|estudiante|🎓|stiúdent`, `Where are you from?|¿De dónde eres?
I am from Spain|Soy de España
I speak Spanish|Hablo español
I am learning English|Estoy aprendiendo inglés`)] },
  { t: 'Tu familia y tu casa', lessons: [
    L('La familia', `mother|madre|👩‍🍼|máder
father|padre|👨‍🍼|fáder
brother|hermano|👱‍♂️|bráder
sister|hermana|👱‍♀️|síster
baby|bebé|👶|béibi
grandmother|abuela|👵|gránmader`, `This is my mother|Esta es mi madre
I have two brothers|Tengo dos hermanos
My sister is tall|Mi hermana es alta
Do you have children?|¿Tienes hijos?`),
    L('En casa', `door|puerta|🚪|dóor
bed|cama|🛏️|béd
chair|silla|🪑|chér
window|ventana|🪟|wíndou
kitchen|cocina|🍳|kíchen
key|llave|🔑|kíi`, `Open the door, please|Abre la puerta, por favor
The bed is very big|La cama es muy grande
Where are my keys?|¿Dónde están mis llaves?
I am in the kitchen|Estoy en la cocina`),
    L('Mascotas', `dog|perro|🐶|dóg
cat|gato|🐱|kát
bird|pájaro|🐦|bérd
fish|pez|🐟|físh
horse|caballo|🐴|jórs
mouse|ratón|🐭|máus`, `I have a dog|Tengo un perro
The cat is sleeping|El gato está durmiendo
I like your dog|Me gusta tu perro
The bird is small|El pájaro es pequeño`)] },
  { t: 'Comer y beber', lessons: [
    L('La comida', `bread|pan|🍞|bréd
cheese|queso|🧀|chíis
egg|huevo|🥚|ég
apple|manzana|🍎|ápol
chicken|pollo|🍗|chíken
rice|arroz|🍚|ráis`, `I am hungry|Tengo hambre
I eat bread and cheese|Como pan y queso
She likes chicken|A ella le gusta el pollo
I do not eat eggs|No como huevos`),
    L('Las bebidas', `water|agua|💧|uóter
coffee|café|☕|cófi
tea|té|🍵|tíi
milk|leche|🥛|mílk
juice|zumo|🧃|yúus
wine|vino|🍷|uáin`, `I want a coffee|Quiero un café
A glass of water, please|Un vaso de agua, por favor
Do you want tea?|¿Quieres té?
I drink milk every day|Bebo leche todos los días`),
    L('En el restaurante', `menu|carta|📋|méniu
table|mesa|🍽️|téibol
waiter|camarero|🤵|uéiter
bill|cuenta|🧾|bíl
fork|tenedor|🍴|fórk
dessert|postre|🍰|disért`, `A table for two, please|Una mesa para dos, por favor
Can I see the menu?|¿Puedo ver la carta?
The bill, please|La cuenta, por favor
The food is delicious|La comida está deliciosa`)] },
  { t: 'Números, horas y días', lessons: [
    L('Contar', `one|uno|1️⃣|uán
two|dos|2️⃣|túu
three|tres|3️⃣|zríi
four|cuatro|4️⃣|fóor
five|cinco|5️⃣|fáiv
ten|diez|🔟|tén`, `I have three cats|Tengo tres gatos
Two coffees, please|Dos cafés, por favor
I am twenty years old|Tengo veinte años
What is your phone number?|¿Cuál es tu número de teléfono?`),
    L('La hora', `clock|reloj|🕒|clók
morning|mañana|🌅|mórning
night|noche|🌙|náit
today|hoy|📅|tudéi
tomorrow|mañana (el día siguiente)|⏭️|tumórou
early|temprano|🐓|érli`, `What time is it?|¿Qué hora es?
It is five o'clock|Son las cinco
See you tomorrow|Hasta mañana
I wake up early|Me despierto temprano`),
    L('La semana', `Monday|lunes|💼|mándei
Friday|viernes|🎉|fráidei
Saturday|sábado|🛋️|sáturdei
Sunday|domingo|☀️|sándei
week|semana|🗓️|uíik
year|año|🎆|íer`, `Today is Monday|Hoy es lunes
I work on Friday|Trabajo el viernes
We rest on Sunday|Descansamos el domingo
Have a nice weekend|Que tengas un buen fin de semana`)] },
  { t: 'Un día normal', lessons: [
    L('Rutina', `wake up|despertarse|⏰|uéik ap
eat|comer|🍽️|íit
drink|beber|🥤|drínk
sleep|dormir|😴|slíip
read|leer|📖|ríid
walk|caminar|🚶|uók`, `I wake up at seven|Me despierto a las siete
I go to work by bus|Voy al trabajo en autobús
He reads every night|Él lee todas las noches
I want to sleep|Quiero dormir`),
    L('Ropa', `shirt|camisa|👔|shért
shoes|zapatos|👞|shúus
dress|vestido|👗|drés
hat|sombrero|🎩|ját
coat|abrigo|🧥|kóut
glasses|gafas|👓|glásis`, `I like your shoes|Me gustan tus zapatos
This shirt is new|Esta camisa es nueva
She is wearing a dress|Ella lleva un vestido
Where is my coat?|¿Dónde está mi abrigo?`),
    L('Colores', `red|rojo|🔴|réd
blue|azul|🔵|blúu
green|verde|🟢|gríin
yellow|amarillo|🟡|iélou
black|negro|⚫|blák
white|blanco|⚪|uáit`, `The sky is blue|El cielo es azul
I have a red car|Tengo un coche rojo
What color do you like?|¿Qué color te gusta?
My shoes are black|Mis zapatos son negros`)] },
  { t: 'Por la ciudad', lessons: [
    L('Lugares', `street|calle|🛣️|stríit
hospital|hospital|🏥|jóspitol
bank|banco|🏦|bánk
school|escuela|🏫|skúul
park|parque|🌳|párk
church|iglesia|⛪|chérch`, `Where is the bank?|¿Dónde está el banco?
The school is near here|La escuela está cerca de aquí
I live on this street|Vivo en esta calle
We are in the park|Estamos en el parque`),
    L('Direcciones', `left|izquierda|⬅️|léft
right|derecha|➡️|ráit
straight|recto|⬆️|stréit
near|cerca|📍|níar
far|lejos|🔭|fár
map|mapa|🗺️|máp`, `Turn left, please|Gira a la izquierda, por favor
Go straight ahead|Siga todo recto
Is it far from here?|¿Está lejos de aquí?
I am lost|Estoy perdido`),
    L('Transporte', `car|coche|🚗|kár
bus|autobús|🚌|bás
train|tren|🚆|tréin
taxi|taxi|🚕|táksi
bike|bicicleta|🚲|báik
ticket|billete|🎫|tíket`, `I need a taxi|Necesito un taxi
The train is late|El tren llega tarde
One ticket to London, please|Un billete a Londres, por favor
Where is the bus stop?|¿Dónde está la parada de autobús?`)] },
  { t: 'De viaje', lessons: [
    L('El aeropuerto', `airport|aeropuerto|🛫|érport
plane|avión|✈️|pléin
passport|pasaporte|🛂|pásport
suitcase|maleta|🧳|súutkeis
flight|vuelo|🛩️|fláit
gate|puerta de embarque|🚧|guéit`, `Here is my passport|Aquí está mi pasaporte
My flight is at nine|Mi vuelo es a las nueve
Where is gate six?|¿Dónde está la puerta seis?
I lost my suitcase|He perdido mi maleta`),
    L('El hotel', `hotel|hotel|🏨|joutél
room|habitación|🛌|rúum
shower|ducha|🚿|sháuer
towel|toalla|🧺|táuel
floor|piso|🏢|flóor
elevator|ascensor|🛗|élevéitor`, `I have a reservation|Tengo una reserva
A room for two nights|Una habitación para dos noches
Is breakfast included?|¿El desayuno está incluido?
I need a clean towel|Necesito una toalla limpia`),
    L('De compras', `money|dinero|💵|máni
store|tienda|🏪|stóor
bag|bolsa|🛍️|bág
price|precio|💲|práis
card|tarjeta|💳|kárd
gift|regalo|🎁|guíft`, `How much is it?|¿Cuánto cuesta?
It is too expensive|Es demasiado caro
Can I pay by card?|¿Puedo pagar con tarjeta?
I am just looking, thanks|Solo estoy mirando, gracias`)] },
  { t: 'Cuerpo, salud y tiempo', lessons: [
    L('El cuerpo', `head|cabeza|🗿|jéd
hand|mano|✋|jánd
foot|pie|🦶|fút
eye|ojo|👁️|ái
mouth|boca|👄|máuz
tooth|diente|🦷|túuz`, `My head hurts|Me duele la cabeza
Wash your hands|Lávate las manos
She has green eyes|Ella tiene los ojos verdes
Open your mouth|Abre la boca`),
    L('En el médico', `doctor|médico|🩺|dóktor
medicine|medicina|💊|médisin
fever|fiebre|🤒|fíver
cold|resfriado|🤧|kóuld
pain|dolor|🤕|péin
help|ayuda|🆘|jélp`, `I need a doctor|Necesito un médico
I have a cold|Tengo un resfriado
I do not feel well|No me siento bien
Can you help me?|¿Puedes ayudarme?`),
    L('El tiempo', `sun|sol|☀️|sán
rain|lluvia|🌧️|réin
snow|nieve|❄️|snóu
wind|viento|💨|uínd
hot|caliente|🔥|jót
umbrella|paraguas|☂️|ambréla`, `It is raining|Está lloviendo
It is very hot today|Hoy hace mucho calor
Take your umbrella|Lleva tu paraguas
I love the snow|Me encanta la nieve`)] },
  { t: 'Trabajo', lessons: [
    L('La oficina', `job|empleo|💼|yób
office|oficina|🏢|ófis
boss|jefe|🧑‍💼|bós
meeting|reunión|👥|míiting
computer|ordenador|💻|kompiúter
phone|teléfono|📱|fóun`, `I work in an office|Trabajo en una oficina
The meeting is at ten|La reunión es a las diez
What do you do?|¿A qué te dedicas?
My boss is very kind|Mi jefe es muy amable`),
    L('Profesiones', `teacher|profesor|🧑‍🏫|tíicher
nurse|enfermera|👩‍⚕️|nérs
cook|cocinero|🧑‍🍳|kúk
driver|conductor|🚘|dráiver
farmer|agricultor|🧑‍🌾|fármer
police officer|policía|👮|polís ófiser`, `I want to be a teacher|Quiero ser profesor
She works as a nurse|Ella trabaja como enfermera
He is a good cook|Él es un buen cocinero
I am looking for a job|Estoy buscando empleo`),
    L('Mensajes y llamadas', `email|correo electrónico|📧|íimeil
letter|carta (de correo)|✉️|léter
message|mensaje|💬|mésich
question|pregunta|❓|kuéschon
answer|respuesta|💡|ánser
call|llamada|📞|kól`, `I will send you an email|Te enviaré un correo electrónico
Can you repeat that, please?|¿Puedes repetir eso, por favor?
I have a question|Tengo una pregunta
I will call you later|Te llamaré más tarde`)] },
  { t: 'Ayer, mañana y tus planes', lessons: [
    L('Lo que hice', `yesterday|ayer|⏮️|iésterdei
movie|película|🎬|múuvi
party|fiesta|🥳|párti
beach|playa|🏖️|bíich
music|música|🎵|miúsik
book|libro|📕|búk`, `I went to the beach yesterday|Ayer fui a la playa
We watched a movie|Vimos una película
Did you like the party?|¿Te gustó la fiesta?
I bought a new book|Compré un libro nuevo`),
    L('Lo que haré', `travel|viajar|🧭|trávol
visit|visitar|🏛️|vísit
buy|comprar|🛒|bái
learn|aprender|🧠|lérn
play|jugar|🎮|pléi
dance|bailar|💃|dáns`, `I am going to travel to Canada|Voy a viajar a Canadá
I will learn English|Aprenderé inglés
We are going to buy a house|Vamos a comprar una casa
What are you going to do tomorrow?|¿Qué vas a hacer mañana?`),
    L('Lo que siento', `happy|feliz|😀|jápi
sad|triste|😢|sád
tired|cansado|🥱|táierd
angry|enfadado|😠|ángri
love|amor|❤️|láv
afraid|asustado|😨|afréid`, `I am very happy|Estoy muy feliz
Are you tired?|¿Estás cansado?
I think you are right|Creo que tienes razón
Do not worry, be happy|No te preocupes, sé feliz`)] },
];

// Conversaciones guiadas: funcionan sin internet y sin IA.
// a = lo que dice Tuki, e = traducción, h = respuesta sugerida, he = su traducción,
// k = palabras que demuestran que se ha entendido la pregunta (basta con una).
const T = (a, e, h, he, k) => ({ a, e, h, he, k: k.split(' ') });
export const SCENES = [
  { id: 'cafe', t: 'En la cafetería', d: 'Pide un café y paga', pic: '☕', steps: [
    T('Good morning! What would you like?', '¡Buenos días! ¿Qué desea?', 'A coffee, please', 'Un café, por favor', 'coffee tea water juice milk'),
    T('Sure! Small or large?', '¡Claro! ¿Pequeño o grande?', 'Small, please', 'Pequeño, por favor', 'small large big medium'),
    T('Would you like something to eat?', '¿Quiere algo de comer?', 'No, thank you', 'No, gracias', 'no yes cake bread sandwich cookie croissant'),
    T('That is three dollars. Cash or card?', 'Son tres dólares. ¿Efectivo o tarjeta?', 'Card, please', 'Tarjeta, por favor', 'card cash'),
    T('Here you are. Have a nice day!', 'Aquí tiene. ¡Que tenga un buen día!', 'Thank you, goodbye!', '¡Gracias, adiós!', 'thank thanks bye goodbye you')] },
  { id: 'meet', t: 'Conoce a alguien', d: 'Preséntate y charla', pic: '👋', steps: [
    T('Hi! I am Emma. What is your name?', '¡Hola! Soy Emma. ¿Cómo te llamas?', 'My name is Alex', 'Me llamo Alex', 'name am im hi hello'),
    T('Nice to meet you! Where are you from?', '¡Encantada! ¿De dónde eres?', 'I am from Spain', 'Soy de España', 'from am spain morocco mexico colombia argentina'),
    T('Great! Do you speak English?', '¡Qué bien! ¿Hablas inglés?', 'Yes, a little', 'Sí, un poco', 'yes little no learning bit'),
    T('What do you like to do?', '¿Qué te gusta hacer?', 'I like music', 'Me gusta la música', 'like love music read play travel'),
    T('Me too! See you tomorrow!', '¡A mí también! ¡Hasta mañana!', 'See you tomorrow!', '¡Hasta mañana!', 'see bye goodbye tomorrow later')] },
  { id: 'hotel', t: 'Llegas al hotel', d: 'Haz el registro', pic: '🏨', steps: [
    T('Welcome! Do you have a reservation?', '¡Bienvenido! ¿Tiene una reserva?', 'Yes, I have a reservation', 'Sí, tengo una reserva', 'yes no reservation'),
    T('How many nights?', '¿Cuántas noches?', 'Two nights', 'Dos noches', 'one two three four five six seven night nights'),
    T('Can I see your passport, please?', '¿Puedo ver su pasaporte, por favor?', 'Here is my passport', 'Aquí está mi pasaporte', 'here passport yes sure'),
    T('Thank you. Your room is on the third floor.', 'Gracias. Su habitación está en la tercera planta.', 'Is breakfast included?', '¿El desayuno está incluido?', 'breakfast included thank elevator where thanks'),
    T('Yes, breakfast starts at seven. Here is your key.', 'Sí, el desayuno empieza a las siete. Aquí tiene la llave.', 'Thank you very much', 'Muchas gracias', 'thank thanks great good')] },
  { id: 'taxi', t: 'Perdido en la ciudad', d: 'Pregunta cómo llegar', pic: '🗺️', steps: [
    T('Hello! Can I help you?', '¡Hola! ¿Puedo ayudarte?', 'Yes, I am lost', 'Sí, estoy perdido', 'yes lost help please where'),
    T('Where do you want to go?', '¿Adónde quieres ir?', 'I want to go to the museum', 'Quiero ir al museo', 'to go museum station hotel airport beach center bank'),
    T('It is near. Go straight and turn left.', 'Está cerca. Sigue recto y gira a la izquierda.', 'Can you repeat that, please?', '¿Puedes repetirlo, por favor?', 'repeat again straight left ok okay thank sorry'),
    T('Go straight, then turn left at the bank.', 'Sigue recto y gira a la izquierda en el banco.', 'How far is it?', '¿A qué distancia está?', 'far how minutes long thank ok okay left'),
    T('Five minutes. You can walk!', 'Cinco minutos. ¡Puedes ir andando!', 'Perfect, thank you!', '¡Perfecto, gracias!', 'perfect thank thanks great good')] },
  { id: 'doctor', t: 'En el médico', d: 'Explica qué te duele', pic: '🩺', steps: [
    T('Good afternoon. What is the problem?', 'Buenas tardes. ¿Qué le pasa?', 'My head hurts', 'Me duele la cabeza', 'hurts hurt pain feel sick headache cold fever ache'),
    T('I am sorry. Since when?', 'Lo siento. ¿Desde cuándo?', 'Since yesterday', 'Desde ayer', 'since yesterday today days two three week monday morning'),
    T('Do you have a fever?', '¿Tiene fiebre?', 'No, I do not', 'No, no tengo', 'no yes little not think'),
    T('Take this medicine every morning.', 'Tome esta medicina cada mañana.', 'How many days?', '¿Cuántos días?', 'many days long how ok okay yes'),
    T('For five days. Drink a lot of water!', 'Durante cinco días. ¡Beba mucha agua!', 'Thank you, doctor', 'Gracias, doctor', 'thank thanks ok okay')] },
  { id: 'job', t: 'Entrevista de trabajo', d: 'Habla de ti', pic: '💼', steps: [
    T('Welcome. Please, tell me about yourself.', 'Bienvenido. Por favor, hábleme de usted.', 'My name is Alex and I am a teacher', 'Me llamo Alex y soy profesor', 'name am work worked im'),
    T('Why do you want this job?', '¿Por qué quiere este trabajo?', 'I want to learn and grow', 'Quiero aprender y crecer', 'want like because love learn company good'),
    T('What are you good at?', '¿Qué se le da bien?', 'I am good at working with people', 'Se me da bien trabajar con gente', 'good am can people team organized'),
    T('Do you speak other languages?', '¿Habla otros idiomas?', 'Yes, I speak Spanish and English', 'Sí, hablo español e inglés', 'spanish english french arabic yes speak'),
    T('When can you start?', '¿Cuándo puede empezar?', 'I can start on Monday', 'Puedo empezar el lunes', 'monday start now tomorrow next week soon')] },
];
