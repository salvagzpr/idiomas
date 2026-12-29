// Síntesis de los tiempos verbales. Ejemplos propios; nombres y usos según la RAE, el British Council, Ciberdúvidas, la Académie française y Larousse.
const Tiempos = (() => {
  const T = s => s.trim().split("\n").map(x => x.trim().split("|"));
  // nombre | zona | trazo (punto «20», tramo «10-55», varios con coma; ahora = 55) | formas | uso | frase con {la forma} | falsas | traducción | nota
  const DATA = {
    en: T(`
Present simple|Presente|10,25,40,55,70,85|I work · she works · do you work?|Hábitos, hechos generales y horarios fijos.|Water {boils} at 100 degrees.|is boiling,has boiled|El agua hierve a 100 grados.|En la tercera persona del singular, -s.
Present continuous|Presente|48-62|I am working · she is working · we are working|Lo que ocurre ahora, o un plan ya acordado con alguien.|Be quiet, the baby {is sleeping}.|sleeps,slept|Silencio, el bebé está durmiendo.|Para planes: I am meeting Ana tomorrow.
Present perfect|Presente|15-55|I have worked · she has worked|Algo que empezó antes y sigue, experiencias sin fecha o un hecho pasado que importa ahora.|I {have lived} here since 2019.|live,am living|Vivo aquí desde 2019.|Nunca con un momento acabado, como «yesterday». El español usa a menudo el presente.
Present perfect continuous|Presente|15-55|I have been working · she has been working|Lo mismo, con atención a la duración o a la actividad.|It {has been raining} all morning, and it is still raining.|rains,was raining|Lleva toda la mañana lloviendo.|
Past simple|Pasado|30|worked · did not work · did you work?|Un hecho terminado, en un momento también terminado.|They {moved} to Leeds in 2015.|have moved,move|Se mudaron a Leeds en 2015.|Muchos verbos son irregulares: go, went.
Past continuous|Pasado|22-38|I was working · we were working|Lo que estaba en curso cuando pasó otra cosa.|I {was cooking} when the phone rang.|have cooked,am cooking|Estaba cocinando cuando sonó el teléfono.|
Past perfect|Pasado|18,38|I had worked · she had worked|Lo que ya había ocurrido antes de otro momento pasado.|The film {had started} before we arrived.|has started,starts|La película había empezado antes de que llegáramos.|
Past perfect continuous|Pasado|12-38|I had been working|Lo que venía ocurriendo hasta un momento pasado.|She was tired because she {had been working} all night.|has been working,works|Estaba cansada porque había estado trabajando toda la noche.|
Will|Futuro|80|I will work · I won't work|Decisiones del momento, predicciones y promesas.|The phone is ringing. I {will answer} it.|answer,have answered|Suena el teléfono. Ya contesto yo.|Tras when, if o until no se usa: when I finish.
Be going to|Futuro|60-80|I am going to work · she is going to work|Un plan ya decidido, o algo que se ve venir.|Look at those clouds: it {is going to rain}.|rains,has rained|Mira esas nubes: va a llover.|
Future continuous|Futuro|72-88|I will be working|Lo que estará en curso en un momento futuro.|This time tomorrow I {will be flying} to Rome.|have flown,was flying|Mañana a esta hora estaré volando a Roma.|
Future perfect|Futuro|68,85|I will have worked|Lo que estará terminado antes de un momento futuro.|By Friday I {will have finished} the report.|have finished,finished|Para el viernes habré terminado el informe.|
Would|Condición|75|I would work · I wouldn't work|Lo que pasaría si se cumpliera una condición.|If I had time, I {would help} you.|will help,had helped|Si tuviera tiempo, te ayudaría.|Tras «if», pasado simple: if I had.
Would have|Condición|30|I would have worked|Lo que habría pasado, pero no pasó.|If you had called, I {would have come}.|will come,had come|Si hubieras llamado, habría venido.|Tras «if», past perfect: if you had called.`),
    pt: T(`
Presente|Presente|10,25,40,55,70,85|falo · fala · falamos · falam|Hábitos, hechos generales y situaciones actuales.|Todo dia ela {acorda} às seis.|acordou,acordasse|Se despierta a las seis todos los días.|
Estar + gerúndio|Presente|48-62|estou falando · está falando|Lo que ocurre ahora.|Silêncio, o bebê {está dormindo} agora.|dormiu,dormisse|Silencio, el bebé está durmiendo.|En Portugal se prefiere «está a dormir».
Pretérito perfeito composto|Presente|15,25,35,45,55|tenho falado · tem falado|Algo que se repite o se prolonga hasta ahora.|Ultimamente {tenho dormido} mal.|dormirei,dormisse|Últimamente duermo mal.|No equivale a «he dormido»: para un hecho único se usa el pretérito perfeito.
Pretérito perfeito|Pasado|30|falei · falou · falamos · falaram|Un hecho terminado. Vale por «hablé» y por «he hablado».|Ontem eu {falei} com ela.|falo,tenho falado|Ayer hablé con ella.|
Pretérito imperfeito|Pasado|10-45|falava · falávamos · falavam|Costumbres, descripciones y acciones en curso en el pasado.|Quando eu era criança, {morava} no campo.|morarei,more|De niño vivía en el campo.|
Mais-que-perfeito composto|Pasado|18,38|tinha falado · tínhamos falado|Lo anterior a otro hecho pasado.|Quando cheguei, o filme já {tinha começado}.|começa,começar|Cuando llegué, la película ya había empezado.|
Mais-que-perfeito simples|Pasado|18,38|falara · faláramos · falaram|Lo mismo, en la lengua literaria.|Ele contou o que {vira} na guerra.|visse,ver|Contó lo que había visto en la guerra.|Equivale a «tinha visto». No es el subjuntivo «viera».
Ir + infinitivo|Futuro|60-80|vou falar · vai falar · vamos falar|El futuro habitual en la conversación.|Amanhã {vou falar} com ele.|falei,falava|Mañana voy a hablar con él.|Sin preposición: «vou falar», no «vou a falar».
Futuro do presente|Futuro|80|falarei · falará · falaremos|Futuro formal o escrito. También expresa duda: será?|O evento {começará} às dez de amanhã.|começou,começasse|El acto empezará mañana a las diez.|
Futuro do presente composto|Futuro|68,85|terei falado · teremos falado|Lo que estará terminado antes de un momento futuro.|Até sexta, já {terei terminado}.|tenho terminado,terminava|Para el viernes ya habré terminado.|
Futuro do pretérito|Condición|75|falaria · falaríamos · falariam|Lo que pasaría con una condición, y peticiones corteses.|Se eu tivesse tempo, {viajaria} mais.|viajarei,viajar|Si tuviera tiempo, viajaría más.|Es el condicional español.
Presente do subjuntivo|Condición|72|que eu fale · que falemos · que falem|Deseos, dudas y órdenes, y tras talvez, embora o caso.|Quero que você {venha} comigo.|vem,vier|Quiero que vengas conmigo.|
Futuro do subjuntivo|Condición|80|quando eu falar · falarmos · falarem|Tras quando, se o assim que, si se habla del futuro.|Quando você {chegar}, me ligue.|chega,chegue|Cuando llegues, llámame.|Se forma desde «eles falaram» sin -am. El español usa el presente de subjuntivo.
Imperfeito do subjuntivo|Condición|75|se eu falasse · falássemos · falassem|Hipótesis poco probables o irreales.|Se eu {pudesse}, ajudaria.|puder,poderia|Si pudiera, ayudaría.|
Mais-que-perfeito do subjuntivo|Condición|30|se eu tivesse falado|Lo que no ocurrió.|Se eu {tivesse sabido}, teria ido.|teria sabido,tenho sabido|Si lo hubiera sabido, habría ido.|
Infinitivo pessoal|Condición|65|falar eu · falarmos nós · falarem eles|Infinitivo que indica quién hace la acción. No existe en español.|É melhor nós dois {sairmos} agora.|saímos,sairemos|Es mejor que salgamos los dos ahora.|`),
    fr: T(`
Présent|Presente|48-62|je parle · nous parlons · ils parlent|Lo actual, los hábitos y los hechos generales.|En ce moment, je {lis} un roman.|lisais,lirai|Ahora mismo estoy leyendo una novela.|No hay un «estar + gerundio»: para insistir, «je suis en train de lire».
Passé récent|Pasado|50|je viens de parler · nous venons de parler|Lo que acaba de ocurrir.|Il n'est plus là : il {vient de partir}.|va partir,partira|Ya no está: acaba de irse.|
Passé composé|Pasado|30|j'ai parlé · je suis allé|Un hecho terminado. Vale por «hablé» y por «he hablado».|Hier, {j'ai vu} Paul.|je vois,je verrai|Ayer vi a Paul.|Con «être», el participio concuerda: elle est allée.
Imparfait|Pasado|10-45|je parlais · nous parlions · ils parlaient|Costumbres, descripciones y acciones en curso en el pasado.|Quand j'étais petit, je {jouais} dehors tous les jours.|jouerai,joue|De pequeño jugaba fuera todos los días.|También tras «si»: si j'avais.
Plus-que-parfait|Pasado|18,38|j'avais parlé · j'étais allé|Lo anterior a otro hecho pasado.|Quand je suis arrivé, le train {était parti}.|partira,part|Cuando llegué, el tren se había ido.|
Passé simple|Pasado|30|je parlai · il parla · ils parlèrent|Un hecho terminado, en la lengua escrita y literaria.|Le roi {mourut} en 1715.|mourra,meure|El rey murió en 1715.|Basta con reconocerlo: al hablar se usa el passé composé.
Passé antérieur|Pasado|24,34|j'eus parlé · je fus allé|Lo inmediatamente anterior a un passé simple. Literario.|Dès qu'il {eut fini}, il sortit.|aura fini,ait fini|En cuanto hubo acabado, salió.|
Futur proche|Futuro|60-75|je vais parler · nous allons parler|Lo inminente o ya decidido.|Attention, tu {vas tomber} !|es tombé,tombais|¡Cuidado, que te vas a caer!|Sin preposición: «je vais manger».
Futur simple|Futuro|80|je parlerai · nous parlerons · ils parleront|Previsiones, planes y promesas.|L'année prochaine, nous {irons} au Japon.|allions,sommes allés|El año que viene iremos a Japón.|También tras «quand»: quand tu viendras, «cuando vengas».
Futur antérieur|Futuro|68,85|j'aurai parlé · je serai allé|Lo que estará terminado antes de otro hecho futuro.|Appelle-moi quand tu {auras fini}.|avais fini,finisses|Llámame cuando hayas acabado.|
Conditionnel présent|Condición|75|je parlerais · nous parlerions|Lo que pasaría con una condición, y peticiones corteses.|Si j'avais le temps, je {viendrais}.|viendrai,venais|Si tuviera tiempo, vendría.|Nunca tras «si»: si j'avais, no «si j'aurais».
Conditionnel passé|Condición|30|j'aurais parlé · je serais allé|Lo que habría pasado, pero no pasó.|Si tu m'avais appelé, je {serais venu}.|serai venu,venais|Si me hubieras llamado, habría venido.|
Subjonctif présent|Condición|72|que je parle · que nous parlions|Tras il faut que, vouloir que, bien que o pour que.|Il faut que tu {fasses} attention.|fais,feras|Tienes que tener cuidado.|Tras «espérer que» va indicativo: j'espère qu'il viendra.
Subjonctif passé|Condición|30|que j'aie parlé · que je sois allé|Lo mismo, si el hecho es anterior.|Je suis content que tu {sois venu}.|es venu,viendras|Me alegro de que hayas venido.|El imperfecto de subjuntivo (qu'il parlât) hoy solo es literario.`),
    es: T(`
Presente|Presente|10,25,40,55,70,85|canto · canta · cantamos|Lo actual, los hábitos y los hechos generales.|El agua {hierve} a cien grados.|||
Pretérito perfecto simple|Pasado|30|canté · cantó · cantaron|Un hecho terminado.|Ayer {canté} en el coro.||
Pretérito imperfecto|Pasado|10-45|cantaba · cantábamos · cantaban|Costumbres, descripciones y acciones en curso en el pasado.|De niño {cantaba} todos los domingos.||
Pretérito perfecto compuesto|Pasado|45|he cantado · ha cantado|Un hecho pasado dentro de un periodo que llega hasta hoy.|Esta semana {he cantado} dos veces.||En buena parte de América, Canarias y el noroeste de España se prefiere «canté».
Pretérito pluscuamperfecto|Pasado|18,38|había cantado · habíamos cantado|Lo anterior a otro hecho pasado.|Cuando llegué, ya {habían cantado}.||
Pretérito anterior|Pasado|24,34|hube cantado · hubo cantado|Lo inmediatamente anterior a otro hecho pasado. Hoy, solo literario.|Apenas {hubo cantado}, se marchó.||
Futuro simple|Futuro|80|cantaré · cantará · cantaremos|Lo que ocurrirá. También una suposición sobre el presente: serán las ocho.|Mañana {cantaré} yo.||
Futuro compuesto|Futuro|68,85|habré cantado · habremos cantado|Lo que estará terminado antes de un momento futuro.|El lunes ya {habré terminado}.||
Condicional simple|Condición|75|cantaría · cantaríamos|Lo que pasaría con una condición, y peticiones corteses.|Con más voz, {cantaría} yo.||
Condicional compuesto|Condición|30|habría cantado · habríamos cantado|Lo que habría pasado, pero no pasó.|Con más tiempo, lo {habría terminado}.||También «hubiera terminado».
Presente de subjuntivo|Condición|72|cante · cantemos · canten|Deseos, dudas y órdenes, y el futuro tras «cuando».|Quiero que {cantes} tú.||
Pretérito imperfecto de subjuntivo|Condición|75|cantara · cantase|Hipótesis poco probables o irreales.|Si {cantara} mejor, me presentaría.||Las dos formas, -ra y -se, son correctas.
Pretérito perfecto compuesto de subjuntivo|Condición|45|haya cantado · hayan cantado|Lo que se desea, se duda o se valora, si ya ha ocurrido.|Espero que {hayan llegado} bien.||
Pretérito pluscuamperfecto de subjuntivo|Condición|30|hubiera cantado · hubiese cantado|Lo que no ocurrió.|Si lo {hubiera sabido}, habría ido.||No «si lo habría sabido».
Futuro simple de subjuntivo|Condición|80|cantare · cantaren|Reliquia: textos jurídicos y refranes.|Quien {incumpliere} esta norma será sancionado.||En portugués sigue vivo.`),
  };
  // Equivalencias: español | cuándo | inglés | portugués | francés
  const EQ = T(`
canto|todos los días|I sing|canto|je chante
estoy cantando|ahora mismo|I am singing|estou cantando|je chante
llevo un año cantando|y sigo|I have been singing for a year|canto há um ano|je chante depuis un an
canté|ayer|I sang|cantei|j'ai chanté
he cantado|esta semana|I have sung|cantei|j'ai chanté
cantaba|de niño|I used to sing|cantava|je chantais
había cantado|antes de eso|I had sung|tinha cantado|j'avais chanté
voy a cantar|dentro de poco|I am going to sing|vou cantar|je vais chanter
cantaré|algún día|I will sing|cantarei|je chanterai
habré cantado|para entonces|I will have sung|terei cantado|j'aurai chanté
cantaría|si pudiera|I would sing|cantaria|je chanterais
habría cantado|si hubiera podido|I would have sung|teria cantado|j'aurais chanté
quiere que cante|yo|he wants me to sing|quer que eu cante|il veut que je chante
si cantara|hipótesis|if I sang|se eu cantasse|si je chantais
cuando cante|en el futuro|when I sing|quando eu cantar|quand je chanterai
si hubiera cantado|no ocurrió|if I had sung|se eu tivesse cantado|si j'avais chanté`);
  // Trazo sobre la línea del tiempo: pasado, ahora y futuro
  const line = g => `<svg class="linea-t" viewBox="0 0 100 13" aria-hidden="true"><path d="M2 7h94m-4-3 4 3-4 3" stroke="currentColor" fill="none" stroke-width=".8" opacity=".55"/><path d="M55 1.5v11" stroke="currentColor" stroke-width="1"/>${g.split(",").map((p, i, a) => /-/.test(p) ? `<path d="M${p.split("-")[0]} 7H${p.split("-")[1]}" stroke="#ffce3a" stroke-width="4.4"/>` : `<circle cx="${p}" cy="7" r="${a.length === 2 && i ? 2 : 3}" fill="${a.length === 2 && i ? "#8e93a3" : "#ffce3a"}"/>`).join("")}</svg>`;
  return { DATA, EQ, line };
})();
if (typeof module !== "undefined") module.exports = Tiempos;
