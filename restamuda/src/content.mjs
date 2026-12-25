// Textos de la web. Cada idioma tiene exactamente las mismas claves.
// No añadir ONSSA, HACCP ni ISO hasta que estén concedidos o en vigor.
export const pages = ['index', 'restauration-collective', 'traiteur', 'qualite', 'contact'];
export const langs = ['fr', 'es', 'ar', 'en'];

export const t = {
fr: {
  name: 'Français', locale: 'fr_MA', city: 'Tétouan, Maroc',
  nav: ['Accueil', 'Restauration collective', 'Traiteur', 'Qualité et hygiène', 'Contact'],
  skip: 'Aller au contenu', menu: 'Menu', langLabel: 'Langue', quote: 'Demander un devis', wa: 'Écrire sur WhatsApp', more: 'Découvrir',
  tagline: 'Restauration collective et traiteur à Tétouan', area: "Tétouan, Martil, M'diq, Fnideq",
  draft: 'Version de travail : le numéro WhatsApp reste à renseigner.', soon: 'Numéro à venir',
  home: {
    desc: "RESTAMUDA prépare les repas des écoles, entreprises, cliniques et administrations, et les réceptions, à Tétouan, Martil, M'diq et Fnideq.",
    h1: 'La cuisine de Tétouan, pour vos équipes et vos fêtes',
    lead: "RESTAMUDA prépare les repas des collectivités et la table de vos réceptions, de Tétouan à Fnideq.",
    doors: [['Pour votre établissement', 'École, entreprise, clinique ou administration : des repas réguliers, pensés pour ceux qui les mangent.'], ['Pour votre événement', "Mariage, séminaire, ftour ou repas de famille : un buffet ou des plateaux à la mesure de vos invités."]],
    whoH: 'À chaque table, ses besoins',
    whoP: "Un élève, un ouvrier de nuit et un patient ne mangent ni à la même heure, ni la même chose. Nous partons de là.",
    localH: 'Des produits frais, achetés près de chez nous',
    localP: "Nous cuisinons dans notre propre cuisine, avec des produits frais de fournisseurs de la région.",
    localA: 'Notre façon de travailler',
    stepsH: 'De votre message au premier service',
    ctaH: 'Dites-nous combien vous serez', ctaP: 'Un service, une date, un nombre de personnes : cela suffit pour commencer.'
  },
  steps: [['Vous décrivez le besoin', 'Le lieu, le nombre de personnes, la date ou le rythme des repas.'], ['Nous en parlons', 'Horaires, allergies, budget : nous précisons les détails avec vous.'], ['Vous recevez un devis', 'Une proposition écrite, adaptée à ce que vous avez demandé.'], ['Nous cuisinons', 'Les repas sont préparés dans notre cuisine, puis servis ou livrés.']],
  coll: {
    desc: 'Repas pour écoles, crèches, entreprises, usines, cliniques, résidences et administrations à Tétouan et alentours.',
    h1: 'Des repas réguliers pour votre établissement', lead: "Vous vous occupez de vos élèves, de vos équipes ou de vos patients. Nous nous occupons de la cuisine.",
    h2: 'Quatre métiers, quatre façons de servir',
    items: [['Écoles et crèches', "Des repas adaptés à l'âge des enfants et au rythme de la journée scolaire."], ['Entreprises et usines', 'Le déjeuner des équipes, y compris quand les horaires ne sont pas ceux du bureau.'], ['Cliniques et résidences', 'Des menus adaptés et des régimes particuliers, définis avec votre personnel.'], ['Administrations', 'Un interlocuteur pour vos consultations et vos besoins en repas.']],
    askH: 'Ce que nous vous demanderons', ask: ['Le nombre de repas par jour', 'Les jours et les heures de service', 'Le lieu et la place disponible sur site', 'Les régimes et allergies à prévoir']
  },
  trait: {
    desc: "Traiteur à Tétouan pour mariages, fêtes de famille, événements d'entreprise, ftour et plateaux à domicile.",
    h1: 'Vous recevez, nous cuisinons', lead: "D'un plateau pour la maison au buffet d'un mariage, nous préparons la table pour que vous restiez avec vos invités.",
    h2: 'Pour quelle occasion ?',
    items: [['Mariages et fêtes de famille', 'Mariages, fiançailles, baptêmes et anniversaires.'], ["Événements d'entreprise", 'Séminaires, pauses-café, cocktails et inaugurations.'], ['Ramadan et fêtes religieuses', "Ftour, Aïd et réunions familiales autour d'une grande table."], ['Plateaux à domicile', 'Des plats prêts à partager, livrés chez vous.']],
    askH: 'Pour préparer votre devis', ask: ['La date et le lieu', "Le nombre d'invités", 'Le type de service souhaité', 'Les allergies à signaler']
  },
  qual: {
    desc: 'Cuisine propre à RESTAMUDA, produits frais locaux et prise en compte des régimes et allergies.',
    h1: 'Bien manger commence avant la cuisson', lead: 'Ce qui compte pour nous : savoir d’où viennent les produits et où ils sont cuisinés.',
    h2: 'Ce sur quoi vous pouvez compter',
    items: [['Notre propre cuisine', 'Les repas sont préparés chez nous.'], ['Des produits frais et locaux', 'Nous achetons à des fournisseurs de la région, selon la saison.'], ['Régimes et allergies', 'Signalez-les dès votre demande : ils font partie du devis, pas des détails de dernière minute.']],
    askH: "Une question sur l'hygiène ?", askP: "Préparation, conservation, transport : posez-nous vos questions avant de vous engager. C'est une discussion normale quand on confie ses repas à quelqu'un."
  },
  cont: {
    desc: 'Demandez un devis à RESTAMUDA par WhatsApp ou par e-mail.',
    h1: 'Parlons de vos repas', lead: 'Remplissez ces quelques lignes : WhatsApp s’ouvre avec votre message déjà écrit.',
    kind: 'Votre demande concerne', kinds: ['Un établissement', 'Un événement'],
    service: 'Type de service', date: 'Date ou début souhaité', people: 'Nombre de personnes', place: 'Lieu', person: 'Votre nom', note: 'Précisions (horaires, allergies, budget)',
    choose: 'Choisir', send: 'Continuer sur WhatsApp', mail: 'Envoyer plutôt par e-mail', privacy: "Ce site n'enregistre rien : votre message part directement de WhatsApp ou de votre messagerie.",
    hello: 'Bonjour RESTAMUDA, je souhaite un devis.', direct: 'Nous joindre', zone: "Zone d'intervention", email: 'E-mail', addr: 'Adresse', hours: 'Horaires'
  }
},
es: {
  name: 'Español', locale: 'es_ES', city: 'Tetuán, Marruecos',
  nav: ['Inicio', 'Restauración colectiva', 'Catering', 'Calidad e higiene', 'Contacto'],
  skip: 'Ir al contenido', menu: 'Menú', langLabel: 'Idioma', quote: 'Pedir presupuesto', wa: 'Escribir por WhatsApp', more: 'Descubrir',
  tagline: 'Restauración colectiva y catering en Tetuán', area: 'Tetuán, Martil, Rincón (M’diq), Castillejos (Fnideq)',
  draft: 'Versión de trabajo: falta indicar el número de WhatsApp.', soon: 'Número pendiente',
  home: {
    desc: 'RESTAMUDA prepara las comidas de colegios, empresas, clínicas y administraciones, y el catering de sus eventos, en Tetuán y alrededores.',
    h1: 'La cocina de Tetuán, para sus equipos y sus fiestas',
    lead: 'RESTAMUDA prepara las comidas de las colectividades y la mesa de sus celebraciones, de Tetuán a Castillejos.',
    doors: [['Para su centro', 'Colegio, empresa, clínica o administración: comidas regulares, pensadas para quienes las comen.'], ['Para su evento', 'Boda, seminario, iftar o comida familiar: un bufé o unas bandejas a la medida de sus invitados.']],
    whoH: 'Cada mesa tiene sus necesidades',
    whoP: 'Un alumno, un operario de noche y un paciente no comen a la misma hora ni lo mismo. Partimos de ahí.',
    localH: 'Productos frescos, comprados cerca de casa',
    localP: 'Cocinamos en nuestra propia cocina, con productos frescos de proveedores de la región.',
    localA: 'Nuestra forma de trabajar',
    stepsH: 'De su mensaje al primer servicio',
    ctaH: 'Díganos cuántos serán', ctaP: 'Un servicio, una fecha y un número de personas: con eso basta para empezar.'
  },
  steps: [['Nos cuenta qué necesita', 'El lugar, el número de personas, la fecha o la frecuencia de las comidas.'], ['Lo hablamos', 'Horarios, alergias, presupuesto: concretamos los detalles con usted.'], ['Recibe un presupuesto', 'Una propuesta por escrito, adaptada a lo que ha pedido.'], ['Cocinamos', 'Las comidas se preparan en nuestra cocina y luego se sirven o se entregan.']],
  coll: {
    desc: 'Comidas para colegios, guarderías, empresas, fábricas, clínicas, residencias y administraciones en Tetuán y alrededores.',
    h1: 'Comidas regulares para su centro', lead: 'Usted se ocupa de sus alumnos, su personal o sus pacientes. Nosotros nos ocupamos de la cocina.',
    h2: 'Cuatro sectores, cuatro formas de servir',
    items: [['Colegios y guarderías', 'Comidas adaptadas a la edad de los niños y al ritmo de la jornada escolar.'], ['Empresas y fábricas', 'La comida del personal, también cuando el horario no es de oficina.'], ['Clínicas y residencias', 'Menús adaptados y dietas especiales, definidos con su personal.'], ['Administraciones', 'Un interlocutor para sus consultas y sus necesidades de comidas.']],
    askH: 'Qué le preguntaremos', ask: ['El número de comidas al día', 'Los días y las horas de servicio', 'El lugar y el espacio disponible', 'Las dietas y alergias que hay que prever']
  },
  trait: {
    desc: 'Catering en Tetuán para bodas, fiestas familiares, eventos de empresa, iftar y bandejas a domicilio.',
    h1: 'Usted recibe, nosotros cocinamos', lead: 'De una bandeja para casa al bufé de una boda, preparamos la mesa para que usted esté con sus invitados.',
    h2: '¿Para qué ocasión?',
    items: [['Bodas y fiestas familiares', 'Bodas, compromisos, bautizos y cumpleaños.'], ['Eventos de empresa', 'Seminarios, pausas café, cócteles e inauguraciones.'], ['Ramadán y fiestas religiosas', 'Iftar, Aid y reuniones familiares en torno a una gran mesa.'], ['Bandejas a domicilio', 'Platos listos para compartir, entregados en su casa.']],
    askH: 'Para preparar su presupuesto', ask: ['La fecha y el lugar', 'El número de invitados', 'El tipo de servicio que desea', 'Las alergias que debamos conocer']
  },
  qual: {
    desc: 'Cocina propia, productos frescos locales y atención a dietas y alergias en RESTAMUDA.',
    h1: 'Comer bien empieza antes de cocinar', lead: 'Lo que nos importa: saber de dónde vienen los productos y dónde se cocinan.',
    h2: 'Con qué puede contar',
    items: [['Nuestra propia cocina', 'Las comidas se preparan en nuestras instalaciones.'], ['Productos frescos y locales', 'Compramos a proveedores de la región, según la temporada.'], ['Dietas y alergias', 'Indíquelas en su solicitud: forman parte del presupuesto, no son un detalle de última hora.']],
    askH: '¿Alguna pregunta sobre higiene?', askP: 'Preparación, conservación, transporte: pregúntenos antes de comprometerse. Es una conversación normal cuando se confían las comidas a alguien.'
  },
  cont: {
    desc: 'Pida presupuesto a RESTAMUDA por WhatsApp o por correo electrónico.',
    h1: 'Hablemos de sus comidas', lead: 'Rellene estas líneas: WhatsApp se abrirá con su mensaje ya escrito.',
    kind: 'Su solicitud es para', kinds: ['Un centro o empresa', 'Un evento'],
    service: 'Tipo de servicio', date: 'Fecha o inicio deseado', people: 'Número de personas', place: 'Lugar', person: 'Su nombre', note: 'Detalles (horarios, alergias, presupuesto)',
    choose: 'Elegir', send: 'Continuar en WhatsApp', mail: 'Prefiero enviarlo por correo', privacy: 'Esta web no guarda nada: el mensaje sale directamente de su WhatsApp o de su correo.',
    hello: 'Hola, RESTAMUDA. Quisiera un presupuesto.', direct: 'Contacto directo', zone: 'Zona de servicio', email: 'Correo', addr: 'Dirección', hours: 'Horario'
  }
},
ar: {
  name: 'العربية', locale: 'ar_MA', city: 'تطوان، المغرب',
  nav: ['الرئيسية', 'الإطعام الجماعي', 'تموين الحفلات', 'الجودة والنظافة', 'اتصل بنا'],
  skip: 'انتقل إلى المحتوى', menu: 'القائمة', langLabel: 'اللغة', quote: 'اطلب عرض سعر', wa: 'راسلنا على واتساب', more: 'اكتشف المزيد',
  tagline: 'الإطعام الجماعي وتموين الحفلات بتطوان', area: 'تطوان، مرتيل، المضيق، الفنيدق',
  draft: 'نسخة عمل: لم يُضَف رقم واتساب بعد.', soon: 'سيُضاف الرقم قريبًا',
  home: {
    desc: 'تُعدّ RESTAMUDA وجبات المدارس والشركات والمصحات والإدارات، وتموّن حفلاتكم في تطوان ومرتيل والمضيق والفنيدق.',
    h1: 'مطبخ تطوان، لفِرَقكم ولأفراحكم',
    lead: 'تُعدّ RESTAMUDA وجبات المؤسسات وموائد مناسباتكم، من تطوان إلى الفنيدق.',
    doors: [['لمؤسستكم', 'مدرسة أو شركة أو مصحة أو إدارة: وجبات منتظمة تراعي من سيتناولها.'], ['لمناسبتكم', 'عرس أو ندوة أو إفطار أو مأدبة عائلية: بوفيه أو أطباق على قدر ضيوفكم.']],
    whoH: 'لكل مائدة حاجاتها',
    whoP: 'التلميذ والعامل الليلي والمريض لا يأكلون في الوقت نفسه ولا الطعام نفسه. من هنا نبدأ.',
    localH: 'منتجات طازجة نشتريها من منطقتنا',
    localP: 'نطبخ في مطبخنا الخاص، بمنتجات طازجة من موردين محليين.',
    localA: 'طريقة عملنا',
    stepsH: 'من رسالتكم إلى أول خدمة',
    ctaH: 'أخبرونا كم سيكون عددكم', ctaP: 'نوع الخدمة والتاريخ وعدد الأشخاص: هذا يكفي للبداية.'
  },
  steps: [['تصفون حاجتكم', 'المكان وعدد الأشخاص والتاريخ أو وتيرة الوجبات.'], ['نتحدث معًا', 'المواعيد والحساسيات والميزانية: نضبط التفاصيل معكم.'], ['تتوصلون بعرض السعر', 'اقتراح مكتوب يناسب ما طلبتموه.'], ['نطبخ', 'تُحضَّر الوجبات في مطبخنا ثم تُقدَّم أو تُسلَّم.']],
  coll: {
    desc: 'وجبات للمدارس ودور الحضانة والشركات والمصانع والمصحات ودور الإقامة والإدارات بتطوان ونواحيها.',
    h1: 'وجبات منتظمة لمؤسستكم', lead: 'أنتم تهتمون بتلاميذكم أو فرقكم أو مرضاكم، ونحن نهتم بالمطبخ.',
    h2: 'أربعة قطاعات، وأربع طرق للخدمة',
    items: [['المدارس ودور الحضانة', 'وجبات تناسب سن الأطفال وإيقاع اليوم الدراسي.'], ['الشركات والمصانع', 'غداء الفرق، حتى خارج أوقات العمل المكتبية.'], ['المصحات ودور الإقامة', 'قوائم ملائمة وحميات خاصة نحددها مع طاقمكم.'], ['الإدارات', 'مخاطَب واحد لاستشاراتكم وحاجاتكم من الوجبات.']],
    askH: 'ما سنسألكم عنه', ask: ['عدد الوجبات في اليوم', 'أيام الخدمة وساعاتها', 'المكان والمساحة المتوفرة', 'الحميات والحساسيات الواجب مراعاتها']
  },
  trait: {
    desc: 'تموين الحفلات بتطوان: أعراس ومناسبات عائلية وفعاليات الشركات والإفطار وأطباق إلى المنزل.',
    h1: 'أنتم تستقبلون ونحن نطبخ', lead: 'من طبق للبيت إلى بوفيه عرس، نُعدّ المائدة لتبقوا مع ضيوفكم.',
    h2: 'ما هي المناسبة؟',
    items: [['الأعراس والحفلات العائلية', 'أعراس وخطوبات وعقائق وأعياد ميلاد.'], ['مناسبات الشركات', 'ندوات واستراحات قهوة وحفلات استقبال وافتتاح.'], ['رمضان والأعياد الدينية', 'إفطار وعيد ولقاءات عائلية حول مائدة كبيرة.'], ['أطباق إلى المنزل', 'أطباق جاهزة للمشاركة، نوصلها إلى بيتكم.']],
    askH: 'لإعداد عرض السعر', ask: ['التاريخ والمكان', 'عدد الضيوف', 'نوع الخدمة المطلوبة', 'الحساسيات الواجب ذكرها']
  },
  qual: {
    desc: 'مطبخ خاص ومنتجات طازجة محلية ومراعاة الحميات والحساسيات لدى RESTAMUDA.',
    h1: 'الأكل الجيد يبدأ قبل الطهي', lead: 'ما يهمنا: أن نعرف مصدر المنتجات ومكان طبخها.',
    h2: 'ما يمكنكم الاعتماد عليه',
    items: [['مطبخنا الخاص', 'تُحضَّر الوجبات عندنا.'], ['منتجات طازجة ومحلية', 'نشتري من موردي المنطقة حسب الموسم.'], ['الحميات والحساسيات', 'اذكروها في طلبكم: هي جزء من عرض السعر وليست تفصيلًا في آخر لحظة.']],
    askH: 'لديكم سؤال عن النظافة؟', askP: 'التحضير والحفظ والنقل: اسألونا قبل أي التزام. هذا حديث طبيعي عندما تأتمنون أحدًا على وجباتكم.'
  },
  cont: {
    desc: 'اطلبوا عرض سعر من RESTAMUDA عبر واتساب أو البريد الإلكتروني.',
    h1: 'لنتحدث عن وجباتكم', lead: 'املؤوا هذه الخانات وسيُفتح واتساب ورسالتكم مكتوبة.',
    kind: 'طلبكم يخص', kinds: ['مؤسسة', 'مناسبة'],
    service: 'نوع الخدمة', date: 'التاريخ أو موعد البداية', people: 'عدد الأشخاص', place: 'المكان', person: 'الاسم', note: 'تفاصيل (المواعيد، الحساسيات، الميزانية)',
    choose: 'اختر', send: 'المتابعة على واتساب', mail: 'أفضل الإرسال بالبريد الإلكتروني', privacy: 'هذا الموقع لا يحفظ أي شيء: رسالتكم تُرسل مباشرة من واتساب أو من بريدكم.',
    hello: 'السلام عليكم RESTAMUDA، أرغب في عرض سعر.', direct: 'للتواصل المباشر', zone: 'منطقة الخدمة', email: 'البريد الإلكتروني', addr: 'العنوان', hours: 'أوقات العمل'
  }
},
en: {
  name: 'English', locale: 'en_GB', city: 'Tetouan, Morocco',
  nav: ['Home', 'Contract catering', 'Event catering', 'Quality and hygiene', 'Contact'],
  skip: 'Skip to content', menu: 'Menu', langLabel: 'Language', quote: 'Request a quote', wa: 'Message us on WhatsApp', more: 'Find out more',
  tagline: 'Contract and event catering in Tetouan', area: "Tetouan, Martil, M'diq, Fnideq",
  draft: 'Working version: the WhatsApp number still has to be added.', soon: 'Number coming soon',
  home: {
    desc: "RESTAMUDA prepares meals for schools, companies, clinics and public bodies, and caters for events, in Tetouan, Martil, M'diq and Fnideq.",
    h1: 'Tetouan cooking, for your teams and your celebrations',
    lead: 'RESTAMUDA prepares meals for organisations and the table for your celebrations, from Tetouan to Fnideq.',
    doors: [['For your organisation', 'School, company, clinic or public body: regular meals planned around the people eating them.'], ['For your event', 'Wedding, seminar, iftar or family meal: a buffet or platters sized to your guest list.']],
    whoH: 'Every table has its own needs',
    whoP: 'A pupil, a night-shift worker and a patient eat neither at the same time nor the same food. That is where we start.',
    localH: 'Fresh produce, bought close to home',
    localP: 'We cook in our own kitchen, with fresh produce from suppliers in the region.',
    localA: 'How we work',
    stepsH: 'From your message to the first service',
    ctaH: 'Tell us how many you will be', ctaP: 'A service, a date and a number of people: that is enough to begin.'
  },
  steps: [['You describe the need', 'The place, the number of people, the date or how often you need meals.'], ['We talk it through', 'Timings, allergies, budget: we settle the details with you.'], ['You receive a quote', 'A written proposal that matches what you asked for.'], ['We cook', 'Meals are prepared in our kitchen, then served or delivered.']],
  coll: {
    desc: 'Meals for schools, nurseries, companies, factories, clinics, care homes and public bodies in and around Tetouan.',
    h1: 'Regular meals for your organisation', lead: 'You look after your pupils, your staff or your patients. We look after the kitchen.',
    h2: 'Four sectors, four ways to serve',
    items: [['Schools and nurseries', "Meals suited to the children's age and the rhythm of the school day."], ['Companies and factories', 'Lunch for your teams, including when the hours are not office hours.'], ['Clinics and care homes', 'Adapted menus and special diets, agreed with your staff.'], ['Public bodies', 'One contact for your consultations and your meal requirements.']],
    askH: 'What we will ask you', ask: ['The number of meals per day', 'Service days and times', 'The location and space on site', 'Diets and allergies to plan for']
  },
  trait: {
    desc: 'Catering in Tetouan for weddings, family celebrations, company events, iftar and platters delivered to your home.',
    h1: 'You host, we cook', lead: 'From a platter at home to a wedding buffet, we prepare the table so you can stay with your guests.',
    h2: 'What is the occasion?',
    items: [['Weddings and family celebrations', 'Weddings, engagements, naming ceremonies and birthdays.'], ['Company events', 'Seminars, coffee breaks, cocktail receptions and openings.'], ['Ramadan and religious holidays', 'Iftar, Eid and family gatherings around a big table.'], ['Platters at home', 'Dishes ready to share, delivered to your door.']],
    askH: 'To prepare your quote', ask: ['The date and place', 'The number of guests', 'The kind of service you want', 'Any allergies we should know about']
  },
  qual: {
    desc: "RESTAMUDA's own kitchen, fresh local produce, and care for diets and allergies.",
    h1: 'Good food starts before the cooking', lead: 'What matters to us: knowing where the produce comes from and where it is cooked.',
    h2: 'What you can count on',
    items: [['Our own kitchen', 'Meals are prepared on our premises.'], ['Fresh, local produce', 'We buy from suppliers in the region, according to the season.'], ['Diets and allergies', 'Mention them in your request: they are part of the quote, not a last-minute detail.']],
    askH: 'A question about hygiene?', askP: 'Preparation, storage, transport: ask us before you commit. It is a normal conversation to have when you trust someone with your meals.'
  },
  cont: {
    desc: 'Request a quote from RESTAMUDA by WhatsApp or email.',
    h1: "Let's talk about your meals", lead: 'Fill in these few lines and WhatsApp opens with your message already written.',
    kind: 'Your request is for', kinds: ['An organisation', 'An event'],
    service: 'Type of service', date: 'Date or preferred start', people: 'Number of people', place: 'Place', person: 'Your name', note: 'Details (timings, allergies, budget)',
    choose: 'Choose', send: 'Continue on WhatsApp', mail: 'Send by email instead', privacy: 'This site stores nothing: your message goes straight from WhatsApp or your email app.',
    hello: 'Hello RESTAMUDA, I would like a quote.', direct: 'Reach us directly', zone: 'Service area', email: 'Email', addr: 'Address', hours: 'Opening hours'
  }
}
};
