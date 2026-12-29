// Conectores y repasos de gramática. Textos y ejemplos propios, redactados para esta aplicación.
const Gram = (() => {
  // Conector, significado, ejemplo, traducción del ejemplo, nota
  const CON = {
    en: {
      "Añadir": [
        ["Moreover", "además", "The flat is small. Moreover, it has no windows.", "El piso es pequeño. Además, no tiene ventanas.", "Formal. Al principio de la frase y con coma."],
        ["As well as", "además de", "She speaks French as well as German.", "Habla francés además de alemán.", "Si sigue un verbo, va en -ing: as well as working."],
        ["Not to mention", "por no hablar de", "The trip was long, not to mention expensive.", "El viaje fue largo, por no hablar de lo caro.", ""],
      ],
      "Contrastar": [
        ["However", "sin embargo", "It was raining. However, we went out.", "Llovía. Sin embargo, salimos.", "Tras punto o punto y coma, y seguido de coma: no une dos frases como «but»."],
        ["Although", "aunque", "Although it was late, nobody left.", "Aunque era tarde, nadie se fue.", "Le sigue una frase con verbo."],
        ["Despite", "a pesar de", "Despite the rain, the match went on.", "A pesar de la lluvia, el partido siguió.", "Le sigue un nombre o -ing. Nunca «despite of»."],
        ["Whereas", "mientras que", "He loves the city, whereas she prefers the coast.", "A él le encanta la ciudad, mientras que ella prefiere la costa.", "Compara dos cosas; no indica tiempo."],
      ],
      "Causa": [
        ["Since", "ya que", "Since you are here, give me a hand.", "Ya que estás aquí, échame una mano.", "También significa «desde»."],
        ["Due to", "debido a", "The road is closed due to snow.", "La carretera está cortada debido a la nieve.", "Le sigue un nombre."],
        ["Thanks to", "gracias a", "Thanks to your help, we finished early.", "Gracias a tu ayuda, acabamos pronto.", ""],
      ],
      "Consecuencia": [
        ["Therefore", "por lo tanto", "The bridge is damaged and therefore unsafe.", "El puente está dañado y, por lo tanto, no es seguro.", "Formal."],
        ["So that", "para que", "Speak up so that everyone can hear.", "Habla más alto para que todos oigan.", "Expresa finalidad."],
        ["Otherwise", "si no, de lo contrario", "Write it down, otherwise you will forget it.", "Apúntalo; si no, se te olvidará.", ""],
      ],
      "Condición": [
        ["Unless", "a menos que", "I will not go unless you come with me.", "No iré a menos que vengas conmigo.", "Ya es negativo: el verbo va en afirmativo."],
        ["As long as", "siempre que", "You can stay as long as you keep quiet.", "Puedes quedarte siempre que no hagas ruido.", ""],
        ["In case", "por si", "Take an umbrella in case it rains.", "Coge un paraguas por si llueve.", "Con presente, no con «will»."],
      ],
      "Ordenar y concluir": [
        ["To begin with", "para empezar", "To begin with, let us look at the map.", "Para empezar, miremos el mapa.", ""],
        ["Meanwhile", "mientras tanto", "Cook the rice. Meanwhile, chop the onions.", "Cueza el arroz. Mientras tanto, pique las cebollas.", ""],
        ["In short", "en resumen", "In short, the plan failed.", "En resumen, el plan fracasó.", ""],
      ],
    },
    pt: {
      "Añadir": [
        ["Além disso", "además", "O hotel é barato. Além disso, fica perto da praia.", "El hotel es barato. Además, está cerca de la playa.", ""],
        ["Bem como", "así como", "Vieram os pais, bem como os avós.", "Vinieron los padres, así como los abuelos.", "Formal."],
        ["Inclusive", "incluso, de hecho", "Já estive lá, inclusive no ano passado.", "Ya he estado allí, de hecho el año pasado.", "Muy usado en Brasil."],
      ],
      "Contrastar": [
        ["No entanto", "sin embargo", "Estudou muito; no entanto, não passou.", "Estudió mucho; sin embargo, no aprobó.", ""],
        ["Embora", "aunque", "Embora esteja cansado, vou sair.", "Aunque estoy cansado, voy a salir.", "Siempre con subjuntivo."],
        ["Apesar de", "a pesar de", "Apesar de ser cedo, a rua está cheia.", "A pesar de ser temprano, la calle está llena.", "Le sigue un nombre o un infinitivo."],
        ["Enquanto", "mientras que, mientras", "Ele trabalha enquanto ela estuda.", "Él trabaja mientras ella estudia.", ""],
      ],
      "Causa": [
        ["Já que", "ya que", "Já que você chegou, vamos comer.", "Ya que has llegado, vamos a comer.", ""],
        ["Por causa de", "a causa de", "O voo atrasou por causa de uma tempestade.", "El vuelo se retrasó a causa de una tormenta.", "Se contrae: por causa do, por causa da."],
        ["Graças a", "gracias a", "Graças a você, deu tudo certo.", "Gracias a ti, todo salió bien.", ""],
      ],
      "Consecuencia": [
        ["Portanto", "por lo tanto", "Está tudo pago; portanto, pode entrar.", "Está todo pagado; por lo tanto, puede entrar.", "«Entretanto» engaña: suele significar «sin embargo»."],
        ["Para que", "para que", "Fale devagar para que eu entenda.", "Hable despacio para que yo entienda.", "Con subjuntivo."],
        ["Por isso", "por eso", "Choveu muito, por isso ficamos em casa.", "Llovió mucho, por eso nos quedamos en casa.", ""],
      ],
      "Condición": [
        ["A não ser que", "a no ser que", "Vou a pé, a não ser que chova.", "Voy a pie, a no ser que llueva.", "Con subjuntivo."],
        ["Desde que", "siempre que", "Pode levar o carro, desde que volte cedo.", "Puede llevarse el coche, siempre que vuelva pronto.", "Con subjuntivo. Con indicativo significa «desde que»."],
        ["Caso", "en caso de que", "Caso precise de ajuda, me ligue.", "En caso de que necesite ayuda, llámeme.", "Con subjuntivo y sin «que»."],
      ],
      "Ordenar y concluir": [
        ["Em primeiro lugar", "en primer lugar", "Em primeiro lugar, quero agradecer.", "En primer lugar, quiero dar las gracias.", ""],
        ["Assim que", "en cuanto", "Assim que chegar, eu aviso.", "En cuanto llegue, aviso.", "Con futuro de subjuntivo si habla del futuro."],
        ["Ou seja", "es decir", "Fecha aos domingos, ou seja, hoje.", "Cierra los domingos, es decir, hoy.", ""],
      ],
    },
    fr: {
      "Añadir": [
        ["De plus", "además", "Le vélo est pratique. De plus, il ne pollue pas.", "La bici es práctica. Además, no contamina.", ""],
        ["En outre", "además", "En outre, le musée est gratuit le dimanche.", "Además, el museo es gratis los domingos.", "Formal."],
        ["Ainsi que", "así como", "J'ai invité Paul ainsi que sa sœur.", "He invitado a Paul, así como a su hermana.", ""],
      ],
      "Contrastar": [
        ["Pourtant", "sin embargo", "Il fait froid, pourtant il sort sans manteau.", "Hace frío; sin embargo, sale sin abrigo.", "Marca algo que sorprende."],
        ["Bien que", "aunque", "Bien que la maison soit petite, elle est claire.", "Aunque la casa es pequeña, es luminosa.", "Con subjuntivo."],
        ["Malgré", "a pesar de", "Malgré le bruit, le bébé dort.", "A pesar del ruido, el bebé duerme.", "Le sigue un nombre, sin «de»."],
        ["Tandis que", "mientras que", "Il aime la mer tandis que je préfère la montagne.", "A él le gusta el mar, mientras que yo prefiero la montaña.", ""],
      ],
      "Causa": [
        ["Puisque", "ya que", "Puisque tu es là, aide-moi.", "Ya que estás aquí, ayúdame.", "La causa ya es conocida."],
        ["À cause de", "por culpa de", "Le train est en retard à cause de la neige.", "El tren llega con retraso por culpa de la nieve.", "Causa negativa o neutra. Si es positiva, «grâce à»."],
        ["Grâce à", "gracias a", "Grâce à toi, j'ai trouvé la rue.", "Gracias a ti, he encontrado la calle.", "Causa positiva."],
      ],
      "Consecuencia": [
        ["Donc", "así que, por tanto", "Je suis malade, donc je reste au lit.", "Estoy enfermo, así que me quedo en la cama.", ""],
        ["C'est pourquoi", "por eso", "Il pleut, c'est pourquoi nous prenons le métro.", "Llueve, por eso cogemos el metro.", ""],
        ["Afin de", "con el fin de", "Il économise afin de voyager.", "Ahorra con el fin de viajar.", "Con infinitivo. Con «que» lleva subjuntivo."],
      ],
      "Condición": [
        ["À condition que", "a condición de que", "Je viens à condition que tu conduises.", "Voy a condición de que conduzcas tú.", "Con subjuntivo."],
        ["Sinon", "si no, de lo contrario", "Dépêche-toi, sinon on va rater le bus.", "Date prisa; si no, vamos a perder el autobús.", ""],
        ["Au cas où", "por si", "Prends un pull au cas où il ferait froid.", "Coge un jersey por si hace frío.", "Con condicional."],
      ],
      "Ordenar y concluir": [
        ["D'abord", "primero", "D'abord, on coupe les légumes.", "Primero se cortan las verduras.", ""],
        ["Dès que", "en cuanto", "Appelle-moi dès que tu arrives.", "Llámame en cuanto llegues.", "Con indicativo."],
        ["Bref", "en resumen", "Bref, c'était une belle journée.", "En resumen, fue un buen día.", "Muy usado al hablar."],
      ],
    },
    es: {
      "Añadir": [
        ["Asimismo", "también, además", "Se arregló la fachada; asimismo, se pintó el patio.", "", "Formal. «Así mismo», separado, significa «de este mismo modo»."],
        ["Amén de", "además de", "Amén de caro, resultó inútil.", "", "Culto."],
      ],
      "Contrastar": [
        ["No obstante", "sin embargo", "El camino es corto; no obstante, conviene llevar agua.", "", "Entre punto y coma, o punto, y coma."],
        ["Si bien", "aunque", "Si bien es un pueblo pequeño, tiene dos teatros.", "", "Con indicativo."],
        ["Antes bien", "por el contrario", "No le molestó la broma; antes bien, la celebró.", "", "Suele seguir a una negación."],
      ],
      "Causa": [
        ["Habida cuenta de", "teniendo en cuenta", "Habida cuenta de la hora, dejaremos el resto para mañana.", "", "Con «de»."],
        ["Puesto que", "porque, ya que", "Puesto que nadie se opone, queda aprobado.", "", ""],
      ],
      "Consecuencia": [
        ["Por ende", "por tanto", "No hubo acuerdo y, por ende, tampoco firma.", "", "Culto."],
        ["De ahí que", "por eso", "Nació junto al mar, de ahí que lo eche de menos.", "", "Con subjuntivo."],
      ],
      "Condición": [
        ["Siempre y cuando", "con la condición de que", "Iremos andando, siempre y cuando no llueva.", "", "Con subjuntivo."],
        ["So pena de", "a riesgo de", "Hay que regarla a diario, so pena de que se seque.", "", "Culto."],
      ],
      "Ordenar y concluir": [
        ["A la sazón", "entonces, en aquel momento", "Lo dirigía su tío, a la sazón alcalde.", "", "No significa «a propósito»."],
        ["En definitiva", "en conclusión", "En definitiva, mereció la pena.", "", ""],
      ],
    },
  };

  // Repasos: id, título, regla, ejemplos, ejercicios [frase, correcta, otras, porqué]
  const REP = {
    en: [
      ["for-since", "For, since y ago", "«For» indica cuánto dura algo; «since», desde cuándo. Con ambos se usa el present perfect si la acción sigue. «Ago» sitúa algo terminado y va con pasado simple.", ["I have lived here for ten years.", "I have lived here since 2016.", "I moved here ten years ago."],
        [["I have known her ___ 2019.", "since", ["for", "ago", "during"], "2019 es el punto de partida."], ["We have waited ___ two hours.", "for", ["since", "ago", "from"], "Dos horas es una duración."], ["They left an hour ___.", "ago", ["for", "since", "during"], "«Ago» va detrás del tiempo y con pasado simple."]]],
      ["make-do", "Make y do", "«Make» se usa para lo que se crea o se produce; «do», para tareas y actividades. Muchas combinaciones se aprenden de memoria.", ["make a mistake, make a decision, make a noise", "do the dishes, do homework, do a favour"],
        [["He always ___ the same mistake.", "makes", ["does", "has", "takes"], "«Make a mistake» es combinación fija."], ["Could you ___ me a favour?", "do", ["make", "have", "get"], "«Do somebody a favour»."], ["We need to ___ a decision today.", "make", ["do", "give", "put"], "«Make a decision»."]]],
      ["perfect-past", "Present perfect o pasado simple", "Con un momento terminado (yesterday, last year, in 2010) se usa el pasado simple. Con experiencias sin fecha, o si el periodo sigue abierto, el present perfect. El español peninsular engaña en este punto.", ["I saw him yesterday.", "I have seen that film twice."],
        [["I ___ him last night.", "saw", ["have seen", "have saw", "seen"], "«Last night» es un momento terminado."], ["She ___ never been to Asia.", "has", ["is", "did", "was"], "Experiencia sin fecha: present perfect."], ["When ___ you arrive?", "did", ["have", "are", "were"], "«When» pide un momento concreto: pasado simple."]]],
      ["in-on-at", "In, on y at", "Tiempo: «at» con horas, «on» con días y fechas, «in» con meses, estaciones y años. Lugar: «at» punto, «on» superficie, «in» interior.", ["at six, on Monday, in July", "at the door, on the table, in the box"],
        [["The course starts ___ Monday.", "on", ["in", "at", "to"], "Días: «on»."], ["She was born ___ 1998.", "in", ["on", "at", "the"], "Años: «in»."], ["Let us meet ___ the bus stop.", "at", ["in", "of", "to"], "Un punto de encuentro: «at»."]]],
      ["ing-to", "Verbo con -ing o con to", "Tras preposición y tras verbos como enjoy, avoid, finish o suggest, va -ing. Tras want, decide, hope o agree, va «to». Con «stop» cambia el sentido.", ["I enjoy cooking.", "I decided to cook.", "He stopped smoking. / He stopped to smoke."],
        [["She avoided ___ about it.", "talking", ["to talk", "talk", "talked"], "«Avoid» lleva -ing."], ["They agreed ___ the bill.", "to pay", ["paying", "pay", "paid"], "«Agree» lleva «to»."], ["Thank you for ___.", "coming", ["to come", "come", "came"], "Tras preposición, siempre -ing."]]],
      ["say-tell", "Say y tell", "«Tell» necesita a quién se le dice; «say», no. Si «say» lleva persona, es con «to».", ["She told me the truth.", "She said that she was tired."],
        [["He ___ me that it was closed.", "told", ["said", "spoke", "talked"], "Hay persona sin «to»: «tell»."], ["What did she ___?", "say", ["tell", "speak", "told"], "No se indica a quién: «say»."], ["Can you ___ us a story?", "tell", ["say", "speak", "talk"], "«Tell a story», y además hay persona."]]],
      ["falsos-en", "Falsos amigos", "Se parecen al español, pero significan otra cosa.", ["actually: en realidad (no «actualmente»)", "library: biblioteca (no «librería»)", "embarrassed: avergonzado", "eventually: al final"],
        [["«Actually» significa ___.", "en realidad", ["actualmente", "activamente", "a diario"], "«Actualmente» es «currently»."], ["«Library» es una ___.", "biblioteca", ["librería", "estantería", "libreta"], "«Librería» es «bookshop»."], ["«Eventually» significa ___.", "al final", ["eventualmente", "a veces", "quizá"], "Indica que algo acaba ocurriendo."]]],
    ],
    pt: [
      ["contracciones", "Contracciones obligatorias", "Las preposiciones de, em y por se unen al artículo: do, da; no, na; pelo, pela. La preposición «a» con el artículo «a» da «à» (crase).", ["Moro no Rio. / Venho da praia.", "Passei pela ponte.", "Vou à feira."],
        [["O livro está ___ mesa.", "na", ["em a", "no", "da"], "em + a = na."], ["Venho ___ trabalho.", "do", ["de o", "no", "da"], "de + o = do."], ["Ela passou ___ parque.", "pelo", ["por o", "no o", "pela"], "por + o = pelo."]]],
      ["futuro-subj", "Futuro de subjuntivo", "Está vivo en portugués. Se usa tras quando, se, assim que o enquanto al hablar del futuro, donde el español pone presente.", ["Quando eu for ao Rio, te aviso.", "Se você quiser, vamos juntos."],
        [["Quando você ___, me avise.", "chegar", ["chega", "chegue", "chegou"], "Futuro de subjuntivo de «chegar»."], ["Se ___ tempo amanhã, passo aí.", "tiver", ["tenho", "tenha", "tinha"], "Futuro de subjuntivo de «ter»."], ["Quando eu ___ rico, compro um barco.", "for", ["sou", "seja", "era"], "Futuro de subjuntivo de «ser»."]]],
      ["ficar", "Ser, estar y ficar", "«Ficar» expresa cambio (quedarse, ponerse) y también la situación de los lugares, donde el español usa «estar».", ["O banco fica na esquina.", "Ela ficou triste."],
        [["Onde ___ a estação?", "fica", ["faz", "tem", "vai"], "Situación de un lugar: «ficar»."], ["Ele ___ nervoso quando ouviu a notícia.", "ficou", ["é", "ficar", "foi de"], "Cambio de estado: «ficar»."], ["Hoje eu ___ cansado.", "estou", ["sou", "tenho", "fico a"], "Estado pasajero: «estar»."]]],
      ["a-gente", "A gente", "En Brasil, «a gente» equivale a «nosotros» al hablar, pero el verbo va en tercera persona del singular.", ["A gente vai ao cinema.", "Nós vamos ao cinema."],
        [["A gente ___ amanhã.", "viaja", ["viajamos", "viajam", "viajo"], "Tercera persona del singular."], ["Nós ___ em casa.", "ficamos", ["fica", "ficam", "fico"], "Con «nós», primera del plural."], ["A gente ___ fome.", "está com", ["estamos com", "estão com", "estou com"], "«A gente» lleva singular; hambre se «está com»."]]],
      ["muito", "Muito, muita", "Ante nombre concuerda: muita gente, muitos dias. Ante adjetivo o adverbio no cambia: muito bonita.", ["Tenho muitos amigos.", "A casa é muito grande."],
        [["Há ___ gente na rua.", "muita", ["muito", "muitos", "mui"], "«Gente» es femenino singular."], ["Ela é ___ simpática.", "muito", ["muita", "muitas", "muitos"], "Ante adjetivo no cambia."], ["Faz ___ dias que chove.", "muitos", ["muito", "muita", "muitas"], "«Dias» es masculino plural."]]],
      ["artigo-pos", "Verbos sin preposición «a»", "En portugués el complemento directo de persona no lleva «a»: se dice «vi o João». Y «ir» más infinitivo va sin preposición: «vou comer».", ["Vi a Maria ontem.", "Vou estudar."],
        [["Vou ___ agora.", "sair", ["a sair", "de sair", "saindo a"], "Sin preposición entre «ir» y el infinitivo."], ["Conheço ___ Pedro.", "o", ["a", "ao", "para"], "Persona como complemento directo: sin «a»."], ["Eles vão ___ uma casa.", "comprar", ["a comprar", "de comprar", "comprando a"], "«Ir» más infinitivo directo."]]],
      ["falsos-pt", "Falsos amigos", "Tan cerca del español que engañan.", ["esquisito: raro", "polvo: pulpo", "apelido: apodo (en Brasil)", "borracha: goma", "vaso: maceta o jarrón"],
        [["«Esquisito» significa ___.", "raro", ["exquisito", "delicado", "sabroso"], "«Exquisito» se dice, por ejemplo, «delicioso»."], ["«Polvo» es un ___.", "pulpo", ["polvo", "pollo", "pozo"], "«Polvo» en español es «pó» o «poeira»."], ["En Brasil, «apelido» es el ___.", "apodo", ["apellido", "aplauso", "apoyo"], "«Apellido» es «sobrenome»."]]],
    ],
    fr: [
      ["cest-ilest", "C'est e il est", "«C'est» va ante nombre con determinante, nombre propio o pronombre. «Il est» o «elle est», ante adjetivo o profesión sin artículo.", ["C'est un médecin.", "Il est médecin.", "C'est Marie."],
        [["___ un bon film.", "C'est", ["Il est", "Il", "Est"], "Hay determinante: «c'est»."], ["Marie ? ___ professeure.", "Elle est", ["C'est", "Est", "Elle a"], "Profesión sin artículo: «elle est»."], ["Allô, ___ Paul.", "c'est", ["il est", "je", "il"], "Nombre propio: «c'est»."]]],
      ["en-y", "En e y", "«En» sustituye a lo que va con «de» y a cantidades; «y», a lo que va con «à» y a lugares. En español a menudo no se dicen.", ["Tu veux du pain ? J'en veux.", "Tu vas à Lyon ? J'y vais."],
        [["Tu penses à ton voyage ? Oui, j'___ pense.", "y", ["en", "le", "lui"], "«Penser à» una cosa: «y»."], ["Des pommes ? J'___ ai trois.", "en", ["y", "les", "le"], "Cantidad: «en»."], ["Il va à Paris ? Oui, il ___ va demain.", "y", ["en", "la", "lui"], "Lugar con «à»: «y»."]]],
      ["avoir-etre", "Pasado con avoir o être", "La mayoría de los verbos forman el passé composé con «avoir». Van con «être» los pronominales y un grupo de movimiento o cambio (aller, venir, partir, naître, rester…), y el participio concuerda con el sujeto.", ["J'ai mangé.", "Elle est partie.", "Nous nous sommes levés."],
        [["Elle ___ allée au marché.", "est", ["a", "ait", "va"], "«Aller» va con «être»."], ["Nous ___ mangé tard.", "avons", ["sommes", "sont", "êtes"], "«Manger» va con «avoir»."], ["Ils sont ___ hier.", "partis", ["parti", "partir", "partent"], "Con «être», el participio concuerda."]]],
      ["depuis", "Depuis, pendant e il y a", "«Depuis» con presente: acción que sigue. «Pendant»: duración cerrada. «Il y a»: hace, con pasado.", ["J'habite ici depuis dix ans.", "J'ai dormi pendant deux heures.", "Il est parti il y a une heure."],
        [["J'apprends le français ___ un an.", "depuis", ["il y a", "pour", "dans"], "Presente y la acción sigue: «depuis»."], ["Il est arrivé ___ dix minutes.", "il y a", ["pendant", "dans", "de"], "Hace diez minutos, con pasado."], ["Hier, j'ai marché ___ trois heures.", "pendant", ["il y a", "en train de", "dans"], "Duración ya cerrada."]]],
      ["partitivo", "El partitivo", "Ante una cantidad sin precisar se usa du, de la, de l' o des, aunque en español no haya nada. En negativa pasa a «de».", ["Je bois du café.", "Je ne bois pas de café."],
        [["Je mange ___ pain.", "du", ["de", "le de", "des"], "Cantidad sin precisar, masculino: «du»."], ["Il n'y a pas ___ lait.", "de", ["du", "le", "des"], "En negativa, «de»."], ["Elle boit ___ eau.", "de l'", ["du", "de la", "des"], "Ante vocal: «de l'»."]]],
      ["si-imparfait", "Si con imperfecto", "En la condición improbable, tras «si» va imperfecto, nunca condicional ni subjuntivo. El condicional va en la otra parte.", ["Si j'avais le temps, je viendrais."],
        [["Si j'___ riche, je voyagerais.", "étais", ["serais", "étant", "aurais"], "Tras «si», imperfecto."], ["Si tu venais, je ___ content.", "serais", ["étais", "sois", "serai été"], "La consecuencia va en condicional."], ["S'il ___ beau, on sortirait.", "faisait", ["ferait", "fasse", "faire"], "Tras «si», imperfecto."]]],
      ["relativos", "Qui, que, dont y où", "«Qui» es sujeto; «que», complemento directo; «dont» sustituye a lo que va con «de»; «où», lugar o momento.", ["L'homme qui parle.", "Le livre que je lis.", "Le film dont je parle.", "La ville où je vis."],
        [["C'est le film ___ je t'ai parlé.", "dont", ["que", "qui", "où"], "«Parler de»: «dont»."], ["La femme ___ chante est ma tante.", "qui", ["que", "dont", "où"], "Es el sujeto de «chante»."], ["Le jour ___ il est né.", "où", ["qui", "dont", "que"], "Momento: «où»."]]],
      ["falsos-fr", "Falsos amigos", "Se parecen al español, pero significan otra cosa.", ["constipé: estreñido", "entendre: oír", "gâteau: pastel", "nombre: número", "salir: ensuciar"],
        [["«Entendre» significa ___.", "oír", ["entender", "tender", "atender"], "«Entender» es «comprendre»."], ["«Gâteau» es un ___.", "pastel", ["gato", "gasto", "regalo"], "«Gato» es «chat»."], ["«Salir» significa ___.", "ensuciar", ["salir", "saltar", "salar"], "«Salir» es «sortir»."]]],
    ],
    es: [
      ["sino", "Sino y si no", "«Sino» corrige una negación. «Si no», separado, es condición.", ["No es rojo, sino granate.", "Si no vienes, avisa."],
        [["No fue ayer, ___ anteayer.", "sino", ["si no", "sinó", "pero"], "Corrige una negación."], ["___ llueve, saldremos.", "Si no", ["Sino", "Sí no", "Sinó"], "Es una condición."], ["No solo canta, ___ que también baila.", "sino", ["si no", "pero", "mas"], "«No solo…, sino que también»."]]],
      ["porque", "Porqué, por qué, porque", "«Por qué» pregunta. «Porque» responde. «El porqué» es nombre. «Por que» equivale a «por el que».", ["¿Por qué lloras? Porque sí.", "No entiendo el porqué."],
        [["No sé ___ se fue.", "por qué", ["porque", "porqué", "por que"], "Pregunta indirecta."], ["Explicó el ___ de su marcha.", "porqué", ["por qué", "porque", "por que"], "Es un nombre: lleva artículo."], ["Se fue ___ tenía prisa.", "porque", ["por qué", "porqué", "por que"], "Introduce la causa."]]],
      ["deber", "Deber y deber de", "«Deber» más infinitivo expresa sobre todo obligación, y también vale para suponer. «Deber de» expresa normalmente suposición; con sentido de obligación es mucho menos frecuente. Para no dudar: «debe» obliga y «debe de» supone.", ["Debes pagar la multa.", "Deben de ser las ocho."],
        [["Es obligatorio: ___ firmar aquí.", "debe", ["debe a", "debe que", "debe por"], "Para la obligación, lo recomendable es «deber» sin «de»."], ["No contesta: ___ estar dormido.", "debe de", ["debe a", "debe que", "debe en"], "Suposición."]]],
      ["aun", "Aún y aun", "«Aún» equivale a «todavía». «Aun» equivale a «incluso».", ["Aún no ha llegado.", "Aun cansado, siguió."],
        [["___ no lo he leído.", "Aún", ["Aun", "Haun", "Áun"], "Equivale a «todavía»."], ["___ sin dinero, viajó mucho.", "Aun", ["Aún", "Áun", "Haun"], "Equivale a «incluso»."]]],
      ["haber", "Haber impersonal", "Cuando «haber» indica existencia va siempre en singular, aunque lo que sigue sea plural.", ["Había muchos coches.", "Hubo varios heridos."],
        [["El año pasado ___ dos incendios.", "hubo", ["hubieron", "habieron", "han habido"], "Impersonal: singular."], ["Mañana ___ varias reuniones.", "habrá", ["habrán", "haberán", "habrían"], "Impersonal: singular."], ["Espero que ___ sitio.", "haya", ["halla", "haiga", "aya"], "«Halla» es de «hallar»."]]],
      ["dequeismo", "De que y que", "La prueba es preguntar: si la pregunta lleva «de», la respuesta también. «¿De qué estás seguro?»: «estoy seguro de que…». «¿Qué piensas?»: «pienso que…».", ["Me alegro de que vengas.", "Creo que vendrá."],
        [["Estoy seguro ___ vendrá.", "de que", ["que", "en que", "a que"], "Seguro de algo."], ["Pienso ___ tienes razón.", "que", ["de que", "en que", "a que"], "Se piensa algo, sin «de»."], ["Me di cuenta ___ era tarde.", "de que", ["que", "en que", "a que"], "Darse cuenta de algo."]]],
    ],
  };

  const NAMES = { es: "español", en: "inglés", pt: "portugués", fr: "francés" };
  const key = s => String(s).normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[’']/g, "'").trim();
  const conns = l => Object.entries(CON[l]).flatMap(([f, list]) => list.map(([w, m, x, xt, n]) => ({ l, k: "g:" + key(w), w, f, m, x, xt, n, d: m, gram: "con" })));
  const reviews = l => REP[l].map(([id, t, r, e, q]) => ({ l, id, t, r, e, items: q.map(([text, ok, no, why], i) => ({ l, k: "r:" + id + ":" + i, w: t, t, r, text, ok, no, why, d: r, gram: "rep", id })) }));
  const items = Object.keys(CON).flatMap(l => [...conns(l), ...reviews(l).flatMap(r => r.items)]);
  const shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const GAP = "_____";
  // Pregunta de un conector: su ejemplo con hueco. Las otras opciones son de otra función, para que solo valga una
  const make = (x, rnd = Math.random) => {
    const q = { type: x.gram === "con" ? "con" : "reg", l: x.l, k: x.k, w: x.w };
    if (x.gram === "con") {
      const i = x.x.toLowerCase().indexOf(x.w.toLowerCase()), first = i === 0, low = w => (first ? w : w[0].toLowerCase() + w.slice(1));
      const wrong = shuffle(items.filter(y => y.gram === "con" && y.l === x.l && y.f !== x.f && y.m !== x.m), rnd), out = [], used = new Set();
      for (const y of wrong) if (!used.has(y.f) && out.length < 3) { used.add(y.f); out.push(low(y.w)); }
      q.text = x.x.slice(0, i) + GAP + x.x.slice(i + x.w.length); q.clue = x.xt || "Significa: " + x.m;
      q.options = shuffle([low(x.w), ...out], rnd); q.right = q.options.indexOf(low(x.w));
    } else { q.text = x.text.replace("___", GAP); q.options = shuffle([x.ok, ...x.no], rnd); q.right = q.options.indexOf(x.ok); q.why = x.why; }
    return q;
  };
  return { conns, reviews, items, make, NAMES };
})();
if (typeof module !== "undefined") module.exports = Gram;
