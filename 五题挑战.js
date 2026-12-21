// 每组五题。调用方保存 progress，奖励以组号为唯一标识。
function challengeMask(i){
 const n=S.practice50?.['practice50-'+i]
 return Number.isInteger(n)&&n>=0&&n<=31?n:0
}
function challengeCount(){return islandPractice.groups.filter((_,i)=>challengeMask(i)===31).length}
function challengeView(i){
 const back=btn('返回图鉴',"pop('deck')")
 if(i===-1)return '<h2>五题挑战 · '+challengeCount()+'/50</h2><p>每组答对五题，获得一枚编号勋章。'+(isGuest?'游客进度仅本次有效。':'')+'</p>'+
  islandPractice.groups.map((_,j)=>btn((challengeMask(j)===31?'★ ':'')+(j+1),"pop('deck',{challenge:"+j+"})",challengeMask(j)===31?'gold':'')).join('')+back
 const group=islandPractice.groups[i],k=group.findIndex((_,j)=>!(challengeMask(i)&(1<<j)))
 const menu=btn('全部挑战',"pop('deck',{challenge:-1})")
 if(k===-1)return '<h2>★ 第 '+(i+1)+' 号勋章</h2><p>五题全部答对！</p>'+menu+back
 const t=group[k]
 return '<h3>第 '+(i+1)+' 组 · '+(k+1)+'/5</h3><p>'+esc(t.q)+'</p>'+t.options.map((o,j)=>btn(esc(o),'challengeAnswer('+i+','+k+','+j+')')).join('')+'<hr>'+menu
}
function challengeAnswer(i,k,j){
 if(modal!=='deck'||param?.challenge!==i||challengeMask(i)!==(1<<k)-1)return
 const t=islandPractice.groups[i][k]
 if(t.options[j]!==t.a)return toast('再试一次 · Inténtalo otra vez')
 if(!S.practice50||typeof S.practice50!=='object'||Array.isArray(S.practice50))S.practice50={}
 S.practice50['practice50-'+i]=challengeMask(i)
 islandPractice.answer(S.practice50,i,k,t.a)
 save()
 render()
}
const islandPractice = {
  groups: [
    [
      {"q":"Elige un antónimo de «rápido».","options":["lento","caliente","salir"],"a":"lento"},
      {"q":"410 − 128","options":["282","284","281"],"a":"282"},
      {"q":"Elige un sinónimo de «feliz».","options":["empezar","fácil","contento"],"a":"contento"},
      {"q":"34 × 2","options":["70","67","68"],"a":"68"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «canción»?","options":["esdrújula","aguda","llana"],"a":"aguda"}
    ],
    [
      {"q":"74 ÷ 2","options":["36","37","39"],"a":"37"},
      {"q":"Completa la expresión: Las aguas ___.","options":["pequeñas","pequeña","pequeños"],"a":"pequeñas"},
      {"q":"(34 + 13) × 2","options":["96","93","94"],"a":"94"},
      {"q":"Elige el nombre propio entre «nube», «Madrid», «agua».","options":["nube","Madrid","agua"],"a":"Madrid"},
      {"q":"68 ÷ 2 + 13 − 2","options":["44","45","47"],"a":"45"}
    ],
    [
      {"q":"Elige un antónimo de «alto».","options":["bajo","sucio","vacío"],"a":"bajo"},
      {"q":"427 − 131","options":["296","298","295"],"a":"296"},
      {"q":"Elige un sinónimo de «veloz».","options":["terminar","volver","rápido"],"a":"rápido"},
      {"q":"37 × 3","options":["113","110","111"],"a":"111"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «papel»?","options":["esdrújula","aguda","llana"],"a":"aguda"}
    ],
    [
      {"q":"120 ÷ 3","options":["40","42","39"],"a":"40"},
      {"q":"Completa la expresión: Las islas ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeñas"},
      {"q":"(37 + 14) × 3","options":["155","152","153"],"a":"153"},
      {"q":"Elige el nombre propio entre «barco», «Ana», «isla».","options":["barco","Ana","isla"],"a":"Ana"},
      {"q":"111 ÷ 3 + 14 − 3","options":["47","48","50"],"a":"48"}
    ],
    [
      {"q":"Elige un antónimo de «ancho».","options":["estrecho","difícil","oscuro"],"a":"estrecho"},
      {"q":"444 − 134","options":["310","312","309"],"a":"310"},
      {"q":"Elige un sinónimo de «bonito».","options":["observar","hablar","hermoso"],"a":"hermoso"},
      {"q":"40 × 4","options":["159","160","162"],"a":"160"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «reloj»?","options":["aguda","llana","esdrújula"],"a":"aguda"}
    ],
    [
      {"q":"172 ÷ 4","options":["43","45","42"],"a":"43"},
      {"q":"Completa la expresión: El río ___.","options":["pequeños","pequeñas","pequeño"],"a":"pequeño"},
      {"q":"(40 + 15) × 4","options":["222","219","220"],"a":"220"},
      {"q":"Elige el nombre propio entre «bosque», «Sevilla», «río».","options":["bosque","Sevilla","río"],"a":"Sevilla"},
      {"q":"160 ÷ 4 + 15 − 4","options":["50","51","53"],"a":"51"}
    ],
    [
      {"q":"Elige un antónimo de «frío».","options":["caliente","lejos","débil"],"a":"caliente"},
      {"q":"461 − 137","options":["326","323","324"],"a":"324"},
      {"q":"Elige un sinónimo de «comenzar».","options":["auxiliar","empezar","brincar"],"a":"empezar"},
      {"q":"43 × 5","options":["214","215","217"],"a":"215"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «café»?","options":["aguda","llana","esdrújula"],"a":"aguda"}
    ],
    [
      {"q":"230 ÷ 5","options":["46","48","45"],"a":"46"},
      {"q":"Completa la expresión: La montaña ___.","options":["pequeños","pequeñas","pequeña"],"a":"pequeña"},
      {"q":"(43 + 16) × 5","options":["297","294","295"],"a":"295"},
      {"q":"Elige el nombre propio entre «arena», «Pedro», «montaña».","options":["arena","Pedro","montaña"],"a":"Pedro"},
      {"q":"215 ÷ 5 + 16 − 5","options":["54","56","53"],"a":"54"}
    ],
    [
      {"q":"Elige un antónimo de «limpio».","options":["cerrar","triste","sucio"],"a":"sucio"},
      {"q":"478 − 140","options":["340","337","338"],"a":"338"},
      {"q":"Elige un sinónimo de «acabar».","options":["elegir","terminar","gigante"],"a":"terminar"},
      {"q":"46 × 6","options":["275","276","278"],"a":"276"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «pared»?","options":["aguda","llana","esdrújula"],"a":"aguda"}
    ],
    [
      {"q":"294 ÷ 6","options":["49","51","48"],"a":"49"},
      {"q":"Completa la expresión: Las nubes ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeñas"},
      {"q":"(46 + 17) × 6","options":["377","378","380"],"a":"378"},
      {"q":"Elige el nombre propio entre «España», «nube», «estrella».","options":["España","nube","estrella"],"a":"España"},
      {"q":"276 ÷ 6 + 17 − 6","options":["57","59","56"],"a":"57"}
    ],
    [
      {"q":"Elige un antónimo de «fácil».","options":["bajar","apagar","difícil"],"a":"difícil"},
      {"q":"495 − 143","options":["354","351","352"],"a":"352"},
      {"q":"Elige un sinónimo de «mirar».","options":["encontrar","observar","diminuto"],"a":"observar"},
      {"q":"49 × 7","options":["342","343","345"],"a":"343"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «jardín»?","options":["aguda","llana","esdrújula"],"a":"aguda"}
    ],
    [
      {"q":"364 ÷ 7","options":["54","51","52"],"a":"52"},
      {"q":"Completa la expresión: Los barcos ___.","options":["pequeñas","pequeños","pequeña"],"a":"pequeños"},
      {"q":"(49 + 18) × 7","options":["468","469","471"],"a":"469"},
      {"q":"Elige el nombre propio entre «Valencia», «barco», «puente».","options":["Valencia","barco","puente"],"a":"Valencia"},
      {"q":"343 ÷ 7 + 18 − 7","options":["60","62","59"],"a":"60"}
    ],
    [
      {"q":"Elige un antónimo de «cerca».","options":["salir","después","lejos"],"a":"lejos"},
      {"q":"512 − 146","options":["368","365","366"],"a":"366"},
      {"q":"Elige un sinónimo de «saltar».","options":["proteger","brincar","fácil"],"a":"brincar"},
      {"q":"52 × 8","options":["416","418","415"],"a":"416"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «compás»?","options":["llana","esdrújula","aguda"],"a":"aguda"}
    ],
    [
      {"q":"440 ÷ 8","options":["57","54","55"],"a":"55"},
      {"q":"Completa la expresión: El bosque ___.","options":["pequeñas","pequeño","pequeños"],"a":"pequeño"},
      {"q":"(52 + 19) × 8","options":["567","568","570"],"a":"568"},
      {"q":"Elige el nombre propio entre «Lucía», «bosque», «ventana».","options":["Lucía","bosque","ventana"],"a":"Lucía"},
      {"q":"416 ÷ 8 + 19 − 8","options":["63","65","62"],"a":"63"}
    ],
    [
      {"q":"Elige un antónimo de «abrir».","options":["vacío","áspero","cerrar"],"a":"cerrar"},
      {"q":"529 − 149","options":["379","380","382"],"a":"380"},
      {"q":"Elige un sinónimo de «enorme».","options":["gigante","volver","calmado"],"a":"gigante"},
      {"q":"55 × 9","options":["495","497","494"],"a":"495"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «avión»?","options":["llana","esdrújula","aguda"],"a":"aguda"}
    ],
    [
      {"q":"522 ÷ 9","options":["60","57","58"],"a":"58"},
      {"q":"Completa la expresión: La arena ___.","options":["pequeñas","pequeña","pequeños"],"a":"pequeña"},
      {"q":"(55 + 20) × 9","options":["674","675","677"],"a":"675"},
      {"q":"Elige el nombre propio entre «Europa», «arena», «libro».","options":["Europa","arena","libro"],"a":"Europa"},
      {"q":"495 ÷ 9 + 20 − 9","options":["68","65","66"],"a":"66"}
    ],
    [
      {"q":"Elige un antónimo de «subir».","options":["corto","bajar","oscuro"],"a":"bajar"},
      {"q":"546 − 152","options":["393","394","396"],"a":"394"},
      {"q":"Elige un sinónimo de «pequeño».","options":["diminuto","hablar","enojado"],"a":"diminuto"},
      {"q":"58 × 2","options":["116","118","115"],"a":"116"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «doctor»?","options":["llana","esdrújula","aguda"],"a":"aguda"}
    ],
    [
      {"q":"122 ÷ 2","options":["63","60","61"],"a":"61"},
      {"q":"Completa la expresión: Las estrellas ___.","options":["pequeños","pequeñas","pequeña"],"a":"pequeñas"},
      {"q":"(58 + 21) × 2","options":["158","160","157"],"a":"158"},
      {"q":"Elige el nombre propio entre «estrella», «puerta», «Marta».","options":["estrella","puerta","Marta"],"a":"Marta"},
      {"q":"116 ÷ 2 + 21 − 10","options":["71","68","69"],"a":"69"}
    ],
    [
      {"q":"Elige un antónimo de «entrar».","options":["viejo","salir","débil"],"a":"salir"},
      {"q":"563 − 155","options":["407","408","410"],"a":"408"},
      {"q":"Elige un sinónimo de «sencillo».","options":["fácil","auxiliar","atrevido"],"a":"fácil"},
      {"q":"61 × 3","options":["183","185","182"],"a":"183"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «ratón»?","options":["llana","esdrújula","aguda"],"a":"aguda"}
    ],
    [
      {"q":"192 ÷ 3","options":["63","64","66"],"a":"64"},
      {"q":"Completa la expresión: Los puentes ___.","options":["pequeños","pequeña","pequeñas"],"a":"pequeños"},
      {"q":"(61 + 22) × 3","options":["249","251","248"],"a":"249"},
      {"q":"Elige el nombre propio entre «puente», «jardín», «Toledo».","options":["puente","jardín","Toledo"],"a":"Toledo"},
      {"q":"183 ÷ 3 + 22 − 11","options":["74","71","72"],"a":"72"}
    ],
    [
      {"q":"Elige un antónimo de «lleno».","options":["perder","vacío","triste"],"a":"vacío"},
      {"q":"580 − 158","options":["421","422","424"],"a":"422"},
      {"q":"Elige un sinónimo de «regresar».","options":["volver","elegir","andar"],"a":"volver"},
      {"q":"64 × 4","options":["258","255","256"],"a":"256"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «lámpara»?","options":["llana","esdrújula","aguda"],"a":"esdrújula"}
    ],
    [
      {"q":"268 ÷ 4","options":["66","67","69"],"a":"67"},
      {"q":"Completa la expresión: La ventana ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeña"},
      {"q":"(64 + 23) × 4","options":["348","350","347"],"a":"348"},
      {"q":"Elige el nombre propio entre «ventana», «pelota», «Ebro».","options":["ventana","pelota","Ebro"],"a":"Ebro"},
      {"q":"256 ÷ 4 + 23 − 12","options":["77","74","75"],"a":"75"}
    ],
    [
      {"q":"Elige un antónimo de «claro».","options":["olvidar","oscuro","apagar"],"a":"oscuro"},
      {"q":"597 − 161","options":["436","438","435"],"a":"436"},
      {"q":"Elige un sinónimo de «conversar».","options":["encontrar","regalo","hablar"],"a":"hablar"},
      {"q":"67 × 5","options":["337","334","335"],"a":"335"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «pájaro»?","options":["llana","esdrújula","aguda"],"a":"esdrújula"}
    ],
    [
      {"q":"350 ÷ 5","options":["69","70","72"],"a":"70"},
      {"q":"Completa la expresión: El libro ___.","options":["pequeño","pequeños","pequeñas"],"a":"pequeño"},
      {"q":"(67 + 24) × 5","options":["455","457","454"],"a":"455"},
      {"q":"Elige el nombre propio entre «libro», «zapato», «Carlos».","options":["libro","zapato","Carlos"],"a":"Carlos"},
      {"q":"335 ÷ 5 + 24 − 13","options":["77","78","80"],"a":"78"}
    ],
    [
      {"q":"Elige un antónimo de «fuerte».","options":["débil","después","terminar"],"a":"débil"},
      {"q":"614 − 164","options":["450","452","449"],"a":"450"},
      {"q":"Elige un sinónimo de «ayudar».","options":["proteger","casa","auxiliar"],"a":"auxiliar"},
      {"q":"70 × 6","options":["422","419","420"],"a":"420"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «música»?","options":["llana","esdrújula","aguda"],"a":"esdrújula"}
    ],
    [
      {"q":"438 ÷ 6","options":["72","73","75"],"a":"73"},
      {"q":"Completa la expresión: Las puertas ___.","options":["pequeñas","pequeña","pequeños"],"a":"pequeñas"},
      {"q":"(70 + 25) × 6","options":["572","569","570"],"a":"570"},
      {"q":"Elige el nombre propio entre «playa», «Pirineos», «puerta».","options":["playa","Pirineos","puerta"],"a":"Pirineos"},
      {"q":"420 ÷ 6 + 25 − 14","options":["80","81","83"],"a":"81"}
    ],
    [
      {"q":"Elige un antónimo de «alegre».","options":["triste","áspero","amargo"],"a":"triste"},
      {"q":"631 − 167","options":["464","466","463"],"a":"464"},
      {"q":"Elige un sinónimo de «escoger».","options":["calmado","profesor","elegir"],"a":"elegir"},
      {"q":"73 × 7","options":["513","510","511"],"a":"511"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «médico»?","options":["llana","esdrújula","aguda"],"a":"esdrújula"}
    ],
    [
      {"q":"532 ÷ 7","options":["76","78","75"],"a":"76"},
      {"q":"Completa la expresión: Los jardíns ___.","options":["pequeña","pequeñas","pequeños"],"a":"pequeños"},
      {"q":"(73 + 26) × 7","options":["695","692","693"],"a":"693"},
      {"q":"Elige el nombre propio entre «camino», «París», «jardín».","options":["camino","París","jardín"],"a":"París"},
      {"q":"511 ÷ 7 + 26 − 15","options":["83","84","86"],"a":"84"}
    ],
    [
      {"q":"Elige un antónimo de «encender».","options":["apagar","corto","vender"],"a":"apagar"},
      {"q":"648 − 170","options":["478","480","477"],"a":"478"},
      {"q":"Elige un sinónimo de «hallar».","options":["enojado","temor","encontrar"],"a":"encontrar"},
      {"q":"76 × 8","options":["607","608","610"],"a":"608"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «brújula»?","options":["esdrújula","aguda","llana"],"a":"esdrújula"}
    ],
    [
      {"q":"632 ÷ 8","options":["79","81","78"],"a":"79"},
      {"q":"Completa la expresión: La pelota ___.","options":["pequeños","pequeñas","pequeña"],"a":"pequeña"},
      {"q":"(76 + 27) × 8","options":["826","823","824"],"a":"824"},
      {"q":"Elige el nombre propio entre «flor», «Italia», «pelota».","options":["flor","Italia","pelota"],"a":"Italia"},
      {"q":"608 ÷ 8 + 27 − 16","options":["86","87","89"],"a":"87"}
    ],
    [
      {"q":"Elige un antónimo de «antes».","options":["después","viejo","separar"],"a":"después"},
      {"q":"665 − 173","options":["494","491","492"],"a":"492"},
      {"q":"Elige un sinónimo de «cuidar».","options":["contestación","proteger","atrevido"],"a":"proteger"},
      {"q":"79 × 9","options":["710","711","713"],"a":"711"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «sábado»?","options":["esdrújula","aguda","llana"],"a":"esdrújula"}
    ],
    [
      {"q":"738 ÷ 9","options":["82","84","81"],"a":"82"},
      {"q":"Completa la expresión: El zapato ___.","options":["pequeños","pequeñas","pequeño"],"a":"pequeño"},
      {"q":"(79 + 28) × 9","options":["965","962","963"],"a":"963"},
      {"q":"Elige el nombre propio entre «perro», «Lisboa», «zapato».","options":["perro","Lisboa","zapato"],"a":"Lisboa"},
      {"q":"711 ÷ 9 + 28 − 17","options":["90","92","89"],"a":"90"}
    ],
    [
      {"q":"Elige un antónimo de «suave».","options":["perder","lento","áspero"],"a":"áspero"},
      {"q":"682 − 176","options":["508","505","506"],"a":"506"},
      {"q":"Elige un sinónimo de «tranquilo».","options":["contento","calmado","andar"],"a":"calmado"},
      {"q":"82 × 2","options":["163","164","166"],"a":"164"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «cámara»?","options":["esdrújula","aguda","llana"],"a":"esdrújula"}
    ],
    [
      {"q":"170 ÷ 2","options":["85","87","84"],"a":"85"},
      {"q":"Completa la expresión: Las playas ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeñas"},
      {"q":"(82 + 29) × 2","options":["221","222","224"],"a":"222"},
      {"q":"Elige el nombre propio entre «Asia», «playa», «gato».","options":["Asia","playa","gato"],"a":"Asia"},
      {"q":"164 ÷ 2 + 29 − 18","options":["93","95","92"],"a":"93"}
    ],
    [
      {"q":"Elige un antónimo de «largo».","options":["olvidar","bajo","corto"],"a":"corto"},
      {"q":"699 − 179","options":["522","519","520"],"a":"520"},
      {"q":"Elige un sinónimo de «enfadado».","options":["rápido","enojado","regalo"],"a":"enojado"},
      {"q":"85 × 3","options":["254","255","257"],"a":"255"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «plátano»?","options":["esdrújula","aguda","llana"],"a":"esdrújula"}
    ],
    [
      {"q":"264 ÷ 3","options":["90","87","88"],"a":"88"},
      {"q":"Completa la expresión: Los caminos ___.","options":["pequeñas","pequeños","pequeña"],"a":"pequeños"},
      {"q":"(85 + 30) × 3","options":["344","345","347"],"a":"345"},
      {"q":"Elige el nombre propio entre «Elena», «camino», «caballo».","options":["Elena","camino","caballo"],"a":"Elena"},
      {"q":"255 ÷ 3 + 30 − 19","options":["96","98","95"],"a":"96"}
    ],
    [
      {"q":"Elige un antónimo de «nuevo».","options":["terminar","estrecho","viejo"],"a":"viejo"},
      {"q":"716 − 182","options":["536","533","534"],"a":"534"},
      {"q":"Elige un sinónimo de «valiente».","options":["hermoso","atrevido","casa"],"a":"atrevido"},
      {"q":"88 × 4","options":["352","354","351"],"a":"352"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «teléfono»?","options":["aguda","llana","esdrújula"],"a":"esdrújula"}
    ],
    [
      {"q":"364 ÷ 4","options":["93","90","91"],"a":"91"},
      {"q":"Completa la expresión: La flor ___.","options":["pequeñas","pequeña","pequeños"],"a":"pequeña"},
      {"q":"(88 + 31) × 4","options":["475","476","478"],"a":"476"},
      {"q":"Elige el nombre propio entre «Barcelona», «flor», «escuela».","options":["Barcelona","flor","escuela"],"a":"Barcelona"},
      {"q":"352 ÷ 4 + 31 − 20","options":["99","101","98"],"a":"99"}
    ],
    [
      {"q":"Elige un antónimo de «ganar».","options":["amargo","caliente","perder"],"a":"perder"},
      {"q":"733 − 185","options":["547","548","550"],"a":"548"},
      {"q":"Elige un sinónimo de «caminar».","options":["andar","profesor","empezar"],"a":"andar"},
      {"q":"91 × 5","options":["455","457","454"],"a":"455"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «árbol»?","options":["aguda","esdrújula","llana"],"a":"llana"}
    ],
    [
      {"q":"470 ÷ 5","options":["96","93","94"],"a":"94"},
      {"q":"Completa la expresión: El perro ___.","options":["pequeñas","pequeño","pequeños"],"a":"pequeño"},
      {"q":"(91 + 32) × 5","options":["614","615","617"],"a":"615"},
      {"q":"Elige el nombre propio entre «México», «perro», «piedra».","options":["México","perro","piedra"],"a":"México"},
      {"q":"455 ÷ 5 + 32 − 21","options":["104","101","102"],"a":"102"}
    ],
    [
      {"q":"Elige un antónimo de «recordar».","options":["sucio","olvidar","vender"],"a":"olvidar"},
      {"q":"750 − 188","options":["561","562","564"],"a":"562"},
      {"q":"Elige un sinónimo de «obsequio».","options":["regalo","temor","terminar"],"a":"regalo"},
      {"q":"94 × 6","options":["564","566","563"],"a":"564"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «lápiz»?","options":["aguda","esdrújula","llana"],"a":"llana"}
    ],
    [
      {"q":"582 ÷ 6","options":["99","96","97"],"a":"97"},
      {"q":"Completa la expresión: Los gatos ___.","options":["pequeñas","pequeños","pequeña"],"a":"pequeños"},
      {"q":"(94 + 33) × 6","options":["762","764","761"],"a":"762"},
      {"q":"Elige el nombre propio entre «gato», «mar», «Diego».","options":["gato","mar","Diego"],"a":"Diego"},
      {"q":"564 ÷ 6 + 33 − 22","options":["107","104","105"],"a":"105"}
    ],
    [
      {"q":"Elige un antónimo de «empezar».","options":["difícil","terminar","separar"],"a":"terminar"},
      {"q":"767 − 191","options":["575","576","578"],"a":"576"},
      {"q":"Elige un sinónimo de «hogar».","options":["casa","contestación","observar"],"a":"casa"},
      {"q":"97 × 7","options":["679","681","678"],"a":"679"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «mesa»?","options":["aguda","esdrújula","llana"],"a":"llana"}
    ],
    [
      {"q":"700 ÷ 7","options":["99","100","102"],"a":"100"},
      {"q":"Completa la expresión: Los caballos ___.","options":["pequeños","pequeña","pequeñas"],"a":"pequeños"},
      {"q":"(97 + 34) × 7","options":["917","919","916"],"a":"917"},
      {"q":"Elige el nombre propio entre «caballo», «agua», «Andalucía».","options":["caballo","agua","Andalucía"],"a":"Andalucía"},
      {"q":"679 ÷ 7 + 34 − 23","options":["110","107","108"],"a":"108"}
    ],
    [
      {"q":"Elige un antónimo de «dulce».","options":["lejos","amargo","lento"],"a":"amargo"},
      {"q":"784 − 194","options":["589","590","592"],"a":"590"},
      {"q":"Elige un sinónimo de «docente».","options":["profesor","contento","brincar"],"a":"profesor"},
      {"q":"100 × 8","options":["802","799","800"],"a":"800"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «mochila»?","options":["esdrújula","llana","aguda"],"a":"llana"}
    ],
    [
      {"q":"824 ÷ 8","options":["102","103","105"],"a":"103"},
      {"q":"Completa la expresión: La escuela ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeña"},
      {"q":"(100 + 35) × 8","options":["1080","1082","1079"],"a":"1080"},
      {"q":"Elige el nombre propio entre «escuela», «isla», «Francia».","options":["escuela","isla","Francia"],"a":"Francia"},
      {"q":"800 ÷ 8 + 35 − 24","options":["113","110","111"],"a":"111"}
    ],
    [
      {"q":"Elige un antónimo de «comprar».","options":["cerrar","vender","bajo"],"a":"vender"},
      {"q":"801 − 197","options":["604","606","603"],"a":"604"},
      {"q":"Elige un sinónimo de «miedo».","options":["rápido","gigante","temor"],"a":"temor"},
      {"q":"103 × 9","options":["929","926","927"],"a":"927"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «azúcar»?","options":["esdrújula","llana","aguda"],"a":"llana"}
    ],
    [
      {"q":"954 ÷ 9","options":["105","106","108"],"a":"106"},
      {"q":"Completa la expresión: La piedra ___.","options":["pequeña","pequeños","pequeñas"],"a":"pequeña"},
      {"q":"(103 + 36) × 9","options":["1251","1253","1250"],"a":"1251"},
      {"q":"Elige el nombre propio entre «piedra», «río», «Roma».","options":["piedra","río","Roma"],"a":"Roma"},
      {"q":"927 ÷ 9 + 36 − 25","options":["113","114","116"],"a":"114"}
    ],
    [
      {"q":"Elige un antónimo de «unir».","options":["separar","estrecho","bajar"],"a":"separar"},
      {"q":"818 − 200","options":["618","620","617"],"a":"618"},
      {"q":"Elige un sinónimo de «respuesta».","options":["hermoso","diminuto","contestación"],"a":"contestación"},
      {"q":"106 × 2","options":["214","211","212"],"a":"212"},
      {"q":"Según su sílaba tónica, ¿qué tipo de palabra es «césped»?","options":["esdrújula","llana","aguda"],"a":"llana"}
    ],
    [
      {"q":"218 ÷ 2","options":["108","109","111"],"a":"109"},
      {"q":"Completa la expresión: Los mares ___.","options":["pequeños","pequeña","pequeñas"],"a":"pequeños"},
      {"q":"(106 + 37) × 2","options":["288","285","286"],"a":"286"},
      {"q":"Elige el nombre propio entre «montaña», «Sara», «mar».","options":["montaña","Sara","mar"],"a":"Sara"},
      {"q":"212 ÷ 2 + 37 − 26","options":["116","117","119"],"a":"117"}
    ]
  ],
  answer(progress, group, index, choice) {
    const item = this.groups[group]?.[index]
    if (!Number.isInteger(group) || !Number.isInteger(index) || !item || item.a !== choice) return false
    const key = 'practice50-' + group
    const previous = progress[key] || 0
    progress[key] = previous | (1 << index)
    return previous !== 31 && progress[key] === 31
  }
}
