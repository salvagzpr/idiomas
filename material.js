// Falsos amigos, verbos, preposiciones y expresiones. Textos y ejemplos propios, redactados para esta aplicación.
// Una línea por ficha y campos separados por «|». Lo que va entre llaves es lo que se pregunta.
const Mat = (() => {
  const T = s => s.trim().split("\n").map(x => x.trim().split("|"));
  // FALSOS AMIGOS: palabra | significado | a qué se parece | cómo se dice eso | ejemplo | traducción
  const FAL = {
    en: T(`
Actually|en realidad|actualmente|currently|He looks young, but he is actually fifty.|Parece joven, pero en realidad tiene cincuenta años.
Embarrassed|avergonzado|embarazada|pregnant|I was embarrassed by my mistake.|Me dio vergüenza mi error.
Library|biblioteca|librería|bookshop|You can borrow it from the library.|Puedes sacarlo de la biblioteca.
Exit|salida|éxito|success|The exit is on the left.|La salida está a la izquierda.
Carpet|alfombra, moqueta|carpeta|folder|There is a stain on the carpet.|Hay una mancha en la alfombra.
Constipated|estreñido|constipado, resfriado|having a cold|The baby is constipated.|El bebé está estreñido.
Eventually|al final, con el tiempo|eventualmente|occasionally|Eventually, they found the way home.|Al final encontraron el camino a casa.
Sensible|sensato|sensible|sensitive|That was a sensible decision.|Fue una decisión sensata.
Assist|ayudar|asistir a un acto|attend|A nurse assisted the surgeon.|Una enfermera ayudó al cirujano.
Realize|darse cuenta|realizar|carry out|I did not realize it was so late.|No me di cuenta de que era tan tarde.
Support|apoyar|soportar|bear|My family supports me.|Mi familia me apoya.
Fabric|tela|fábrica|factory|This fabric is very soft.|Esta tela es muy suave.
Sympathetic|comprensivo|simpático|friendly|The boss was sympathetic when I was ill.|El jefe fue comprensivo cuando estuve enfermo. A veces se dice también de quien cae bien.
Argument|discusión, riña|argumento de una película|plot|They had an argument about money.|Tuvieron una discusión por dinero.
Lecture|conferencia, clase|lectura|reading|The lecture lasted two hours.|La conferencia duró dos horas.
Pretend|fingir|pretender|intend|He pretended to be asleep.|Fingió estar dormido.
Large|grande|largo|long|They live in a large house.|Viven en una casa grande.
Billion|mil millones|billón|trillion|The project cost a billion euros.|El proyecto costó mil millones de euros.
Advertisement|anuncio|advertencia|warning|I saw the advertisement in the paper.|Vi el anuncio en el periódico.
Compromise|acuerdo en el que todos ceden|compromiso|commitment|After hours of talks they reached a compromise.|Tras horas de conversación llegaron a un punto intermedio.
Deception|engaño|decepción|disappointment|The whole plan was based on deception.|Todo el plan se basaba en el engaño.
Policy|política, norma|policía|police|It is company policy to reply within a day.|Es norma de la empresa contestar en un día.`),
    pt: T(`
Esquisito|raro, extraño|exquisito|delicioso|Que barulho esquisito!|¡Qué ruido tan raro! El sentido de «refinado» existe, pero es raro.
Borracha|goma de borrar|borracha|bêbada|Me empresta a borracha?|¿Me prestas la goma?
Polvo|pulpo|polvo|pó|Comemos polvo na praia.|Comimos pulpo en la playa.
Vaso|maceta, jarrón|vaso|copo|O vaso de flores caiu da janela.|La maceta se cayó de la ventana.
Copo|vaso|copo de nieve|floco|Quero um copo de água.|Quiero un vaso de agua.
Apelido|apodo|apellido|sobrenome|O apelido dele é Beto.|Su apodo es Beto. En Portugal, en cambio, es el apellido.
Escritório|oficina, despacho|escritorio, mesa|escrivaninha|Trabalho num escritório no centro.|Trabajo en una oficina del centro.
Oficina|taller|oficina|escritório|O carro está na oficina.|El coche está en el taller.
Largo|ancho|largo|comprido|O rio é muito largo aqui.|El río es muy ancho aquí.
Sobremesa|postre|charla tras la comida|conversa depois do almoço|De sobremesa, quero pudim.|De postre, quiero flan.
Cachorro|perro|cachorro|filhote|O cachorro late muito.|El perro ladra mucho. Así en Brasil; en Portugal es la cría.
Salsa|perejil|salsa|molho|Falta salsa no peixe.|Le falta perejil al pescado.
Pegar|coger|pegar con cola|colar|Vou pegar o ônibus.|Voy a coger el autobús.
Brincar|jugar, bromear|brincar|pular|As crianças brincam no parque.|Los niños juegan en el parque.
Rato|ratón|rato|momento|Tem um rato na cozinha.|Hay un ratón en la cocina.
Cena|escena|cena|jantar|A última cena do filme é linda.|La última escena de la película es preciosa.
Acordar|despertarse|acordarse|lembrar|Eu acordo às sete.|Me despierto a las siete.
Tirar|quitar, sacar|tirar a la basura|jogar fora|Pode tirar os sapatos.|Puede quitarse los zapatos.
Engraçado|gracioso|engrasado|engordurado|Ele é muito engraçado.|Es muy gracioso.
Balcão|mostrador|balcón|varanda|Pague no balcão, por favor.|Pague en el mostrador, por favor. También puede ser un balcón, sobre todo en Portugal.
Férias|vacaciones|ferias|feiras|Estou de férias em julho.|Estoy de vacaciones en julio.
Embaraçada|avergonzada, incómoda|embarazada|grávida|Ela ficou embaraçada com a pergunta.|La pregunta la incomodó. Popularmente también se dice de la embarazada, pero lo normal es «grávida».`),
    fr: T(`
Entendre|oír|entender|comprendre|J'entends la mer.|Oigo el mar.
Subir|sufrir, padecer|subir|monter|Il a subi une opération.|Ha sufrido una operación.
Nombre|número, cantidad|nombre|nom|Un grand nombre de gens sont venus.|Vino un gran número de personas.
Salir|ensuciar|salir|sortir|Ne salis pas la nappe !|¡No ensucies el mantel!
Quitter|dejar, abandonar|quitar|enlever|Elle quitte la maison à huit heures.|Sale de casa a las ocho.
Attendre|esperar|atender|s'occuper de|J'attends le bus.|Espero el autobús.
Gâteau|pastel|gato|chat|Le gâteau est au chocolat.|El pastel es de chocolate.
Carte|mapa, tarjeta|carta|lettre|Regarde la carte de la région.|Mira el mapa de la región.
Constipé|estreñido|constipado, resfriado|enrhumé|Le bébé est constipé.|El bebé está estreñido.
Timbre|sello|timbre de la puerta|sonnette|Il manque un timbre sur l'enveloppe.|Falta un sello en el sobre.
Équipage|tripulación|equipaje|bagages|L'équipage a salué les passagers.|La tripulación saludó a los pasajeros.
Large|ancho|largo|long|La rue est très large.|La calle es muy ancha.
Discuter|charlar, hablar|discutir, reñir|se disputer|Nous avons discuté toute la soirée.|Estuvimos charlando toda la noche.
Depuis|desde|después|après|J'habite ici depuis mai.|Vivo aquí desde mayo.
Habitation|vivienda|habitación|chambre|Le prix des habitations augmente.|El precio de las viviendas sube.
Placer|colocar|placer|plaisir|Il faut placer la chaise ici.|Hay que colocar la silla aquí.
Contester|cuestionar, impugnar|contestar|répondre|Il conteste la décision.|Impugna la decisión.
Rester|quedarse|restar|soustraire|Je reste à la maison.|Me quedo en casa.
Bigote|beata, santurrona|bigote|moustache|Sa tante est un peu bigote.|Su tía es un poco santurrona.
Enfermer|encerrar|enfermar|tomber malade|Il a enfermé le chien.|Ha encerrado al perro.
Pourtant|sin embargo|por lo tanto|donc|Il pleut, pourtant il sort.|Llueve y, sin embargo, sale.
Demander|pedir, preguntar|demandar ante un juez|poursuivre en justice|Je voudrais demander l'addition.|Quisiera pedir la cuenta.`),
    // En español, palabras que se confunden: palabra | significado | la otra | su significado | ejemplo | ejemplo de la otra
    es: T(`
Infligir|causar un daño o imponer un castigo|Infringir|incumplir una norma|El tribunal le {infligió} un duro castigo.|El conductor {infringió} el código de circulación.
Absolver|declarar libre de culpa|Absorber|atraer y retener un líquido|La jueza {absolvió} al acusado.|La esponja {absorbió} toda el agua.
Adoptar|tomar una decisión, hacer propio|Adaptar|ajustar una cosa a otra|El pleno {adoptó} una medida urgente.|El director {adaptó} la novela al cine.
Prever|ver con anticipación|Proveer|suministrar lo necesario|Nadie {previó} la tormenta.|El almacén {proveyó} de víveres al barco.
Aptitud|capacidad|Actitud|disposición de ánimo|Tiene una gran {aptitud} para el dibujo.|Mantuvo una {actitud} hostil durante la reunión.
Perjuicio|daño|Prejuicio|opinión previa sin fundamento|La sequía causó un grave {perjuicio} al campo.|Juzgar a alguien sin conocerlo es un {prejuicio}.
Inerme|sin armas ni defensa|Inerte|sin vida o sin movimiento|La población, {inerme}, no pudo defenderse.|El motor quedó {inerte}, sin moverse.
Deshecho|descompuesto o agotado|Desecho|residuo|Tras la mudanza estaba {deshecho} de cansancio.|El {desecho} de la fábrica acabó en el río.
Espiar|observar en secreto|Expiar|purgar una culpa|Contrataron a alguien para {espiar} al rival.|Quiso {expiar} sus culpas con buenas obras.
Espirar|expulsar el aire|Expirar|acabar un plazo, morir|Al {espirar}, se vacían los pulmones.|El plazo va a {expirar} mañana.
Sesión|reunión o función|Cesión|entrega de un bien o un derecho|La {sesión} de la tarde empieza a las seis.|Firmaron la {cesión} de los terrenos al ayuntamiento.
Abertura|hueco o grieta|Apertura|acción de abrir o inaugurar|Se coló por una {abertura} del muro.|La {apertura} del museo será en mayo.
Especie|conjunto de seres semejantes|Especia|condimento|El lince es una {especie} protegida.|El azafrán es una {especia} muy cara.
Eminente|que sobresale en su campo|Inminente|que está a punto de ocurrir|Consultó a un {eminente} cirujano.|El derrumbe era {inminente}: ya caían piedras.
Relevar|sustituir a alguien|Revelar|descubrir lo oculto|Un guardia vino a {relevar} a su compañero.|No quiso {revelar} el secreto.
Carabela|barco de vela antiguo|Calavera|cráneo|La {carabela} zarpó al amanecer.|La bandera pirata llevaba una {calavera}.
Accesible|de fácil acceso|Asequible|que se puede pagar o conseguir|La playa es {accesible} en silla de ruedas.|Busca un piso {asequible} para su sueldo.
Óbice|obstáculo|Ápice|parte mínima|Eso no es {óbice} para seguir.|No cedió ni un {ápice}.
Latente|oculto, sin manifestarse|Patente|claro, visible|El virus sigue {latente}, sin dar síntomas.|Su enfado era {patente}: todos lo notaron.`),
  };
  // VERBOS: verbo | significado | formas | frase | formas falsas | traducción o nota
  const VER = {
    en: T(`
Bring|traer|bring · brought · brought|She {brought} a cake.|bringed,brang|Trajo una tarta.
Buy|comprar|buy · bought · bought|We {bought} the tickets online.|buyed,brought|Compramos las entradas por internet.
Catch|coger, atrapar|catch · caught · caught|He {caught} the last train.|catched,cought|Cogió el último tren.
Teach|enseñar|teach · taught · taught|My aunt {taught} me to swim.|teached,thought|Mi tía me enseñó a nadar.
Choose|elegir|choose · chose · chosen|Yesterday she {chose} the blue one.|choosed,chosen|Ayer eligió el azul.
Drink|beber|drink · drank · drunk|Who has {drunk} my coffee?|drank,drinked|¿Quién se ha bebido mi café?
Begin|empezar|begin · began · begun|The film {began} late.|begun,beginned|La película empezó tarde.
Write|escribir|write · wrote · written|I have {written} to the council.|wrote,writen|He escrito al ayuntamiento.
Drive|conducir|drive · drove · driven|They {drove} all night.|drived,driven|Condujeron toda la noche.
Fall|caer|fall · fell · fallen|Prices {fell} last year.|felt,falled|Los precios cayeron el año pasado.
Feel|sentir|feel · felt · felt|I {felt} better after a walk.|fell,feeled|Me sentí mejor tras un paseo.
Lie|tumbarse, yacer|lie · lay · lain|The dog {lay} on the rug all morning.|laid,lied|El perro estuvo tumbado en la alfombra toda la mañana. «Lied» es de «mentir» y «laid», de «lay» (poner).
Rise|subir|rise · rose · risen|The river {rose} two metres.|rised,risen|El río subió dos metros.
Steal|robar|steal · stole · stolen|My bike was {stolen}.|stole,stealed|Me robaron la bici.
Swim|nadar|swim · swam · swum|She {swam} across the lake.|swum,swimmed|Cruzó el lago a nado.
Throw|lanzar|throw · threw · thrown|He {threw} the ball to me.|throwed,thrown|Me lanzó la pelota.
Wear|llevar puesto|wear · wore · worn|I have never {worn} a tie.|wore,weared|Nunca he llevado corbata.
Shake|agitar|shake · shook · shaken|They {shook} hands.|shaked,shaken|Se dieron la mano.
Cut|cortar|cut · cut · cut|Yesterday he {cut} his finger.|cutted,cuted|Ayer se cortó un dedo.
Spend|gastar, pasar tiempo|spend · spent · spent|We {spent} a week in Rome.|spended,spendt|Pasamos una semana en Roma.
Seek|buscar|seek · sought · sought|They {sought} shelter from the storm.|seeked,seeken|Buscaron refugio de la tormenta.
Forget|olvidar|forget · forgot · forgotten|I {forgot} her name.|forgotten,forgetted|Olvidé su nombre.
Tear|rasgar|tear · tore · torn|She {tore} the letter in two.|teared,torn|Rompió la carta en dos.
Freeze|congelar|freeze · froze · frozen|The pipes {froze} last night.|freezed,frozen|Las tuberías se congelaron anoche.`),
    pt: T(`
Ter|tener|eu tive · ele teve · se eu tiver|Ontem eu {tive} uma ideia.|teve,tevi|Ayer tuve una idea.
Fazer|hacer|eu fiz · ele fez · se eu fizer|Eu {fiz} um bolo ontem.|fez,fazi|Ayer hice un bizcocho.
Estar|estar|eu estive · ele esteve · se eu estiver|Eu {estive} em Lisboa no ano passado.|esteve,estivi|Estuve en Lisboa el año pasado.
Vir|venir|eu vim · ele veio · se eu vier|Ela {veio} de ônibus.|vim,viu|Vino en autobús.
Ver|ver|eu vi · ele viu · se eu vir|Você já {viu} esse filme?|veio,vi|¿Ya has visto esa película?
Pôr|poner|eu pus · ele pôs · se eu puser|Eu {pus} a chave na gaveta.|pôs,ponhi|Puse la llave en el cajón.
Trazer|traer|eu trouxe · ele trouxe · se eu trouxer|Ela {trouxe} um presente.|trazeu,trouxi|Trajo un regalo.
Dizer|decir|eu disse · ele disse · se eu disser|Eu não {disse} nada.|dizi,dissi|No dije nada.
Querer|querer|eu quis · ele quis · se eu quiser|Ele não {quis} sair.|quiz,quereu|No quiso salir. Con s: «quiz» es un juego de preguntas.
Poder|poder|eu pude · ele pôde · se eu puder|Ontem ela não {pôde} vir.|pude,podeu|Ayer no pudo venir.
Saber|saber|eu soube · ele soube · se eu souber|Eu {soube} da notícia hoje.|sabi,soubi|Me he enterado hoy de la noticia.
Ir|ir|eu fui · ele foi · se eu for|Ontem ela {foi} ao mercado.|fui,iu|Ayer fue al mercado.
Dar|dar|eu dei · ele deu · se eu der|Ele me {deu} um livro.|dei,dou|Me dio un libro.
Haver|haber|há · houve · havia|Ontem {houve} dois acidentes na estrada.|houveram,haveu|Ayer hubo dos accidentes en la carretera. Con el sentido de existir va siempre en singular.
Ser (futuro de subjuntivo)|ser|quando eu for · quando nós formos|Quando eu {for} velho, vou morar na praia.|ser,sou|Cuando sea viejo, viviré en la playa.
Ter (futuro de subjuntivo)|tener|se eu tiver · se nós tivermos|Se eu {tiver} tempo, passo aí.|ter,terei|Si tengo tiempo, me paso por ahí.
Vir (futuro de subjuntivo)|venir|quando eu vier · quando nós viermos|Quando você {vier}, traga o livro.|vir,virá|Cuando vengas, trae el libro.
Fazer (futuro de subjuntivo)|hacer|se fizer · se fizermos|Se {fizer} sol, vamos à praia.|fazer,fará|Si hace sol, vamos a la playa.
Escrever|escribir|escrevo · escrevi · escrito|O livro foi {escrito} em 1950.|escrevido,escrivido|El libro fue escrito en 1950.
Sentir|sentir|eu sinto · ele sente|Eu {sinto} frio.|sento,sente|Tengo frío.
Dormir|dormir|eu durmo · ele dorme|Eu {durmo} cedo.|dormo,dorme|Me duermo temprano.`),
    fr: T(`
Avoir|tener, haber|j'ai · j'ai eu · j'aurai|J'ai {eu} de la chance.|avu,été|He tenido suerte.
Être|ser, estar|je suis · j'ai été · je serai|Il a {été} malade.|eu,êtu|Ha estado enfermo.
Prendre|tomar, coger|je prends · j'ai pris · je prendrai|Elle a {pris} le train.|prendu,prise|Ha cogido el tren.
Mettre|poner|je mets · j'ai mis · je mettrai|J'ai {mis} la table.|mettu,mettré|He puesto la mesa.
Pouvoir|poder|je peux · j'ai pu · je pourrai|Je n'ai pas {pu} venir.|pouvu,peu|No he podido venir.
Vouloir|querer|je veux · il veut · j'ai voulu|Il {veut} partir.|veux,voule|Quiere irse.
Savoir|saber|je sais · j'ai su · je saurai|Je n'ai pas {su} répondre.|savu,sais|No he sabido contestar.
Voir|ver|je vois · j'ai vu · je verrai|Tu as {vu} ce film ?|voyé,voit|¿Has visto esta película?
Boire|beber|je bois · j'ai bu · nous buvons|Il a {bu} un café.|boit,buvé|Se ha tomado un café.
Lire|leer|je lis · j'ai lu · je lirai|J'ai {lu} ce roman.|lit,lisé|He leído esa novela.
Écrire|escribir|j'écris · j'ai écrit · nous écrivons|Elle a {écrit} une lettre.|écrivé,écrite|Ha escrito una carta.
Ouvrir|abrir|j'ouvre · j'ai ouvert · j'ouvrirai|Il a {ouvert} la fenêtre.|ouvri,ouvrit|Ha abierto la ventana.
Naître|nacer|je nais · je suis né · il naquit|Elle est {née} à Lyon.|naîtrée,naissée|Nació en Lyon.
Mourir|morir|je meurs · il est mort · je mourrai|Il est {mort} en 1885.|mouru,mourut|Murió en 1885.
Vivre|vivir|je vis · j'ai vécu · je vivrai|Ils ont {vécu} à Paris.|vivu,vit|Han vivido en París.
Venir|venir|je viens · je suis venu · je viendrai|Elles sont {venues} hier.|venu,viennent|Vinieron ayer. Con «être», el participio concuerda.
Devoir|deber, tener que|je dois · j'ai dû · je devrai|J'ai {dû} partir.|devu,dois|He tenido que irme.
Recevoir|recibir|je reçois · j'ai reçu · je recevrai|J'ai {reçu} ton message.|recevu,reçois|He recibido tu mensaje.
Aller (futuro)|ir|j'irai · tu iras · nous irons|Demain, nous {irons} à la plage.|allerons,irez|Mañana iremos a la playa.
Être (futuro)|ser, estar|je serai · tu seras · il sera|Tu {seras} en retard.|êtras,sera|Llegarás tarde.
Avoir (futuro)|tener|j'aurai · tu auras · il aura|Tu {auras} froid.|avoiras,aura|Tendrás frío.
Faire|hacer|je fais · vous faites · ils font|Vous {faites} du bruit.|faisez,font|Hacéis ruido.
Dire|decir|je dis · vous dites · ils disent|Vous {dites} la vérité.|disez,disent|Decís la verdad.
Envoyer (futuro)|enviar|j'enverrai · tu enverras|Demain, je t'{enverrai} un message.|envoyerai,envoierai|Mañana te enviaré un mensaje.`),
    es: T(`
Andar|pretérito|anduve · anduviste · anduvo|Ayer {anduvimos} diez kilómetros.|andamos,andemos|En la norma culta, el pretérito es irregular, como el de «tener».
Conducir|pretérito|conduje · condujiste · condujo|Él {condujo} toda la noche.|condució,condujió|Como todos los verbos en -ducir.
Caber|presente|quepo · cabes · cabe|Yo no {quepo} en este coche.|cabo,cabio|
Satisfacer|pretérito|satisfice · satisfizo · satisficieron|La respuesta no {satisfizo} a nadie.|satisfació,satisfajo|Se conjuga como «hacer».
Prever|pretérito|preví · previó · previeron|Nadie {previó} la sequía.|preveyó,previyó|Se conjuga como «ver», no como «proveer».
Proveer|pretérito|proveí · proveyó · proveyeron|La cooperativa {proveyó} el grano.|provió,proveió|Se conjuga como «leer».
Erguir|pretérito|erguí · irguió · irguieron|El caballo se {irguió} de golpe.|erguió,yerguió|En presente, «yergo».
Asir|presente|asgo · ases · ase|Yo {asgo} la cuerda con fuerza.|aso,asio|
Bendecir|pretérito|bendije · bendijo · bendijeron|El párroco {bendijo} los campos.|bendició,bendeció|El futuro, en cambio, es regular: «bendecirá».
Contradecir|pretérito|contradije · contradijo · contradijeron|Los datos {contradijeron} al experto.|contradecieron,contradijieron|
Traducir|pretérito|traduje · tradujo · tradujeron|Yo {traduje} el texto.|traducí,tradují|
Traer|pretérito|traje · trajo · trajeron|Ayer {trajeron} la mesa.|trajieron,traieron|Tras la j desaparece la i.
Haber|pretérito impersonal|hay · hubo · habrá|Ayer {hubo} muchos retrasos.|hubieron,habieron|Con el sentido de existir va siempre en singular.
Apretar|subjuntivo|aprieto · apriete · apretemos|No {aprietes} tanto el tornillo.|apretes,aprietas|
Soldar|presente|sueldo · sueldas · suelda|El herrero {suelda} las piezas.|solda,suolda|Diptonga, como «contar».
Forzar|subjuntivo|fuerzo · fuerce · forcemos|No {fuerces} la cerradura.|forces,fuerzes|Diptonga, y la z pasa a c ante e.
Poder|gerundio|puedo · pudo · pudiendo|Aun {pudiendo} elegir, no lo hizo.|podiendo,puediendo|
Tañer|pretérito|tañí · tañó · tañeron|Al alba {tañeron} las campanas.|tañieron,tañaron|Tras la ñ desaparece la i.
Querer|futuro|querré · querrás · querrá|Mañana {querrá} descansar.|quererá,quedrá|`),
  };
  // PREPOSICIONES: expresión | significado | frase | falsas | traducción o nota
  const PRE = {
    en: T(`
Depend on|depender de|It depends {on} the weather.|of,from|Depende del tiempo.
Listen to|escuchar|Listen {to} this song.|at,of|Escucha esta canción.
Arrive at|llegar a un sitio|We arrived {at} the station.|to,for|Llegamos a la estación. Nunca «arrive to».
Arrive in|llegar a una ciudad o un país|They arrived {in} London.|to,for|Llegaron a Londres.
Good at|ser bueno en|She is good {at} chess.|on,for|Se le da bien el ajedrez.
Interested in|interesado en|I am interested {in} birds.|on,for|Me interesan las aves.
Married to|casado con|He is married {to} a doctor.|with,at|Está casado con una médica.
Think of|opinar de|What do you think {of} the film?|in,on|¿Qué te parece la película?
Look for|buscar|I am looking {for} my keys, have you seen them?|to,by|Busco mis llaves, ¿las has visto?
Wait for|esperar|We are waiting {for} the bus.|to,of|Esperamos el autobús.
Afraid of|tener miedo de|He is afraid {of} spiders.|to,from|Le dan miedo las arañas.
Responsible for|responsable de|Who is responsible {for} this?|of,from|¿Quién es el responsable de esto?
Belong to|pertenecer a|This belongs {to} my sister.|of,at|Esto es de mi hermana.
Apologize for|pedir perdón por|He apologized {for} the delay.|of,by|Pidió disculpas por el retraso.
Spend on|gastar en|He spends too much {on} clothes.|in,at|Gasta demasiado en ropa.
Full of|lleno de|The bag is full {of} books.|with,from|La bolsa está llena de libros.
Consist of|constar de|The team consists {of} six people.|on,from|El equipo consta de seis personas.
Accuse of|acusar de|They accused him {of} lying.|for,with|Lo acusaron de mentir.
Laugh at|reírse de|Everybody laughed {at} the joke.|of,to|Todos se rieron del chiste.
Similar to|parecido a|Your coat is similar {to} mine.|at,as|Tu abrigo es parecido al mío.
Proud of|orgulloso de|I am proud {of} you.|for,from|Estoy orgulloso de ti.
Dream about|soñar con|I dreamt {about} you last night.|with,on|Anoche soñé contigo.`),
    pt: T(`
Gostar de|gustar|Eu gosto {de} café.|em,a|Me gusta el café.
Precisar de|necesitar|Preciso {de} ajuda.|em,por|Necesito ayuda.
Pensar em|pensar en|Penso {em} você.|a,ao|Pienso en ti.
Acreditar em|creer en|Você acredita {em} fantasmas?|a,de|¿Crees en fantasmas?
Assistir a|ver un espectáculo|Assistimos {ao} jogo em casa.|do,pelo|Vimos el partido en casa. En la lengua hablada de Brasil suele omitirse la preposición.
Obedecer a|obedecer|Ele obedece {ao} pai.|do,no|Obedece a su padre.
Morar em|vivir en|Ela mora {em} Recife.|a,para|Vive en Recife.
Sonhar com|soñar con|Sonhei {com} o mar.|em,de|Soñé con el mar.
Esquecer-se de|olvidarse de|Não se esqueça {de} mim.|a,em|No te olvides de mí.
Lembrar-se de|acordarse de|Você se lembra {do} Pedro?|ao,no|¿Te acuerdas de Pedro?
Depender de|depender de|Isso depende {de} você.|em,a|Eso depende de ti.
Parecido com|parecido a|Ele é parecido {com} o pai.|em,de|Se parece a su padre. «Parecido a» también es correcto, pero mucho menos usado.
Preocupar-se com|preocuparse por|Não se preocupe {com} isso.|a,em|No se preocupe por eso.
Contar com|contar con|Pode contar {com} a gente.|em,de|Puede contar con nosotros.
Desistir de|renunciar a|Ele desistiu {da} viagem.|à,na|Renunció al viaje.
Começar a|empezar a|Começou {a} chover.|em,com|Ha empezado a llover. «Começar de» existe, pero es literario.
Acabar de|acabar de|Acabei {de} chegar.|em,a|Acabo de llegar.
Aprender a|aprender a|Ela aprendeu {a} nadar.|de,em|Aprendió a nadar.
Insistir em|insistir en|Ele insistiu {em} pagar.|a,de|Insistió en pagar.
Apaixonado por|enamorado de|Está apaixonado {por} ela.|de,em|Está enamorado de ella.
Viajar de|viajar en|Vamos viajar {de} trem.|a,por|Vamos a viajar en tren.`),
    fr: T(`
Penser à|pensar en|Je pense {à} toi.|en,dans|Pienso en ti.
Avoir besoin de|necesitar|J'ai besoin {de} toi.|à,en|Te necesito.
S'intéresser à|interesarse por|Elle s'intéresse {à} l'histoire.|en,par|Se interesa por la historia.
Commencer à|empezar a|Il commence {à} pleuvoir.|en,pour|Empieza a llover. «Commencer de» es literario.
Finir de|terminar de|J'ai fini {de} manger.|à,en|He terminado de comer.
Téléphoner à|llamar por teléfono a|Il téléphone {à} sa mère.|de,en|Llama a su madre.
Jouer à|jugar a|Ils jouent {au} football.|du,le|Juegan al fútbol. Deportes y juegos, con «à».
Jouer de|tocar un instrumento|Elle joue {du} piano.|au,le|Toca el piano. Instrumentos, con «de».
Dépendre de|depender de|Ça dépend {de} toi.|à,en|Depende de ti.
Rêver de|soñar con|Je rêve {de} voyager.|en,par|Sueño con viajar.
Oublier de|olvidarse de|N'oublie pas {de} fermer la porte.|à,en|No te olvides de cerrar la puerta.
Essayer de|intentar|Essaie {de} dormir.|à,en|Intenta dormir.
Réussir à|conseguir|Elle a réussi {à} ouvrir la boîte.|de,en|Ha conseguido abrir la caja.
Se souvenir de|acordarse de|Je me souviens {de} cet été.|à,en|Me acuerdo de aquel verano.
Aller en|ir a un país femenino|Nous allons {en} France.|à,au|Vamos a Francia.
Habiter au|vivir en un país masculino|Elle habite {au} Portugal.|en,à|Vive en Portugal.
Aller chez|ir a casa o a la consulta de|Je vais {chez} le médecin.|à,en|Voy al médico.
Répondre à|contestar a|Réponds {à} ma question.|de,en|Contesta a mi pregunta.
Se moquer de|burlarse de|Ils se moquent {de} lui.|à,en|Se burlan de él.
S'occuper de|ocuparse de|Je m'occupe {de} tout.|à,en|Yo me ocupo de todo.
Décider de|decidir|Il a décidé {de} partir.|à,en|Ha decidido irse. Pero «se décider à».
Aller en train|ir en tren|Elle y va {en} train.|avec,de|Va en tren.`),
    es: T(`
Abogar por|defender|El informe aboga {por} reducir el consumo.|a,en|
Adolecer de|tener un defecto|El texto adolece {de} incoherencia.|en,con|No significa «carecer»: se adolece de un defecto.
Carecer de|no tener|El barrio carece {de} zonas verdes.|en,a|
Constar de|estar formado por|El curso consta {de} tres módulos.|en,con|
Consistir en|tratarse de|La prueba consiste {en} nadar cien metros.|de,a|
Hacer hincapié en|insistir en|Hizo hincapié {en} la seguridad.|a,de|
Incautarse de|apoderarse la autoridad de algo|La policía se incautó {de} la mercancía.|a,en|También es correcto «incautó la mercancía».
Optar por|elegir|Optó {por} marcharse.|en,de|
Optar a|aspirar a|Opta {a} una plaza de profesor.|en,de|
Percatarse de|darse cuenta de|No se percató {del} error.|al,en el|
Prescindir de|arreglarse sin|No puedo prescindir {de} tu ayuda.|a,en|
Incidir en|repercutir en|El ruido incide {en} la salud.|a,de|
Jactarse de|presumir de|Se jacta {de} su apellido.|en,a|
Obstinarse en|empeñarse en|Se obstina {en} negarlo.|a,de|
Eximir de|librar de|Lo eximieron {del} pago.|al,en el|
Versar sobre|tratar de|La charla versó {sobre} el arbolado.|a,en|
Abstenerse de|privarse de|Se abstuvo {de} opinar.|a,en|
Inmiscuirse en|entrometerse en|No te inmiscuyas {en} sus asuntos.|a,de|
En relación con|sobre|{En relación con} su carta, le comunico lo siguiente.|En relación de,Con relación con|También vale «con relación a». «En relación a», cruce de ambas, está muy extendido y la RAE no lo censura.`),
  };
  // EXPRESIONES: expresión | equivalencia | al pie de la letra o nota | ejemplo
  const FRA = {
    en: T(`
A piece of cake|pan comido|un trozo de tarta|The exam was a piece of cake.
It's raining cats and dogs|llueve a cántaros|llueven gatos y perros|Take a coat, it's raining cats and dogs.
Once in a blue moon|de Pascuas a Ramos|una vez cada luna azul|He calls me once in a blue moon.
Cost an arm and a leg|costar un ojo de la cara|costar un brazo y una pierna|The repair cost an arm and a leg.
Let the cat out of the bag|irse de la lengua|sacar el gato de la bolsa|Who let the cat out of the bag?
Under the weather|con mal cuerpo, pachucho|bajo el tiempo|I am a bit under the weather today.
Bite the bullet|hacer de tripas corazón|morder la bala|I bit the bullet and told her the truth.
Beat around the bush|andarse por las ramas|golpear alrededor del arbusto|Stop beating around the bush.
Hit the sack|irse a dormir|golpear el saco|It is late, let's hit the sack.
Hit the nail on the head|dar en el clavo|golpear el clavo en la cabeza|You hit the nail on the head.
When pigs fly|cuando las ranas críen pelo|cuando vuelen los cerdos|He will pay you back when pigs fly.
Pull someone's leg|tomar el pelo a alguien|tirar de la pierna a alguien|Relax, I am pulling your leg.
The early bird catches the worm|a quien madruga, Dios le ayuda|el pájaro madrugador atrapa la lombriz|We left at six: the early bird catches the worm.
Speak of the devil|hablando del rey de Roma|hablar del diablo|Speak of the devil! Here she comes.
Call it a day|dar la jornada por terminada|llamarlo un día|We are tired, let's call it a day.
Cut corners|hacer una chapuza para ahorrar|cortar esquinas|They cut corners on safety.
Get cold feet|echarse atrás por miedo|que se enfríen los pies|He got cold feet before the wedding.
The last straw|la gota que colma el vaso|la última paja|Losing the keys was the last straw.
Out of the blue|de buenas a primeras|desde el azul|She called me out of the blue.`),
    pt: T(`
Engolir sapo|aguantarse sin protestar|tragar sapo|Tive que engolir sapo na reunião.
Quebrar um galho|sacar de un apuro|romper una rama|Você me quebra um galho?
Dar um jeito|buscar la manera de arreglarlo|dar un modo|Calma, a gente dá um jeito.
Chutar o balde|mandarlo todo a paseo|patear el cubo|Cansou do trabalho e chutou o balde.
Encher linguiça|meter paja en un texto|llenar salchicha|O texto só enche linguiça.
Viajar na maionese|decir disparates|viajar en la mayonesa|Isso não existe, você está viajando na maionese.
Matar aula|hacer novillos|matar clase|Ele matou aula ontem.
Pisar na bola|meter la pata|pisar el balón|Pisei na bola com ela.
Cair a ficha|caer en la cuenta|caer la ficha del teléfono|Só hoje caiu a ficha.
Dar com a língua nos dentes|irse de la lengua|dar con la lengua en los dientes|Alguém deu com a língua nos dentes.
Quem não tem cão caça com gato|a falta de pan, buenas son tortas|quien no tiene perro caza con gato|Sem forno, usei a frigideira: quem não tem cão caça com gato.
Chover no molhado|repetir lo que ya se sabe|llover en lo mojado|Falar disso de novo é chover no molhado.
Água mole em pedra dura, tanto bate até que fura|la constancia todo lo logra|agua blanda en piedra dura, tanto golpea que agujerea|Continue: água mole em pedra dura, tanto bate até que fura.
Cada macaco no seu galho|zapatero, a tus zapatos|cada mono en su rama|Não se meta: cada macaco no seu galho.
De mão beijada|gratis, sin esfuerzo|de mano besada|Ganhou o emprego de mão beijada.
Estar com a faca e o queijo na mão|tener la sartén por el mango|tener el cuchillo y el queso en la mano|Decida você, que está com a faca e o queijo na mão.
Procurar pelo em ovo|buscarle tres pies al gato|buscar pelo en un huevo|Está tudo certo, não procure pelo em ovo.
Bater papo|charlar|golpear charla|Ficamos batendo papo até tarde.
Dar um bolo|dejar plantado|dar un pastel|Ele me deu um bolo ontem.
Acabar em pizza|quedar en nada, sin culpables|acabar en pizza|A investigação acabou em pizza.
Com o pé atrás|con recelo|con el pie atrás|Fiquei com o pé atrás com essa oferta.`),
    fr: T(`
Poser un lapin|dejar plantado|poner un conejo|Il m'a posé un lapin hier.
Avoir le cafard|estar de bajón|tener la cucaracha|J'ai le cafard quand il pleut.
Coûter les yeux de la tête|costar un ojo de la cara|costar los ojos de la cabeza|Ce sac coûte les yeux de la tête.
Il pleut des cordes|llueve a cántaros|llueven cuerdas|Prends un manteau, il pleut des cordes.
Tomber dans les pommes|desmayarse|caer en las manzanas|Elle est tombée dans les pommes.
Avoir un chat dans la gorge|tener carraspera, estar ronco|tener un gato en la garganta|Pardon, j'ai un chat dans la gorge.
Donner sa langue au chat|darse por vencido en una adivinanza|dar la lengua al gato|Je ne sais pas, je donne ma langue au chat.
Raconter des salades|contar mentiras|contar ensaladas|Arrête de raconter des salades !
Ce n'est pas la mer à boire|no es tan difícil|no es beberse el mar|Dix pages, ce n'est pas la mer à boire.
Quand les poules auront des dents|cuando las ranas críen pelo|cuando las gallinas tengan dientes|Il s'excusera quand les poules auront des dents.
Mettre la main à la pâte|arrimar el hombro|meter la mano en la masa|Tout le monde met la main à la pâte.
Se mettre le doigt dans l'œil|equivocarse por completo|meterse el dedo en el ojo|S'il croit ça, il se met le doigt dans l'œil.
Faire la grasse matinée|quedarse en la cama hasta tarde|hacer la mañana grasa|Le dimanche, je fais la grasse matinée.
Avoir d'autres chats à fouetter|tener cosas más importantes que hacer|tener otros gatos que azotar|Laisse-moi, j'ai d'autres chats à fouetter.
Tourner autour du pot|andarse por las ramas|dar vueltas alrededor de la olla|Ne tourne pas autour du pot.
Avoir le coup de foudre|enamorarse a primera vista|tener el rayo|Ils ont eu le coup de foudre.
En faire tout un fromage|hacer una montaña de un grano de arena|hacer de ello todo un queso|Ce n'est rien, n'en fais pas tout un fromage.
Casser les pieds|dar la lata|romper los pies|Tu me casses les pieds !
Appeler un chat un chat|llamar al pan, pan y al vino, vino|llamar gato a un gato|Il faut appeler un chat un chat.
Chercher midi à quatorze heures|complicar lo sencillo|buscar el mediodía a las dos de la tarde|C'est simple, ne cherche pas midi à quatorze heures.`),
    es: T(`
No dar puntada sin hilo|obrar siempre calculando el propio beneficio||Nos invitó a comer, pero no da puntada sin hilo.
A la chita callando|con disimulo||A la chita callando, se quedó con el negocio.
De Pascuas a Ramos|muy de tarde en tarde||Viene al pueblo de Pascuas a Ramos.
Poner una pica en Flandes|lograr algo muy difícil|La pica era el arma de los tercios.|Conseguir esa ayuda fue poner una pica en Flandes.
Estar a la cuarta pregunta|andar sin dinero||A fin de mes está a la cuarta pregunta.
A pies juntillas|con total firmeza, dicho de creer||Se cree a pies juntillas todo lo que lee.
Dar la callada por respuesta|no contestar a propósito||Le preguntaron por las cuentas y dio la callada por respuesta.
Estar entre Pinto y Valdemoro|estar indeciso|Son dos pueblos vecinos de Madrid.|Aún no sabe qué votar: está entre Pinto y Valdemoro.
Tener muchas ínfulas|darse mucha importancia|Las ínfulas eran cintas que adornaban la cabeza de los sacerdotes.|Tiene muchas ínfulas para lo poco que sabe.
Quedarse a la luna de Valencia|no conseguir lo que se esperaba||No quedaban entradas y nos quedamos a la luna de Valencia.
A río revuelto, ganancia de pescadores|hay quien se aprovecha del desorden||Con la crisis compró barato: a río revuelto, ganancia de pescadores.
En casa del herrero, cuchillo de palo|falta algo justo donde menos debería||Es fontanero y le gotea el grifo: en casa del herrero, cuchillo de palo.
Nadar y guardar la ropa|emprender algo con cautela, sin arriesgarlo todo||No se define: quiere nadar y guardar la ropa.
Salir por peteneras|contestar algo que no viene a cuento|La petenera es un cante flamenco.|Le hablé del presupuesto y salió por peteneras.
Tomar las de Villadiego|marcharse de repente, huir||Vio llegar la factura y tomó las de Villadiego.
Ser más papista que el papa|defender algo con más celo que el interesado||Ni el autor se ha quejado; no seas más papista que el papa.
Verle las orejas al lobo|advertir un peligro cercano||Dejó de fumar cuando le vio las orejas al lobo.
Dorar la píldora|suavizar una mala noticia|Los boticarios doraban las píldoras amargas.|No me dores la píldora y dime qué ha pasado.
Echar las campanas al vuelo|celebrar algo con júbilo|Suele usarse para pedir que no se celebre antes de tiempo.|Falta la firma, no eches las campanas al vuelo.
Quien mucho abarca poco aprieta|emprender demasiado lleva a hacerlo mal||Lleva cinco proyectos, y quien mucho abarca poco aprieta.`),
  };

  const TI = typeof Tiempos === "undefined" ? require("./tiempos.js") : Tiempos, Q = typeof Quiz === "undefined" ? require("./quiz.js") : Quiz, GAP = Q.GAP;
  const NAMES = { tie: "Tiempos verbales", fal: "Falsos amigos", ver: "Verbos", pre: "Preposiciones", fra: "Expresiones" }, PREFIX = { tie: "t:", fal: "f:", ver: "v:", pre: "p:", fra: "x:" };
  const SRC = { tie: TI.DATA, fal: FAL, ver: VER, pre: PRE, fra: FRA }, plain = s => s.replace(/[{}]/g, ""), mark = s => /\{(.*?)\}/.exec(s)?.[1] ?? "";
  const build = {
    tie: (l, r) => ({ m: r[3].split(" · ")[0], zone: r[1], g: r[2], forms: r[3], d: r[4], x: r[5], no: (r[6] ?? "").split(",").filter(Boolean), xt: r[7] ?? "", n: r[8] ?? "" }),
    fal: (l, r) => l === "es" ? { m: r[1], o: r[2], om: r[3], x: r[4], x2: r[5] } : { m: r[1], o: r[2], oi: r[3], x: r[4], xt: r[5] },
    ver: (l, r) => ({ m: r[1], forms: r[2], x: r[3], no: r[4].split(","), xt: r[5] }), pre: (l, r) => ({ m: r[1], x: r[2], no: r[3].split(","), xt: r[4] }), fra: (l, r) => ({ m: r[1], lit: r[2], x: r[3] }),
  };
  const list = (g, l) => SRC[g][l].map(r => ({ l, gram: g, w: r[0], k: PREFIX[g] + Q.keyOf(r[0]), d: r[1], ...build[g](l, r) }));
  const items = Object.keys(SRC).flatMap(g => Object.keys(SRC[g]).flatMap(l => list(g, l)));
  const shuffle = (a, rnd) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const up = s => s[0].toUpperCase() + s.slice(1), LANG = { es: "español", en: "inglés", pt: "portugués", fr: "francés" };
  const make = (x, { level = 0, write = false, rnd = Math.random } = {}) => {
    const q = { type: x.gram, l: x.l, k: x.k, w: x.w }, pick = (ok, no) => { q.options = shuffle([ok, ...no], rnd); q.right = q.options.indexOf(ok); return q; };
    const others = (f, avoid, n) => { const out = []; for (const y of shuffle(items.filter(y => y.gram === x.gram && y.l === x.l && y.k !== x.k), rnd)) { const t = f(y); if (out.length < n && ![...avoid, ...out].some(z => Q.alike(z, t))) out.push(t); } return out; };
    const gap = (s = x.x) => { q.form = mark(s); q.text = s.replace(/\{.*?\}/, GAP); };
    if (x.gram === "tie" && x.l === "es") { q.kind = "¿En qué tiempo está el verbo entre comillas?"; q.text = x.x.replace(/\{(.*?)\}/, "«$1»"); const no = shuffle(items.filter(y => y.gram === "tie" && y.l === "es" && y.k !== x.k), rnd).slice(0, 3).map(y => y.w); return pick(x.w, no); }
    if (x.gram === "tie") { gap(); q.kind = "¿Qué forma falta?"; q.clue = x.xt; return pick(q.form, x.no); }
    if (x.gram === "fal" && x.l === "es") { const second = rnd() < 0.5; gap(second ? x.x2 : x.x); q.kind = "¿Cuál de las dos es?"; return pick(q.form, [mark(second ? x.x : x.x2)]); }
    if (x.gram === "fal") {
      if (rnd() < 0.6) { q.kind = "Falso amigo: ¿qué significa?"; q.plate = true; q.es = true; q.text = x.x; return pick(up(x.m), [up(x.o), ...others(y => up(y.m), [x.m, x.o], 2)]); }
      q.kind = "¿Cómo se dice en " + LANG[x.l] + "?"; q.text = "«" + up(x.o) + "»"; q.textEs = true; return pick(up(x.oi), [x.w, ...others(y => up(y.oi), [x.oi, x.w], 2)]);
    }
    if (x.gram === "fra") {
      if (rnd() < 0.6 || x.l === "es") { q.kind = "¿Qué quiere decir?"; q.plate = x.w.length < 26; q.es = true; q.text = q.plate ? x.x : "«" + x.w + "»"; return pick(up(x.m), others(y => up(y.m), [x.m], 3)); }
      q.kind = "¿Cómo se dice en " + LANG[x.l] + "?"; q.text = "«" + up(x.m) + "»"; q.textEs = true; return pick(x.w, others(y => y.w, [x.w], 3));
    }
    gap(); q.kind = (x.gram === "ver" ? x.w + (x.l === "es" ? " (" + x.m + ")" : Q.norm(x.w) === Q.norm(x.m) ? "" : ": " + x.m) : "¿Qué preposición falta?"); if (x.l !== "es") q.clue = x.xt.split(/(?<=[.?!]) /)[0];
    if (x.gram === "ver" && write && level >= 2) { q.accept = [q.form]; q.strict = true; q.hint = q.form.length + " letras"; return q; }
    return pick(q.form, x.no);
  };
  return { items, list, make, plain, NAMES };
})();
if (typeof module !== "undefined") module.exports = Mat;
