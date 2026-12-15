/* Academia STS · NANOHUMANO LABS
   Lecciones y tests escritos por NANOHUMANO LABS a partir del Reglamento (UE) 2019/947,
   el Reglamento Delegado (UE) 2019/945, el temario y las guías de AESA. */
window.LECCIONES = [
{
 id: 1, materia: 'Materia 1 · Reglamentación', a2: true, min: 7,
 titulo: 'La categoría específica',
 intro: 'Antes de hablar del STS-01 y el STS-02, hay que saber cuándo un vuelo deja de ser «abierto» y qué caminos hay para volar en la categoría específica.',
 secciones: [
  ['Cuándo entras en la específica', `<p>Piensa en el carné de conducir: el coche es la categoría <b>abierta</b>, el camión la <b>específica</b> y el autobús con pasajeros la <b>certificada</b>.</p>
   <p>La regla es muy simple: <mark>si un vuelo incumple <b>un solo</b> requisito de la abierta, pasa a la específica</mark> (Reglamento 2019/947, art. 5). Por ejemplo: volar fuera de la vista (BVLOS), subir por encima de 120 m o usar un dron de 25 kg o más.</p>`],
  ['Las cuatro vías para volar', `<table><tr><th>Vía</th><th>Qué haces</th></tr>
   <tr><td><b>Declaración</b></td><td>Declaras que cumples un escenario estándar (STS-01 o STS-02). Con la confirmación de AESA, vuelas.</td></tr>
   <tr><td><b>Autorización operacional</b></td><td>Presentas un estudio de riesgos (SORA o PDRA) y esperas el permiso.</td></tr>
   <tr><td><b>LUC</b></td><td>Certificado de operador de UAS ligeros: el operador se autoriza a sí mismo. Solo para empresas (personas jurídicas).</td></tr>
   <tr><td><b>Club de aeromodelismo</b></td><td>El club tiene una autorización para sus socios.</td></tr></table>`],
  ['Lo que vale para toda la específica', `<ul>
   <li>El operador se registra en el país donde vive o tiene su sede. En España, en AESA. Allí presenta la declaración.</li>
   <li>El piloto tiene <b>16 años</b> como mínimo.</li>
   <li>Cada dron lleva <b>luz verde intermitente</b> y la <b>identificación remota</b> activa y actualizada.</li>
   <li>El operador <b>designa al piloto</b> de cada vuelo y guarda los <b>registros 3 años</b> como mínimo (formación, mantenimiento y vuelos).</li>
   <li>El piloto lleva encima la prueba de su certificado, no vuela cansado, enfermo ni con alcohol o medicación que le afecte, e <b>interrumpe el vuelo</b> si pone en riesgo a alguien.</li>
   <li>No se vuela cerca de una emergencia en curso (incendio, rescate) sin permiso de los servicios de emergencia.</li></ul>`],
  ['Volar en otro país de la UE', `<p>Tu registro vale en toda la Unión. Con un <b>STS</b>, envías a la autoridad del país donde vas a volar una <mark>copia de tu declaración y de la confirmación de recepción</mark>. No hay que esperar nada más.</p>
   <p>Con una <b>autorización</b> es distinto: ese país revisa las medidas locales y no vuelas hasta que te lo confirma.</p>
   <p class="ojo">En cualquier caso, mandan las zonas y las normas de ese país.</p>`]
 ],
 clave: ['Basta incumplir un requisito de la abierta para pasar a la específica.', 'Cuatro vías: declaración (STS), autorización, LUC y club.', 'En la específica: piloto de 16 años, luz verde intermitente y remote ID.', 'Registros: 3 años. El operador designa al piloto.', 'Otro país con STS: copia de la declaración y de la confirmación.'],
 test: [
  ['Un vuelo cumple todo lo de la categoría abierta salvo la altura: va a 150 m. ¿En qué categoría está?', ['En la específica', 'En la abierta, porque solo falla una cosa', 'En la certificada'], 0, 'Con incumplir un solo requisito de la abierta ya pasa a la específica.'],
  ['¿Quién elige al piloto de cada vuelo en la categoría específica?', ['AESA', 'El operador', 'El propio piloto'], 1, 'Designar al piloto es una obligación del operador.'],
  ['¿Cuánto tiempo, como mínimo, guarda el operador los registros de mantenimiento y de vuelos?', ['6 meses', '1 año', '3 años'], 2, 'El reglamento pide guardarlos al menos 3 años.'],
  ['Vas a volar con tu declaración STS-01 en Francia. ¿Qué mandas a la autoridad francesa?', ['Una nueva evaluación de riesgos', 'Copia de la declaración y de la confirmación de recepción', 'Un nuevo registro de operador'], 1, 'Con un STS basta con enviar esas dos copias.'],
  ['¿Qué debe llevar cada dron en la categoría específica?', ['Luz verde intermitente e identificación remota activa', 'Un paracaídas siempre', 'Una cámara térmica'], 0, 'Luz verde intermitente e identificación remota activa y actualizada.']
 ]
},
{
 id: 2, materia: 'Materia 1 · Reglamentación', a2: true, min: 6,
 titulo: 'SORA, PDRA y la declaración',
 intro: 'En la específica alguien tiene que estudiar el riesgo antes de volar. En un STS ese estudio ya está hecho: por eso basta con una declaración.',
 secciones: [
  ['Dos riesgos', `<p>Todo vuelo tiene un <b>riesgo en tierra</b> (que el dron caiga sobre alguien) y un <b>riesgo en el aire</b> (que choque con otra aeronave). Evaluar el riesgo es medir los dos y decidir qué medidas los bajan. El objetivo de seguridad debe ser equivalente al de la aviación tripulada.</p>`],
  ['SORA: el estudio completo', `<p><b>SORA</b> (<i>Specific Operations Risk Assessment</i>) es el método paso a paso que acepta EASA. Del riesgo en tierra (GRC) y en el aire (ARC) sale un nivel llamado <b>SAIL</b>, del I al VI. Cuanto más alto, más pruebas pide la autoridad. Es mucho trabajo.</p>`],
  ['PDRA: el estudio ya hecho… pero con autorización', `<p><b>PDRA</b> es una evaluación de riesgos <b>predefinida</b> por EASA para un tipo de vuelo frecuente. Ahorra trabajo, pero <mark>sigue haciendo falta una autorización operacional</mark> y no exige marca de clase.</p>
   <table><tr><th>PDRA</th><th>Qué cubre</th></tr>
   <tr><td>S01</td><td>Como el STS-01 (VLOS) pero sin exigir C5</td></tr>
   <tr><td>S02</td><td>Como el STS-02 (BVLOS) pero sin exigir C6</td></tr>
   <tr><td>G01, G02, G03</td><td>Genéricos, BVLOS en zonas poco pobladas</td></tr></table>`],
  ['STS: declaras y vuelas', `<p>En los escenarios estándar el estudio de riesgos ya está dentro del reglamento. El operador <mark>presenta una declaración operacional</mark>: dice que cumple el escenario, que aplicará sus medidas y que tiene seguro si la ley lo pide.</p>
   <ul><li>AESA solo comprueba que está completa y manda la <b>confirmación</b>. Con ella ya se puede volar.</li>
   <li>La declaración dura <b>2 años</b>. Los cambios se comunican sin demora.</li>
   <li>Si tu vuelo no encaja exactamente en el escenario, la declaración no vale: necesitas una autorización.</li>
   <li>Los antiguos escenarios nacionales españoles (STS-ES) dejaron de valer el 1 de enero de 2026.</li></ul>
   <p class="truco">De menos a más trabajo: <b>STS → PDRA → SORA</b>.</p>`]
 ],
 clave: ['Riesgo en tierra + riesgo en el aire.', 'SORA = método completo. PDRA = estudio predefinido, pero con autorización.', 'STS = declaración; vuelas con la confirmación.', 'La declaración dura 2 años.'],
 test: [
  ['¿Qué presenta el operador para volar en un STS?', ['Una SORA completa', 'Una declaración operacional', 'Un PDRA'], 1, 'En los STS el estudio de riesgos ya está hecho: basta declarar.'],
  ['¿Cuándo puede empezar a volar el operador que ha presentado su declaración STS?', ['Cuando recibe la confirmación de que está recibida y completa', 'A los 30 días', 'Cuando AESA le da una autorización'], 0, 'La confirmación de recepción y de que está completa es lo que permite operar.'],
  ['Con un PDRA, ¿qué necesitas?', ['Nada, solo declarar', 'Una autorización operacional', 'Un dron C5 obligatoriamente'], 1, 'El PDRA ahorra el estudio, pero sigue pidiendo autorización.'],
  ['¿Cuánto dura una declaración operacional?', ['1 año', '2 años', '5 años'], 1, 'Dura 2 años. El certificado del piloto, 5.'],
  ['¿Qué significa SORA?', ['Evaluación del riesgo de operaciones específicas', 'Sistema de observación remota aérea', 'Solicitud oficial de autorización'], 0, 'Specific Operations Risk Assessment.']
 ]
},
{
 id: 3, materia: 'Materia 1 · Reglamentación', a2: true, min: 7,
 titulo: 'El escenario STS-01',
 intro: 'El STS-01 es el escenario para trabajar con el dron a la vista, incluso en ciudad, siempre sobre una zona acotada.',
 secciones: [
  ['Las condiciones', `<ul class="k">
   <li><mark><b>VLOS</b> siempre</mark> (dron a la vista).</li>
   <li>Sobre una <b>zona terrestre controlada</b>, que puede estar en zona poblada.</li>
   <li>Dron de clase <b>C5</b> con identificación remota activa.</li>
   <li><mark><b>120 m</b> de altura máxima</mark>; el volumen de operación puede pasar <b>30 m</b> por encima.</li>
   <li>Obstáculo de más de 105 m: a menos de 50 m de él puedes subir hasta 15 m por encima, si lo pide su responsable.</li>
   <li>Sin anclaje, velocidad respecto al suelo <mark>menor de <b>5 m/s</b></mark> (18 km/h).</li>
   <li>Sin mercancías peligrosas.</li>
   <li>Piloto con certificado teórico STS y <b>acreditación práctica</b> del STS-01.</li></ul>`],
  ['La zona terrestre controlada', `<p>Como un huevo frito: la <b>yema</b> es donde vuelas (geografía de vuelo), la <b>clara</b> es la zona de contingencia (al menos <b>10 m</b> más allá) y el <b>borde del plato</b> es el margen de riesgo en tierra.</p>
   <table><tr><th>Altura</th><th>Hasta 10 kg</th><th>Más de 10 kg</th></tr>
   <tr><td>30 m</td><td>10 m</td><td>20 m</td></tr><tr><td>60 m</td><td>15 m</td><td>30 m</td></tr>
   <tr><td>90 m</td><td>20 m</td><td>45 m</td></tr><tr><td>120 m</td><td>25 m</td><td>60 m</td></tr></table>
   <p class="truco">Hasta 10 kg: empieza en 10 m y suma 5 m. Anclado: largo del cable + 5 m. Si tu altura cae entre dos filas, usa la de arriba.</p>`],
  ['El operador', `<ul><li>Escribe el manual de operaciones y define la zona y el volumen.</li>
   <li>Prueba los procedimientos de contingencia y emergencia (vuelos de prueba o simulación).</li>
   <li>Hace el <b>plan de respuesta ante emergencias (ERP)</b>.</li>
   <li>Se asegura de que dentro solo hay personas <b>informadas y que han aceptado</b> participar.</li>
   <li>Tiene la declaración UE de conformidad del dron y su etiqueta C5.</li>
   <li>En España, volar en zona urbana pide además una comunicación previa al Ministerio del Interior.</li></ul>`],
  ['El piloto', `<ul><li>Antes: comprueba que la <b>terminación de vuelo (FTS)</b> funciona y que la <b>identificación remota</b> está activa y actualizada.</li>
   <li>Durante: mantiene el dron a la vista y vigila el cielo. Puede ayudarle un observador, con comunicación clara.</li>
   <li><b>Un solo dron</b>, nunca desde un vehículo en marcha, sin pasar el mando a otro en vuelo.</li>
   <li>Si el dron puede salir de la geografía de vuelo: contingencia. Si puede salir del volumen de operación: <b>activa el FTS</b>.</li></ul>`]
 ],
 clave: ['VLOS · zona controlada · C5 · 120 m · menos de 5 m/s.', 'Contingencia: al menos 10 m.', 'Margen hasta 10 kg: 10-15-20-25 m.', 'Piloto: FTS y remote ID antes de volar.'],
 test: [
  ['En el STS-01, ¿a qué velocidad máxima respecto al suelo vuela un dron sin anclaje?', ['Menos de 5 m/s', 'Menos de 19 m/s', 'Menos de 50 m/s'], 0, 'En el STS-01 la velocidad respecto al suelo debe ser menor de 5 m/s.'],
  ['Dron de 6 kg en STS-01 a 90 m de altura máxima. ¿Margen de riesgo en tierra?', ['10 m', '20 m', '45 m'], 1, 'Hasta 10 kg y 90 m: 20 m.'],
  ['Dron anclado con un cable de 40 m. ¿Cómo es su zona?', ['Un círculo de 45 m de radio desde el anclaje', 'Siempre 25 m', 'Un círculo de 40 m'], 0, 'Largo del cable más 5 m.'],
  ['¿Quién debe haber aceptado participar para estar dentro de la zona terrestre controlada?', ['Nadie, basta un cartel', 'Todas las personas que están dentro', 'Solo el piloto'], 1, 'Dentro solo hay personas informadas que han aceptado de forma explícita.'],
  ['El dron puede salirse del volumen de operación. ¿Qué hace el piloto?', ['Sube para ganar tiempo', 'Activa la terminación de vuelo', 'Avisa al operador y sigue'], 1, 'Es el caso de emergencia: se acciona el FTS.']
 ]
},
{
 id: 4, materia: 'Materia 1 · Reglamentación', a2: true, min: 7,
 titulo: 'El STS-02 y los observadores',
 intro: 'El STS-02 permite volar fuera de la vista con una simple declaración. A cambio, pide campo con poca gente, un dron C6 y buena visibilidad.',
 secciones: [
  ['Las condiciones', `<ul><li>Puede ser <b>BVLOS</b> (fuera de la vista).</li>
   <li>Toda la zona en un entorno <b>escasamente poblado</b>.</li>
   <li>Dron de clase <b>C6</b>, con <b>geocaging</b> (jaula virtual) e identificación remota activa.</li>
   <li>Mismas alturas que el STS-01: 120 m, +30 m y regla del obstáculo.</li>
   <li><mark>Visibilidad de vuelo de más de <b>5 km</b></mark>.</li>
   <li><mark><b>Despegue y aterrizaje siempre a la vista</b></mark>, salvo que el aterrizaje sea una terminación de emergencia.</li>
   <li>Margen en tierra: como mínimo, la distancia que recorrería el dron tras activar el FTS, según el manual del C6.</li></ul>`],
  ['Las distancias: cada uno vigila 1 km', `<table><tr><th></th><th>Sin observadores</th><th>Con observadores</th></tr>
   <tr><td>Dron – piloto</td><td><b>1 km</b></td><td><b>2 km</b></td></tr>
   <tr><td>Dron – observador más cercano</td><td>—</td><td><b>1 km</b></td></tr>
   <tr><td>Observador – piloto</td><td>—</td><td><b>1 km</b></td></tr></table>
   <p>Sin observadores, cuando el dron no está a la vista sigue una <b>trayectoria programada</b>.</p>
   <p class="truco">En el STS-02 todo es 1 km, salvo dron-piloto con observadores: 2 km.</p>`],
  ['Dos observadores distintos', `<table><tr><th>Observador de la aeronave</th><th>Observador del espacio aéreo</th></tr>
   <tr><td>Va al lado del piloto. Le ayuda a mantener el dron a la vista.</td><td>Solo en STS-02. Puede estar hasta a 1 km. Vigila el cielo a simple vista, sabe siempre dónde está el dron y avisa al piloto.</td></tr></table>
   <p class="ojo">El observador <b>no pilota</b>: detecta y avisa. Decide el piloto.</p>`],
  ['Operador y piloto', `<p>El <b>operador</b> coloca a los observadores: que sean suficientes, que el terreno no les tape, que no queden huecos y que la radio funcione. Les explica la ruta y el horario. En el campo no se puede vallar todo: toma medidas para que no entre gente.</p>
   <p>El <b>piloto</b> programa el volumen de vuelo <b>antes</b> de despegar, comprueba FTS, geocaging e identificación remota, y avisa a los observadores si el dron se desvía de la ruta o del horario.</p>`]
 ],
 clave: ['BVLOS · poco poblado · C6 · visibilidad de más de 5 km.', 'Despegue y aterrizaje a la vista.', 'Sin observadores 1 km; con observadores 2 km (1 km a cada observador, 1 km observador-piloto).', 'El volumen se programa antes de volar.'],
 test: [
  ['STS-02 sin observadores: ¿a qué distancia máxima del piloto puede ir el dron?', ['500 m', '1 km', '2 km'], 1, 'Sin observadores, 1 km y con ruta programada fuera de la vista.'],
  ['¿Cómo se hacen el despegue y el aterrizaje en el STS-02?', ['Con el dron a la vista', 'Como quiera el piloto', 'Siempre en automático fuera de la vista'], 0, 'Lanzamiento y recuperación en VLOS, salvo terminación de emergencia.'],
  ['¿Qué hace el observador del espacio aéreo?', ['Toma el mando si falla el enlace', 'Vigila el cielo, sabe dónde está el dron y avisa', 'Programa la ruta'], 1, 'Detecta y avisa; no pilota.'],
  ['¿Cómo se calcula el margen de riesgo en tierra del STS-02?', ['Con la tabla del STS-01', 'Con la distancia que recorrería el dron tras activar el FTS, según su fabricante', 'Siempre 1 km'], 1, 'Ese dato viene en el manual del C6.'],
  ['¿Cuándo programa el piloto el volumen de vuelo en el STS-02?', ['Durante el vuelo', 'Antes del vuelo', 'No hace falta'], 1, 'Es una comprobación previa al vuelo.']
 ]
},
{
 id: 5, materia: 'Materia 1 · Reglamentación', a2: true, min: 7,
 titulo: 'El espacio aéreo',
 intro: 'El cielo es como una red de carreteras: hay autopistas con radar y caminos rurales. Saber en cuál vuelas cambia lo que tienes que hacer.',
 secciones: [
  ['De quién es el cielo', `<p>Cada país manda en el espacio aéreo que hay encima de su territorio (Convenio de Chicago, 1944). Por eso las zonas para drones las pone cada país.</p>`],
  ['Las siete clases', `<table><tr><th>Clase</th><th>Qué es</th></tr>
   <tr><td><b>A</b></td><td>Controlado. Solo vuelos con instrumentos (IFR).</td></tr>
   <tr><td><b>B, C, D</b></td><td>Controlado. Entran IFR y vuelos visuales (VFR), con autorización del control.</td></tr>
   <tr><td><b>E</b></td><td>Controlado, pero solo se controla a los IFR.</td></tr>
   <tr><td><b>F y G</b></td><td><mark>No controlado</mark>. Nadie separa: cada uno ve y evita.</td></tr></table>
   <p class="truco">De la A a la E: controlado. F y G: no controlado.</p>
   <p>Nombres que verás: <b>FIR</b> (región de información de vuelo, la más grande), <b>CTR</b> (zona de control alrededor de un aeropuerto, desde el suelo), <b>ATZ</b> (zona de tránsito de aeródromo) y <b>FIZ</b> (zona de información de vuelo, no controlada).</p>`],
  ['Los STS y el espacio controlado', `<p>En espacio no controlado (F y G) se puede volar un STS, salvo que haya zonas que lo limiten. En espacio <b>controlado</b>, <mark>solo siguiendo los procedimientos publicados para esa zona</mark>. En España, dentro de espacio controlado o de una FIZ normalmente hay que coordinar antes con el proveedor de tránsito aéreo. Lo que pide cada sitio te lo dice ENAIRE Drones.</p>
   <p class="ojo">Clase G no quiere decir vacío: a baja altura vuelan helicópteros de emergencias, aviones agrícolas y ultraligeros.</p>`],
  ['Zonas especiales', `<table><tr><th>Zona</th><th>Qué significa</th></tr>
   <tr><td><b>P</b> prohibida</td><td>Solo aeronaves expresamente autorizadas.</td></tr>
   <tr><td><b>R</b> restringida</td><td>Solo si cumples las condiciones de acceso (permiso del responsable).</td></tr>
   <tr><td><b>D</b> peligrosa</td><td>Puede haber actividad peligrosa (por ejemplo, tiro). Infórmate de qué y cuándo.</td></tr>
   <tr><td><b>TSA</b></td><td>Espacio temporalmente segregado: uso exclusivo, no entra nadie más.</td></tr>
   <tr><td><b>TRA</b></td><td>Espacio temporalmente reservado: otros pueden entrar con permiso del control.</td></tr></table>
   <p>En España las zonas se nombran con LE (península, Baleares y Ceuta), GE (Melilla) o GC (Canarias), más la letra y un número. Por ejemplo, LER57 es una restringida.</p>`]
 ],
 clave: ['Clases A a G: A-E controlado, F-G no controlado.', 'A: solo IFR.', 'P prohibida, R restringida, D peligrosa.', 'TSA exclusivo; TRA con permiso del control.', 'STS en espacio controlado: solo con los procedimientos publicados.'],
 test: [
  ['¿Qué clases de espacio aéreo son no controladas?', ['F y G', 'E, F y G', 'A y B'], 0, 'De la A a la E es controlado; F y G no.'],
  ['¿Qué vuelos admite la clase A?', ['Solo IFR', 'Solo VFR', 'Todos sin autorización'], 0, 'La clase A es solo para vuelos instrumentales.'],
  ['Una zona marcada con la letra R es...', ['Peligrosa', 'Restringida', 'Prohibida'], 1, 'R = restringida: solo si cumples las condiciones de acceso.'],
  ['¿Qué diferencia hay entre una TSA y una TRA?', ['La TSA es de uso exclusivo; en la TRA se puede entrar con permiso del control', 'Ninguna', 'La TSA es civil y la TRA militar'], 0, 'TSA: segregado y exclusivo. TRA: reservado, con acceso autorizado.'],
  ['¿Se puede volar un STS en espacio aéreo controlado?', ['Nunca', 'Sí, siguiendo los procedimientos publicados para esa zona', 'Sí, sin ninguna condición'], 1, 'Es la condición que pone el reglamento.']
 ]
},
{
 id: 6, materia: 'Materia 1 · Reglamentación', a2: true, min: 7,
 titulo: 'AIP, AIC y NOTAM',
 intro: 'Lo que pasa en el cielo está publicado. Aquí aprendes dónde mirarlo y a leer un NOTAM sin miedo.',
 secciones: [
  ['Los tres papeles', `<table><tr><th>Sigla</th><th>Qué es</th></tr>
   <tr><td><b>AIP</b></td><td>El «libro oficial» de información aeronáutica de cada país. Lo permanente. Tiene tres partes: GEN (generalidades), ENR (en ruta) y AD (aeródromos). Las zonas P, R y D están en <b>ENR 5.1</b>.</td></tr>
   <tr><td><b>AIC</b></td><td>Circulares que informan o explican. No abren ni cierran zonas.</td></tr>
   <tr><td><b>NOTAM</b></td><td><mark>Avisos de cambios temporales o urgentes</mark>. Se miran siempre antes de volar.</td></tr></table>
   <p>En España los publica ENAIRE. La AIP es gratis en aip.enaire.es. Los cambios previstos entran en vigor en fechas fijas, las <b>AIRAC</b>, cada 28 días.</p>`],
  ['Cómo se lee un NOTAM', `<table><tr><th>Campo</th><th>Qué dice</th></tr>
   <tr><td>A)</td><td>Lugar (aeródromo o FIR)</td></tr>
   <tr><td><b>B)</b></td><td><b>Inicio</b> de validez</td></tr>
   <tr><td><b>C)</b></td><td><b>Fin</b> de validez («EST» = estimado)</td></tr>
   <tr><td>D)</td><td>Horario, si no es continuo</td></tr>
   <tr><td>E)</td><td>Texto del aviso</td></tr>
   <tr><td>F) y G)</td><td>Límite inferior y superior</td></tr></table>`],
  ['Horas, fechas y alturas', `<ul><li>Las horas van en <b>UTC</b>. En la península y Baleares, la hora local es UTC +1 en invierno y UTC +2 en verano. En Canarias, UTC en invierno y +1 en verano.</li>
   <li>La fecha va en 10 cifras: año, mes, día, hora y minutos. <b>2612150800</b> = 15/12/2026 a las 08:00 UTC (09:00 en Mallorca en invierno).</li>
   <li>Las alturas van en <b>pies</b>: SFC o GND es el suelo, AGL sobre el terreno, AMSL sobre el nivel del mar. <b>400 ft ≈ 120 m</b>.</li></ul>`],
  ['Dónde mirar en España', `<p><b>ENAIRE Drones</b> (drones.enaire.es) para las zonas de UAS y los NOTAM sobre el mapa; <b>INSIGNIA</b>, el visor de la AIP; e <b>ICARO XXI</b>, el portal de NOTAM. Mira la víspera y otra vez el mismo día.</p>`]
 ],
 clave: ['AIP = lo permanente (ENR 5.1 para zonas). AIC = circulares. NOTAM = cambios temporales.', 'NOTAM: B) inicio, C) fin, F) y G) límites.', 'Horas en UTC. Península/Baleares: +1 invierno, +2 verano.', 'AIRAC cada 28 días.'],
 test: [
  ['¿Qué indica el campo C) de un NOTAM?', ['El inicio', 'El fin de la validez', 'El lugar'], 1, 'B) es el inicio y C) el fin. EST significa estimado.'],
  ['Un NOTAM dice 2612150800. Estás en Mallorca en invierno. ¿A qué hora local empieza?', ['08:00', '09:00', '10:00'], 1, 'Está en UTC. En invierno, en Baleares, se suma 1 hora.'],
  ['¿Dónde están las zonas prohibidas, restringidas y peligrosas en la AIP?', ['GEN', 'ENR 5.1', 'AD 2'], 1, 'Parte ENR, apartado 5.1.'],
  ['¿Qué es una AIC?', ['Una circular informativa', 'Un aviso urgente de cierre', 'Un mapa de zonas'], 0, 'Informa o explica, pero no activa zonas.'],
  ['¿Qué indican los campos F) y G) de un NOTAM?', ['Límite inferior y superior', 'Frecuencia y gestor', 'Inicio y fin'], 0, 'F) es el límite inferior y G) el superior.']
 ]
},
{
 id: 7, materia: 'Materia 2 · Factor humano', a2: true, min: 6,
 titulo: 'Factor humano',
 intro: 'La pieza que más falla en un vuelo no es el dron: eres tú. Fatiga, estrés y distracciones.',
 secciones: [
  ['Fatiga y ritmo circadiano', `<ul><li>Vuela <b>dentro de tus horas de trabajo</b> y descansado. Quien está cansado suele ser el último en notarlo.</li>
   <li>El <b>ritmo circadiano</b> es tu reloj interno de unas 24 h. Tu alerta es mínima de <b>madrugada</b> (más o menos de 2 a 6 h) y baja un poco después de comer.</li>
   <li>El <mark>estrés laboral y la presión comercial aumentan la fatiga</mark> y empujan a malas decisiones.</li>
   <li>Deporte regular y comida sana = mejor estado físico y mental.</li></ul>
   <p class="truco">Decide tus límites antes de salir de casa (viento máximo, hora de fin, batería mínima). Delante del cliente cuesta más decir que no.</p>`],
  ['BVLOS y conciencia situacional', `<p>La <b>conciencia situacional</b> es saber qué pasa y qué va a pasar. En BVLOS es más difícil: no ves el dron y todo te llega por la pantalla (con retraso y campo estrecho), la telemetría y los observadores. Hay más carga de trabajo y es fácil confiarse con la ruta automática.</p>`],
  ['Sol y tiempo', `<ul><li>El sol de frente deslumbra: ponte con el sol a la espalda y usa gafas.</li>
   <li>Nieve, lluvia, niebla y ceniza quitan visibilidad.</li>
   <li>El frío extremo trae <b>hipotermia, congelación, menos destreza en los dedos</b> y menos conciencia situacional. El sol, quemaduras.</li>
   <li>De noche vemos con los <b>bastones</b> del ojo: peor color y detalle.</li></ul>`],
  ['Barrido visual', `<p>El ojo solo ve bien el detalle cuando está quieto. Por eso el cielo se mira <mark>por sectores de <b>10-15°</b></mark>, parando la vista uno o dos segundos en cada uno, en un sentido y luego en el otro.</p>
   <p>Un avión en rumbo de choque casi no se mueve en tu vista: solo crece, y al final muy deprisa. Muchas veces lo oyes antes de verlo. <b>Cero distracciones</b>: móvil en silencio y nadie hablando con el piloto.</p>`]
 ],
 clave: ['Vuela en horas de trabajo y descansado.', 'Alerta más baja: de madrugada.', 'Presión comercial y estrés = más fatiga.', 'Barrido por sectores de 10-15°.', 'BVLOS = menos conciencia situacional.'],
 test: [
  ['¿Cuándo está más baja la alerta según el ritmo circadiano?', ['A media mañana', 'De madrugada', 'Al mediodía'], 1, 'El punto más bajo llega de madrugada.'],
  ['El cliente te presiona para acabar hoy y llevas muchas horas. ¿Qué factor es?', ['Presión comercial, que aumenta la fatiga', 'Visión de túnel', 'Ritmo circadiano'], 0, 'La presión comercial empuja a volar cansado.'],
  ['¿Cómo se busca otro tráfico en el cielo?', ['Barriendo de forma continua', 'Por sectores de 10-15°, parando en cada uno', 'Mirando solo al dron'], 1, 'Así el ojo puede ver el detalle.'],
  ['¿Por qué baja la conciencia situacional en BVLOS?', ['Porque no ves el dron y dependes de pantalla, telemetría y observadores', 'Porque el dron va más rápido', 'No baja'], 0, 'Falta la referencia visual directa.'],
  ['¿Qué consecuencia del frío extremo cita el temario?', ['Pérdida de destreza en los dedos', 'Mejor visión', 'Reflejos más rápidos'], 0, 'Junto a hipotermia, congelación y menos conciencia situacional.']
 ]
},
{
 id: 8, materia: 'Materia 3 · Procedimientos', a2: true, min: 6,
 titulo: 'Procedimientos: antes y cuando algo falla',
 intro: 'Qué revisas antes de despegar en cada escenario y qué haces cuando algo se tuerce: contingencia, emergencia y ERP.',
 secciones: [
  ['Antes del vuelo', `<p class="truco"><b>MEUH</b>: Meteorología · Entorno (obstáculos, zonas, gente) · UAS (estado del dron) · limitaciones Humanas.</p>
   <table><tr><th>Escenario</th><th>Comprobación extra</th></tr>
   <tr><td>STS-01</td><td>FTS operativo + identificación remota activa y actualizada (con tu número de operador)</td></tr>
   <tr><td>STS-02</td><td>Volumen programado + geocaging y FTS operativos + identificación remota</td></tr>
   <tr><td>Los dos</td><td>La zona terrestre controlada definida por el operador es la adecuada</td></tr></table>
   <p class="ojo">Si la comprobación del FTS falla, <b>no se despega</b>.</p>`],
  ['La escalera: contingencia, emergencia y ERP', `<table><tr><th>Qué pasa</th><th>Qué se aplica</th></tr>
   <tr><td>El dron puede salir de la <b>geografía de vuelo</b></td><td><b>Contingencia</b>: lo devuelves dentro</td></tr>
   <tr><td>Entra una persona ajena en la zona</td><td><b>Contingencia</b>: aviso, alejas el dron, la sacas y, si no sale, aterrizas</td></tr>
   <tr><td>El dron puede salir del <b>volumen de operación</b></td><td><b>Emergencia</b>: activas el FTS</td></tr>
   <tr><td>Falla el FTS</td><td><b>Emergencia</b></td></tr>
   <tr><td>El dron <b>ha salido</b> de la zona controlada</td><td><b>ERP</b>: plan de respuesta ante emergencias</td></tr></table>
   <p>Volumen de operación = geografía de vuelo + volumen de contingencia.</p>`],
  ['El ERP', `<p>Lo prepara el <b>operador</b> y es <mark>obligatorio en STS-01 y STS-02</mark>. Incluye cómo limitar las consecuencias, cuándo avisar a autoridades y emergencias, cómo reconocer una emergencia y quién hace qué.</p>
   <p>Los procedimientos de emergencia intentan <b>evitar</b> el daño (por ejemplo, con el FTS). El ERP organiza la respuesta cuando el daño ya ha pasado o va a pasar: avisar al 112 si hay heridos o fuego, acordonar, vigilar la batería (puede arder) y notificar el suceso.</p>`],
  ['Después del vuelo', `<p>Se notifican los sucesos según el Reglamento (UE) 376/2014 cuando hay <b>lesiones mortales o graves</b> o cuando hay una <b>aeronave tripulada</b> implicada. Un dron con fallos se queda en tierra hasta que se repare.</p>`]
 ],
 clave: ['STS-01: FTS + remote ID. STS-02: + geocaging y volumen programado.', 'Persona ajena = contingencia. Falla el FTS = emergencia. Sale de la zona = ERP.', 'El ERP lo hace el operador y es obligatorio.'],
 test: [
  ['Comprobación extra antes de volar en STS-02:', ['Modo lento', 'Geocaging configurado y operativo', 'Paracaídas'], 1, 'En STS-02 el geocaging es la comprobación propia.'],
  ['Entra una persona ajena en la zona controlada. ¿Qué procedimiento es?', ['Emergencia', 'Contingencia', 'ERP'], 1, 'Se aleja el dron, se saca a la persona y, si hace falta, se aterriza.'],
  ['¿Quién prepara el ERP?', ['El piloto', 'El operador', 'AESA'], 1, 'Es responsabilidad del operador.'],
  ['En el prevuelo, el FTS no pasa la prueba. ¿Qué haces?', ['Despegas con cuidado', 'No despegas', 'Vuelas más bajo'], 1, 'Sin FTS operativo no se cumple el escenario.'],
  ['¿Qué es el volumen de operación?', ['La geografía de vuelo más el volumen de contingencia', 'Solo la geografía de vuelo', 'La zona controlada en el suelo'], 0, 'Volumen = aire; zona = suelo.']
 ]
},
{
 id: 9, materia: 'Materia 4 · Riesgo en el aire', a2: true, min: 5,
 titulo: 'El riesgo en el aire',
 intro: 'El riesgo en el aire es chocar con otra aeronave. Aquí ves cómo se reduce en cada escenario.',
 secciones: [
  ['Riesgo y mitigación', `<p><mark>Riesgo = probabilidad × gravedad</mark>. El riesgo en el aire depende de la altura, de si el espacio es controlado, de si hay un aeródromo cerca y de si es zona urbana o rural. Una <b>mitigación</b> (el reglamento dice «medida de atenuación») baja la probabilidad o la gravedad.</p>`],
  ['Cuatro tipos', `<table><tr><th>Tipo</th><th>Qué es</th><th>Ejemplo</th></tr>
   <tr><td>Técnica</td><td>Un equipo del dron</td><td>FTS, geocaging</td></tr>
   <tr><td>Operacional</td><td>Cómo operas</td><td>VLOS, observadores</td></tr>
   <tr><td><b>Estratégica</b></td><td><b>Antes</b> del vuelo</td><td>Elegir zona y hora sin tráfico</td></tr>
   <tr><td><b>Táctica</b></td><td><b>Durante</b> el vuelo</td><td>Ver un helicóptero y bajar</td></tr></table>
   <p class="truco">Como con el coche: estratégica es elegir una ruta sin atascos; táctica es frenar al ver un obstáculo.</p>
   <p><b>Ver y evitar</b>: el piloto ve el tráfico y se aparta. <b>Detectar y evitar</b>: lo detecta un sistema (receptor ADS-B, radar…). El NOTAM no detecta nada: es información previa.</p>`],
  ['STS-01 y STS-02', `<table><tr><th></th><th>STS-01 (VLOS)</th><th>STS-02 (BVLOS)</th></tr>
   <tr><td>Operacional</td><td>VLOS y «ver y evitar», con ayuda opcional de un observador</td><td>Observadores del espacio aéreo o ruta programada; visibilidad de más de 5 km; despegue y aterrizaje a la vista</td></tr>
   <tr><td>Técnica</td><td>FTS</td><td>Geocaging e información de posición del dron (y FTS)</td></tr></table>
   <p class="ojo">El piloto del avión casi nunca ve tu dron: la maniobra para evitarlo es siempre tuya.</p>`]
 ],
 clave: ['Riesgo = probabilidad × gravedad.', 'Estratégica = antes; táctica = durante.', 'STS-01: VLOS + FTS. STS-02: observadores o ruta programada + geocaging y posición.'],
 test: [
  ['Elegir una hora con poco tráfico es una mitigación...', ['Táctica', 'Estratégica', 'Técnica'], 1, 'Se aplica antes del vuelo.'],
  ['¿Cuál es la principal mitigación del riesgo en el aire en el STS-01?', ['El geocaging', 'Volar VLOS y ver y evitar', 'La visibilidad de 5 km'], 1, 'Ver el dron permite ver y evitar.'],
  ['¿Qué dos mitigaciones técnicas destaca el STS-02?', ['Geocaging e información de posición del dron', 'Paracaídas y modo lento', 'Luces y altavoz'], 0, 'Son las técnicas principales del STS-02.'],
  ['¿Qué NO sirve para detectar otras aeronaves en vuelo?', ['Un receptor ADS-B', 'Un NOTAM', 'Un radar'], 1, 'El NOTAM es información previa al vuelo.'],
  ['¿Cómo se define el riesgo?', ['Probabilidad × gravedad', 'Velocidad × masa', 'Altura × distancia'], 0, 'Combina la probabilidad y la gravedad.']
 ]
},
{
 id: 10, materia: 'Materia 5 · Conocimientos del UAS', a2: true, min: 7,
 titulo: 'Los drones C5 y C6',
 intro: 'Para volar en un STS hace falta un dron con su marca de clase: C5 para el STS-01 y C6 para el STS-02.',
 secciones: [
  ['De dónde vienen', `<p>Los dos parten de los requisitos de la clase <b>C3</b> (Reglamento Delegado 2019/945): menos de <b>25 kg</b> y menos de <b>3 m</b>, número de serie, identificación remota, enlace protegido, alerta de batería baja y luces con una verde intermitente.</p>
   <p class="ojo">Ni el C5 ni el C6 están obligados a llevar <b>geoconsciencia</b> ni <b>límite de 120 m</b>. Si llevan geoconsciencia, debe cumplir lo de la C3. El C5 es solo eléctrico; el C6 no tiene por qué serlo.</p>`],
  ['C5 frente a C6', `<table><tr><th></th><th>C5 (STS-01)</th><th>C6 (STS-02)</th></tr>
   <tr><td>Tipo</td><td><mark>No ala fija</mark>, salvo anclado</td><td>Ala fija o rotatoria</td></tr>
   <tr><td>Velocidad</td><td><mark>Modo lento de 5 m/s</mark></td><td><mark>Máximo 50 m/s</mark> en vuelo nivelado</td></tr>
   <tr><td>Informa al piloto de</td><td>Altura</td><td>Altura, velocidad y posición</td></tr>
   <tr><td>FTS</td><td>Independiente de la controladora + algo que reduce el impacto (p. ej. paracaídas)</td><td>Independiente de la controladora <b>y del geocaging</b></td></tr>
   <tr><td>Geocaging</td><td>No se exige</td><td>Obligatorio</td></tr>
   <tr><td>Manual</td><td>Describe el FTS</td><td>FTS, geocaging, volumen de contingencia necesario y distancia probable tras el FTS</td></tr></table>
   <p>Los dos avisan de la <b>calidad del enlace de mando (C2)</b>: una alerta si se va a perder o degradar y otra si se pierde. Un C5 anclado no necesita modo lento, FTS ni esas alertas.</p>
   <p class="truco">5 m/s = 18 km/h. 50 m/s = 180 km/h. En un C2 de la abierta, el modo lento es de 3 m/s.</p>`],
  ['El kit C3 → C5', `<p>Un C5 puede ser un <b>C3</b> (que no sea de ala fija) con un kit de accesorios. El kit lleva la etiqueta C5, no cambia el software y trae la lista de modelos C3 compatibles. Lo instala el operador.</p>`]
 ],
 clave: ['C5 y C6: menos de 25 kg y de 3 m.', 'C5: no ala fija, modo lento 5 m/s, da la altura.', 'C6: 50 m/s, da altura, velocidad y posición, geocaging.', 'FTS del C6 independiente de la controladora y del geocaging.'],
 test: [
  ['El modo lento de un C5 limita la velocidad a...', ['3 m/s', '5 m/s', '19 m/s'], 1, 'En el C5 son 5 m/s.'],
  ['¿Qué datos da al piloto un C6?', ['Solo la altura', 'Altura, velocidad y posición', 'Solo la batería'], 1, 'El C5 da la altura; el C6, altura, velocidad y posición.'],
  ['¿De qué es independiente el FTS de un C6?', ['De la batería', 'De la controladora y del geocaging', 'De la cámara'], 1, 'Así funciona aunque falle lo que causó la emergencia.'],
  ['¿Qué configuración no puede tener un C5, salvo anclado?', ['Ala fija', 'Cuadricóptero', 'Hexacóptero'], 0, 'Un C5 no puede ser de ala fija, salvo anclado.'],
  ['Un C5 lleva geoconsciencia. ¿Qué requisitos cumple esa función?', ['Ninguno', 'Los de la clase C3', 'Los de la C0'], 1, 'Si la lleva, debe cumplir los de la C3.']
 ]
},
{
 id: 11, materia: 'Materia 5 · Conocimientos del UAS', a2: true, min: 7,
 titulo: 'FTS, geocaging, baterías y sensores',
 intro: 'La parte más técnica: cómo funciona la terminación de vuelo, qué dicen los números de una batería y cómo sabe el dron su altura.',
 secciones: [
  ['FTS y geocaging', `<p>El <b>FTS</b> es como el freno de emergencia de un tren: el piloto lo activa por un canal propio, fuerza el descenso e impide que el dron siga avanzando con motor. Su objetivo es que <mark>el dron no salga del volumen de operación</mark> y caiga donde está previsto. Se acepta perder el dron.</p>
   <p class="ojo">La vuelta a casa (RTH) no es un FTS: depende de la controladora y mueve el dron en horizontal.</p>
   <p>El <b>geocaging</b> es una valla invisible para que el dron <b>no salga</b> de un volumen. El geofencing es lo contrario: que no entre. El geocaging depende del GPS: si la posición tiene error, la valla se mueve con él.</p>`],
  ['Baterías', `<ul><li><b>Capacidad</b> en Ah o mAh: 5 Ah pueden dar 5 A durante una hora.</li>
   <li><b>Voltaje</b> en V: una celda LiPo da 3,7 V (4,2 V llena).</li>
   <li><b>Tasa de descarga</b> en C: 5 Ah × 25C = 125 A como máximo.</li>
   <li><b>Tasa de carga</b>: lo normal es no pasar de 1C (5 Ah a 5 A, una hora).</li></ul>
   <p class="truco"><mark>Serie = más voltaje. Paralelo = más capacidad.</mark> Como las pilas: en fila dan más voltaje; una al lado de otra duran más. Dos de 11,1 V y 5 Ah en serie: 22,2 V y 5 Ah.</p>`],
  ['Sensores', `<ul><li><b>IMU</b> (unidad de medición inercial): acelerómetros y giróscopos. Da la actitud del dron. Con el tiempo deriva y se corrige con GPS, brújula y barómetro.</li>
   <li><b>Velocidad indicada</b>: la que marca el sensor. <b>Verdadera</b>: corregida por la densidad del aire (con aire menos denso es mayor que la indicada). <b>Respecto al suelo</b>: la verdadera más o menos el viento; es la que da el GPS y la que limitan los 5 y 50 m/s.</li>
   <li><b>Altura</b>: el barómetro da la altura sobre el despegue; el GPS, la altitud; un láser o radioaltímetro, la distancia real al suelo.</li></ul>
   <p class="ojo">Despegas en una loma y vuelas sobre un valle 40 m más bajo: la pantalla dice 100 m, pero estás a 140 m del suelo. El límite de 120 m se cuenta desde el punto más cercano de la superficie.</p>
   <p>Cuadricóptero: dos hélices giran en un sentido y dos en el otro. Emisoras: 2,4 GHz y 5,8 GHz.</p>`]
 ],
 clave: ['FTS: cortar el vuelo para no salir del volumen. RTH no es FTS.', 'Geocaging: no salir. Geofencing: no entrar.', 'Serie = voltaje. Paralelo = capacidad.', 'IMU = acelerómetros + giróscopos.'],
 test: [
  ['¿Cuál es el objetivo principal del FTS?', ['Volver a casa', 'Que el dron no salga del volumen de operación', 'Ahorrar batería'], 1, 'Corta el vuelo para que caiga donde está previsto.'],
  ['Dos baterías de 11,1 V y 5 Ah en serie dan...', ['22,2 V y 5 Ah', '11,1 V y 10 Ah', '22,2 V y 10 Ah'], 0, 'En serie se suma el voltaje.'],
  ['¿Qué forma una IMU?', ['Barómetro y GPS', 'Acelerómetros y giróscopos', 'Brújula y cámara'], 1, 'Unidad de medición inercial.'],
  ['Con aire menos denso, la velocidad verdadera es...', ['Mayor que la indicada', 'Menor que la indicada', 'Igual'], 0, 'La verdadera se corrige por densidad.'],
  ['La pantalla marca 100 m y vuelas sobre un valle 40 m más bajo que el despegue. ¿Altura real sobre el valle?', ['60 m', '100 m', '140 m'], 2, 'El barómetro mide desde el despegue: 100 + 40 = 140 m.']
 ]
},
{
 id: 12, materia: 'Materia 6 · Meteorología', a2: false, min: 8,
 titulo: 'Meteorología',
 intro: 'Viento, presión, niebla y partes meteorológicos. Con el A2 no entra en el examen, pero te sirve en cada vuelo.',
 secciones: [
  ['El viento', `<ul><li>La dirección es <b>de dónde viene</b>: 270° es viento del oeste.</li>
   <li>1 nudo = 1,852 km/h = 0,514 m/s. 1 m/s = 3,6 km/h. Truco: m/s × 2 ≈ nudos. Escala Beaufort: de 0 a 12.</li>
   <li>Cerca del suelo el rozamiento lo frena y lo gira. Al subir, el viento aumenta.</li>
   <li>Turbulencias: por el roce con el suelo, térmicas, por montañas (a sotavento) y por obstáculos. La peor, bajo un cumulonimbo.</li></ul>`],
  ['Presión, temperatura y densidad', `<ul><li>Presión estándar: 1013,25 hPa. <mark>Se reduce a la mitad cada 5.500 m</mark>.</li>
   <li>Alta presión (anticiclón): tiempo estable. Baja (borrasca): inestable.</li>
   <li>La temperatura baja unos 6,5 °C cada 1.000 m (inversión: sube).</li>
   <li><b>Más temperatura = menos densidad = menos sustentación.</b> Lo peor: sitio alto y con calor.</li>
   <li>Frío = menos batería y riesgo de hielo en las hélices (humedad y unos 0 °C: no se vuela).</li></ul>`],
  ['Niebla y brisas', `<ul><li>Nieblas más comunes: de <b>radiación</b> (noche despejada, poco viento, en valles; se va con el sol) y de <b>advección</b> (aire templado y húmedo sobre superficie fría, con viento, en la costa).</li>
   <li>Niebla: visibilidad de menos de 1 km.</li>
   <li><b>Brisa marina</b>: de día, del mar a tierra. De noche, al revés (terral).</li></ul>`],
  ['Partes meteorológicos', `<p><b>METAR</b> y <b>SPECI</b>: tiempo observado (el SPECI, cuando hay un cambio importante). <b>TAF</b>: pronóstico de aeródromo. Horas en UTC (la «Z»).</p>
   <p>Ejemplo: <code>24012G22KT</code> = viento de 240°, 12 nudos y rachas de 22. <code>9999</code> = 10 km o más. Nubes en octavos: FEW 1-2, SCT 3-4, BKN 5-7, OVC 8. <code>CAVOK</code> = visibilidad de 10 km o más y sin nubes ni fenómenos significativos. En España: AEMET.</p>`]
 ],
 clave: ['Viento: de dónde viene.', 'Presión: la mitad cada 5.500 m.', 'Más calor = menos densidad.', 'Radiación y advección.', 'METAR/SPECI = ahora; TAF = pronóstico.'],
 test: [
  ['Viento de 270°: ¿de dónde viene?', ['Del este', 'Del oeste', 'Del sur'], 1, '270° es el oeste.'],
  ['¿Cada cuántos metros se reduce la presión a la mitad?', ['1.000 m', '5.500 m', '11.000 m'], 1, 'Aproximadamente cada 5.500 m.'],
  ['Si sube la temperatura y la presión no cambia, la densidad...', ['Sube', 'Baja', 'No cambia'], 1, 'El aire caliente es menos denso.'],
  ['¿Qué parte es un pronóstico?', ['METAR', 'SPECI', 'TAF'], 2, 'El TAF es el pronóstico de aeródromo.'],
  ['¿Qué significa 24012G22KT?', ['Viento de 240°, 12 nudos y rachas de 22', 'Viento hacia 240° de 22 km/h', 'Visibilidad de 24 km'], 0, 'Dirección, velocidad media y rachas (G).']
 ]
},
{
 id: 13, materia: 'Materia 7 · Rendimiento', a2: false, min: 5,
 titulo: 'Rendimiento, masa y centro de gravedad',
 intro: 'Un dron no vuela igual vacío que cargado, ni en la playa que en la montaña.',
 secciones: [
  ['La envolvente', `<p>La <b>envolvente de vuelo segura</b> son los límites del fabricante (velocidades, masa, centro de gravedad, viento, temperatura, altitud, lluvia). Fuera de ella el dron puede fallar. Si cambias de tipo de dron, tómate tiempo para adaptarte.</p>`],
  ['La masa', `<p>La <b>MTOM</b> es la masa máxima al despegue, con carga y batería. Es un <mark>límite de la estructura</mark> y no cambia con el tiempo.</p>
   <p>Con calor, altitud o viento, el fabricante puede dar una masa máxima menor para garantizar el rendimiento. <b>Manda siempre la más baja.</b></p>`],
  ['El centro de gravedad', `<ul><li>En un multirrotor, el centro de gravedad va en el centro de los rotores. Si la carga está desplazada, los motores de ese lado trabajan más: más consumo y menos margen ante una racha.</li>
   <li>Adelantado: más estable y menos ágil. Atrasado: inestable y difícil de recuperar (el peor caso).</li>
   <li>La <b>carga útil siempre bien sujeta</b>: si se mueve, cambia el centro de gravedad; si se suelta, cae sobre alguien.</li>
   <li>En los STS no se llevan mercancías peligrosas.</li></ul>`]
 ],
 clave: ['MTOM = límite estructural.', 'Manda la masa más baja.', 'Centro de gravedad: afecta a estabilidad y consumo.', 'Carga útil bien sujeta.'],
 test: [
  ['¿Qué es la MTOM?', ['La masa máxima al despegue, un límite estructural', 'La masa sin batería', 'La carga máxima un día sin viento'], 0, 'Es la masa máxima con la que se puede usar según el fabricante.'],
  ['MTOM de 9 kg, pero hoy el fabricante solo garantiza el rendimiento hasta 7,5 kg. ¿Con cuánto despegas?', ['9 kg', '7,5 kg', '8,25 kg'], 1, 'Manda siempre la más baja.'],
  ['Carga desplazada a un lado en un multirrotor. ¿Qué pasa?', ['Nada', 'Los motores de ese lado trabajan más: más consumo y menos margen', 'Mejora la estabilidad'], 1, 'El centro de gravedad afecta al consumo y al control.']
 ]
},
{
 id: 14, materia: 'Materia 8 · Riesgo en tierra', a2: false, min: 5,
 titulo: 'Riesgo en tierra y zona controlada',
 intro: 'En un STS no guardas distancia con la gente: dejas sin terceros el suelo donde vuelas y un margen alrededor.',
 secciones: [
  ['Volumen es aire, zona es suelo', `<table><tr><th>Término</th><th>Qué es</th></tr>
   <tr><td>Geografía de vuelo</td><td>Donde vuelas normalmente</td></tr>
   <tr><td>Volumen de contingencia</td><td>Alrededor; ahí se aplican los procedimientos de contingencia</td></tr>
   <tr><td>Volumen de operación</td><td>Geografía de vuelo + contingencia</td></tr>
   <tr><td>Margen de riesgo en tierra</td><td>Franja de suelo alrededor por si el dron sale (el reglamento lo llama «zona de prevención de riesgos en tierra»)</td></tr>
   <tr><td><b>Zona terrestre controlada</b></td><td>Zona de vuelo + zona de contingencia + margen: solo hay personas que participan</td></tr></table>`],
  ['Un ejemplo con números', `<p>Inspeccionas una cubierta de 100 × 60 m con un C5 de 8 kg a 60 m de altura:</p>
   <ul><li>Contingencia: +10 m por cada lado → 120 × 80 m.</li>
   <li>Margen (hasta 10 kg, 60 m): +15 m por cada lado → <b>150 × 110 m</b>.</li></ul>
   <p>Se protege con vallas, cinta, conos, carteles o personal, según la gente que haya. En STS-02, la zona está en un entorno escasamente poblado y se despega y aterriza a la vista. El FTS mitiga también el riesgo en tierra.</p>`]
 ],
 clave: ['Zona controlada = vuelo + contingencia + margen.', 'Contingencia: al menos 10 m.', 'Volumen = aire; zona = suelo.'],
 test: [
  ['¿Qué partes forman la zona terrestre controlada?', ['Zona de vuelo, contingencia y margen de riesgo en tierra', 'Solo la zona de vuelo', 'La zona de vuelo y el aparcamiento'], 0, 'Son esas tres partes.'],
  ['Geografía de 100 × 60 m, C5 de 8 kg a 60 m. ¿Tamaño mínimo de la zona controlada?', ['120 × 80 m', '150 × 110 m', '200 × 160 m'], 1, '10 m de contingencia y 15 m de margen por cada lado.'],
  ['¿Qué requisito técnico mitiga a la vez el riesgo en el aire y en tierra?', ['El FTS', 'Las luces', 'La cámara'], 0, 'El FTS hace que el dron caiga donde está previsto.']
 ]
},
{
 id: 15, materia: 'El examen', a2: true, min: 5,
 titulo: 'El examen y la revalidación',
 intro: 'Lo práctico: cuándo pedirla, cómo es el examen y qué hacer para no perder la convocatoria.',
 secciones: [
  ['Revalidar', `<ul><li>El certificado STS dura <b>5 años</b>.</li>
   <li>La revalidación se pide en los <mark><b>4 meses</b> anteriores a la caducidad</mark>, hasta 72 horas antes, con el certificado en vigor y emitido por AESA.</li>
   <li>El examen se puede hacer, como tarde, el mismo día en que caduca.</li></ul>`],
  ['La notificación', `<p>AESA te avisa por correo de que tienes una notificación. <mark>Ábrela pronto</mark>: si no la aceptas, caduca a los 10 días naturales y se retrasa todo. Puedes abrirla en la sede de AESA, en Carpeta Ciudadana o en DEHú.</p>
   <p>Desde que te notifican tienes <b>30 días hábiles</b> para examinarte, y siempre antes de que caduque el certificado. Si no lo intentas, se cierra el expediente.</p>`],
  ['El examen', `<table><tr><th></th><th>Con A2</th><th>Solo A1/A3</th></tr>
   <tr><td>Materias</td><td>1 a 5</td><td>1 a 8</td></tr>
   <tr><td>Preguntas</td><td><b>30</b> en 30 min</td><td>40 en 40 min</td></tr>
   <tr><td>Para aprobar</td><td colspan="2"><b>75 %</b> (con 30 preguntas puedes fallar 7)</td></tr></table>
   <ul><li>Es online y vigilado: webcam, micrófono y pantalla. Si la vigilancia detecta una incidencia, AESA puede anular el certificado.</li>
   <li>Según la guía de AESA hay <b>dos intentos</b>; si fallas los dos, hay que pedir de nuevo.</li>
   <li>Lee cada pregunta dos veces: muchas son «¿cuál NO es correcta?».</li></ul>`]
 ],
 clave: ['Pedirla en los 4 meses antes de caducar.', 'Abrir la notificación antes de 10 días.', '30 días hábiles para el examen.', 'Con A2: 30 preguntas, 75 %.'],
 test: [
  ['¿Cuándo se pide la revalidación?', ['En los 4 meses anteriores a la caducidad', 'En cualquier momento', 'Cuando ya ha caducado'], 0, 'Hasta 72 horas antes de la caducidad.'],
  ['Si no abres la notificación de AESA, caduca a los...', ['10 días naturales', '30 días hábiles', '3 meses'], 0, 'Ábrela en cuanto te llegue.'],
  ['Con el A2, ¿cuántas preguntas tiene el examen?', ['20', '30', '40'], 1, '30 preguntas de las materias 1 a 5 en 30 minutos.'],
  ['¿Qué porcentaje necesitas para aprobar?', ['50 %', '75 %', '90 %'], 1, 'Al menos un 75 % de aciertos.'],
  ['¿Cuánto dura el certificado STS?', ['2 años', '5 años', 'Toda la vida'], 1, '5 años; la declaración operacional dura 2.']
 ]
}
];
