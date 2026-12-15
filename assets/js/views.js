/* ============================================================
   VISTAS DEL PORTAL
   Cada vista se inyecta en <div class="view"> desde app.js.
   Así el index.html queda como carcasa y no como un archivo gigante.
   ============================================================ */
window.PM_VIEWS = window.PM_VIEWS || {};

window.PM_VIEWS.lore = `<section class="section" id="lore" aria-labelledby="loreTitle">
      <div class="section-inner">
        <span class="section-ghost" aria-hidden="true">I</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Prólogo oficial · El fin del mundo se acerca</p>
          <h2 class="section-title" id="loreTitle">EL FIN DEL MUNDO SE ACERCA</h2>
          <p class="section-lead">Antes de la destrucción viene la creación. <strong>Griend ha escrito su ley.</strong></p>
        </div>

        <div class="lore-grid">
          <article class="lore-panel" data-reveal>
            <svg class="rune-corner rune-corner--tl" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path d="M2 18V2h16M2 26v12h16M38 18V2H22M38 26v12H22" stroke="currentColor" stroke-width="1"/>
              <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" stroke="currentColor" stroke-width=".8" opacity=".7"/>
              <circle cx="20" cy="20" r="1.4" fill="currentColor" opacity=".85"/>
            </svg>
            <svg class="rune-corner rune-corner--tr" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path d="M2 18V2h16M2 26v12h16M38 18V2H22M38 26v12H22" stroke="currentColor" stroke-width="1"/>
              <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" stroke="currentColor" stroke-width=".8" opacity=".7"/>
              <circle cx="20" cy="20" r="1.4" fill="currentColor" opacity=".85"/>
            </svg>
            <svg class="rune-corner rune-corner--br" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path d="M2 18V2h16M2 26v12h16M38 18V2H22M38 26v12H22" stroke="currentColor" stroke-width="1"/>
              <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" stroke="currentColor" stroke-width=".8" opacity=".7"/>
              <circle cx="20" cy="20" r="1.4" fill="currentColor" opacity=".85"/>
            </svg>
            <svg class="rune-corner rune-corner--bl" viewBox="0 0 40 40" fill="none" aria-hidden="true">
              <path d="M2 18V2h16M2 26v12h16M38 18V2H22M38 26v12H22" stroke="currentColor" stroke-width="1"/>
              <path d="M20 13.5 26.5 20 20 26.5 13.5 20Z" stroke="currentColor" stroke-width=".8" opacity=".7"/>
              <circle cx="20" cy="20" r="1.4" fill="currentColor" opacity=".85"/>
            </svg>

            <div class="lore-text">
              <p class="drop-cap">Antes de la destrucción viene la creación. Griend, el dios primogénito, era un ser desprovisto de todo sentimiento, condenado a vigilar en silencio el mundo que se extendía bajo sus pies. Un día concibió la idea de plasmarse en otro ser y comenzó a crear «sub dioses» para su propio beneficio; sin embargo, ellos también carecían de emociones, y la monotonía de Griend apenas cambió.</p>

              <p>Hasta que un día algo se quebró en su interior. Una rabia profunda y una frustración antigua brotaron cuando comprobó que nada había cambiado realmente y que seguía condenado a ser un mero espectador. Dominado por la ira, empezó a golpear a una de sus creaciones. Esta, arrastrada por el mismo impulso violento de su creador, respondió a los golpes hasta que Griend terminó destruyéndola.</p>
            </div>

            <button class="lore-toggle" id="loreToggle" type="button" aria-expanded="false" aria-controls="loreMore">
              <span class="lore-toggle-label">Leer el prólogo completo</span>
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="m6 9 6 6 6-6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
              </svg>
            </button>

            <div class="lore-more" id="loreMore" aria-hidden="true">
              <div class="lore-more-inner">
                <div class="lore-text">
                  <p>En ese instante, la frustración se evaporó entre la adrenalina. Al contemplar el líquido rojo brotando y cubriendo sus manos y el rostro destrozado de su creación, sintió una euforia que jamás había conocido. Por fin sentía algo más que un vacío absoluto, y ese descubrimiento lo corrompió por completo, despertando en él una crueldad sádica.</p>

              <p>Aquel primer destello de placer no le bastó. Para experimentar un éxtasis aún más inmenso, Griend decidió plasmar su mente en un «nuevo suelo», distinto del mundo bajo sus pies. Pero al anclar su mente allí quedó sujeto a una condición: solo podía sentir las emociones de la gente que también decidió crear, junto con las de los «Nuevos dioses» que forjó para ese lugar. A través de esos seres y de su propio sadismo, buscó multiplicar las sensaciones y el choque emocional.</p>

              <p>Convencido de que la fractura, el dolor y la rivalidad eran el motor de su placer, Griend impuso su perversión sobre todo el mundo. Inmortalizó su mandato en una grabación de piedra y lo divulgó entre las criaturas y pueblos bajo su dominio:</p>

              <blockquote class="lore-mandate">«Ninguno es igual; algunos pueden tener más capacidades físicas y otros intelectuales, así que deben elegir uno de esos. Al que no ose elegir ningún bando se le considerará hereje».</blockquote>

              <p>Desde entonces, esa ley se esparció por todo el mundo como un mandato divino y cruel, condenando a quienes se negaban a elegir a perder toda potestad ante los demás y a enfrentar con frecuencia la muerte, todo para que el dios pudiera seguir alimentándose del conflicto y el sufrimiento ajeno.</p>

              <p>Con el tiempo, el mandato de Griend moldeó dos bandos profundamente distintos: <span class="blood">Dean</span> y <span class="blood">Mrib</span>. Dean exaltaba la supremacía física, la dureza corporal y el derecho de los más fuertes a imponerse. Para su gente, el mundo exigía vigor, combate y dominio; quien no tenía la fuerza para sostener su postura quedaba relegado. Al frente estaba Lotus, una líder que, pese a gobernar una facción marcada por la fuerza y el orgullo, comprendía los estragos de la guerra y buscaba vías de paz con el bando rival.</p>

              <p>Mrib, en cambio, se inclinaba hacia el intelecto, la estrategia, el saber y la preservación mediante pactos. Sus integrantes confiaban en el ingenio, la planificación y los acuerdos para sostener el equilibrio entre los pueblos sin caer en la destrucción total. Su líder era Misrra, hermana de Lotus, quien apostaba por la diplomacia y los tratados para frenar un conflicto que amenazaba con devorarlo todo.</p>

              <p>Aunque pertenecían a bandos opuestos, Lotus y Misrra compartían el lazo de sangre y el deseo de evitar que el mundo volviera a arder. Durante siglos intentaron firmar distintos tratados de paz, pero cada vez que se filtraba la noticia estallaban disturbios en ciudades y pueblos. Dentro de Dean, lo que empezó como una pequeña aldea de ideas egocéntricas y extremistas fue ganando fuerza hasta que Aurus —un antiguo soldado problemático de Lotus que no compartía sus ideas— decidió organizar una facción rebelde dentro del propio bando.</p>

              <p>Aurus estaba profundamente enamorado de Lotus e intentaba una y otra vez hacerla cambiar de idea sobre la guerra, torturándose constantemente ante cada negativa. Ella jamás cedía. Pese a seguir enamorado, Aurus terminó convenciéndose de que debía hacer lo mejor para su gente: no solo sabía que en Mrib se burlaban diciendo que solo tenían músculos y que no podrían hacer su trabajo, sino que también se había enterado de que los rebajaban por considerarlos menos inteligentes y se mofaban de ellos por eso.</p>

              <p>Lotus se negó a ceder ante sus exigencias y resistió durante siglos pese a las bajas, pero la rebelión terminó desbordándola. Finalmente, los insurrectos invadieron Troth, su asentamiento principal, y arrasaron la ciudad. Cuando los rebeldes irrumpieron en la sala donde se encontraba Lotus, ella miró al líder de la insurrección con serenidad y le dijo:</p>

              <div class="lore-dialogue">
                <p><span class="speaker">Lotus</span>«Hace tiempo que no te veo, Aurus… suponía que ya estabas en camino».</p>
                <p><span class="speaker">Aurus</span>«Sabes por qué estoy aquí, y te daré una última oportunidad: cambia tu decisión o aténte a las consecuencias».</p>
              </div>

              <p>Lotus se acercó lentamente a él y, en un tono seductor, le susurró:</p>

              <div class="lore-dialogue">
                <p><span class="speaker">Lotus</span>«Yo te puedo hacer cambiar de opinión».</p>
              </div>

              <p>Pero Aurus, con el ego por los suelos y consumido por la humillación de saber que en Mrib los rebajaban por ser menos inteligentes y se burlaban de su pueblo, reprimió todo lo que sentía y tomó su decisión:</p>

              <div class="lore-dialogue">
                <p><span class="speaker">Aurus</span>«Esta vez estoy decidido, y haré todo lo posible para que dejen de burlarse de nuestro pueblo».</p>
              </div>

              <p>Acto seguido, le clavó la espada en el abdomen. Con un hilo de voz, Lotus lo miró y murmuró:</p>

              <div class="lore-dialogue">
                <p><span class="speaker">Lotus</span>«Ojalá hayas tomado la mejor decisión».</p>
              </div>

              <p>Aurus, sin apartar la mirada, le respondió con frialdad:</p>

              <div class="lore-dialogue">
                <p><span class="speaker">Aurus</span>«Sé que la es».</p>
              </div>

              <p>…antes de acabar con ella. En ese instante, Mrib perdió toda comunicación con Troth justo cuando el tratado definitivo estaba listo para firmarse.</p>

              <p>Sin saber lo ocurrido, Misrra envió un séquito de nobles en busca de respuestas. Al llegar, encontraron la capital reducida a ruinas y coronada por estandartes desconocidos. Exigieron una reunión urgente con Lotus en la sala principal, pero allí no había rastro de ella. La sospecha de una tragedia creció hasta que se escucharon pasos acercándose desde el exterior. Era Aurus, quien ahora comandaba aquella facción rebelde.</p>

              <p>Cargando una bolsa en la mano, soltó con tono burlesco: «¿Buscan a Lotus? Aquí está», y arrojó frente a ellos la cabeza decapitada de la hermana de Misrra. Después de aquella escena desgarradora, ningún miembro del séquito salió con vida, salvo un único mensajero a quien Aurus dejó escapar con una advertencia para Misrra: en pocos años, su bando aplastaría cualquier resistencia y tomaría el control absoluto de todo.</p>

              <p>Ese es el mundo que Griend ha estado alimentando. El fin del mundo se acerca, y los 40 elegidos serán arrojados a su ley: elegir un bando, sobrevivir treinta días y demostrar que su nombre merece ser recordado.</p>
                </div>
              </div>
            </div>

            <p class="lore-seal">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M12 2 22 12 12 22 2 12Z" stroke="currentColor" stroke-width="1"/>
                <path d="M12 7v10M7 12h10" stroke="currentColor" stroke-width="1" stroke-linecap="round"/>
              </svg>
              Una ley · Dos bandos · Una sola vida
            </p>
          </article>

          <aside class="fallen-wall" data-reveal aria-label="Muro de los caídos">
            <h3>Muro de los Caídos</h3>
            <div class="fallen-count">
              <strong id="fallenCount">00</strong>
              <span>Nombres<br>grabados</span>
            </div>
            <ul class="fallen-plaques">
              <li>— vacío —</li>
              <li>— vacío —</li>
              <li>— vacío —</li>
              <li>— vacío —</li>
            </ul>
            <p class="fallen-note">Ningún alma ha caído todavía. El primer nombre se grabará cuando el servidor abra sus puertas.</p>
          </aside>
        </div>

        <div class="phase-head">
          <h3>Las fases del juicio</h3>
          <p>30 días · la ley de Griend</p>
        </div>

        <div class="phase-grid" data-reveal>
          <button class="phase-card" type="button" aria-expanded="false">
            <span class="phase-plus" aria-hidden="true">+</span>
            <span class="phase-day">DÍA 01</span>
            <span class="phase-name">La Herida de Griend</span>
            <span class="phase-desc">La Puerta se abre. Los mobs perciben el olor del miedo y el mundo amanece en hardcore.</span>
            <span class="phase-detail"><span>Sin respawn, sin guía. Solo tu primer refugio y la certeza de que todo puede terminar esta noche.</span></span>
            <span class="phase-meter" aria-label="Dificultad 1 de 5">
              <i class="is-on"></i><i></i><i></i><i></i><i></i>
            </span>
          </button>

          <button class="phase-card" type="button" aria-expanded="false">
            <span class="phase-plus" aria-hidden="true">+</span>
            <span class="phase-day">DÍA 10</span>
            <span class="phase-name">La Ley de Dean</span>
            <span class="phase-desc">Las criaturas mutan: más velocidad, más resistencia, más hambre. La ley del más fuerte empieza a escribirse con sangre.</span>
            <span class="phase-detail"><span>Aparecen variantes nocturnas y los sonidos del bosque dejan de ser normales.</span></span>
            <span class="phase-meter" aria-label="Dificultad 2 de 5">
              <i class="is-on"></i><i class="is-on"></i><i></i><i></i><i></i>
            </span>
          </button>

          <button class="phase-card" type="button" aria-expanded="false">
            <span class="phase-plus" aria-hidden="true">+</span>
            <span class="phase-day">DÍA 20</span>
            <span class="phase-name">La Grieta de Mrib</span>
            <span class="phase-desc">El cielo se rompe. Rayos, granizo de ceniza y tormentas que incineran lo que tocan. La estrategia ya no basta.</span>
            <span class="phase-detail"><span>Sobrevivir ya no depende de tu espada, sino de la solidez de tu refugio.</span></span>
            <span class="phase-meter" aria-label="Dificultad 4 de 5">
              <i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i></i>
            </span>
          </button>

          <button class="phase-card" type="button" aria-expanded="false">
            <span class="phase-plus" aria-hidden="true">+</span>
            <span class="phase-day">DÍA 30</span>
            <span class="phase-name">El Trono de Griend</span>
            <span class="phase-desc">El sello se rompe y el último amanecer decide qué nombres permanecen. Griend observa desde el trono.</span>
            <span class="phase-detail"><span>Solo los que lleguen al amanecer serán recordados como leyenda.</span></span>
            <span class="phase-meter" aria-label="Dificultad 5 de 5">
              <i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i><i class="is-on"></i>
            </span>
          </button>
        </div>
      </div>
    </section>`;

window.PM_VIEWS.reglas = `<section class="section" id="reglas" aria-labelledby="rulesTitle">
      <div class="section-inner">
        <span class="section-ghost" aria-hidden="true">II</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Capítulo II · Reglas &amp; mecánicas</p>
          <h2 class="section-title" id="rulesTitle">LA LEY DE GRIEND</h2>
          <p class="section-lead">Griend no premia la suerte. <strong>Castiga cada error.</strong> Estas son las seis leyes que ningún participante puede romper.</p>
        </div>

        <div class="rules-grid" data-reveal>
          <article class="rule-card">
            <span class="rule-num">01</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 5c-9 0-15 6.2-15 14.2 0 4.7 2.3 7.8 5 10v4.3c0 1.2 1 2.2 2.2 2.2h2.3v3.6c0 1.7 1.4 3.1 3.1 3.1h4.8c1.7 0 3.1-1.4 3.1-3.1v-3.6h2.3c1.2 0 2.2-1 2.2-2.2v-4.3c2.7-2.2 5-5.3 5-10C39 11.2 33 5 24 5Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <circle cx="18" cy="20" r="3.1" fill="currentColor"/>
              <circle cx="30" cy="20" r="3.1" fill="currentColor"/>
              <path d="M24 25v5m-4 5v3.2m8-3.2v3.2" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <h3>Muerte Permanente</h3>
            <ul>
              <li>Si mueres, quedas eliminado.</li>
              <li>No se devuelven vidas por lag, salvo error grave comprobado del servidor con evidencia en video.</li>
            </ul>
          </article>

          <article class="rule-card">
            <span class="rule-num">02</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M18 8h18a3 3 0 0 1 3 3v26a3 3 0 0 1-3 3H18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <path d="M8 24h23m0 0-7-7m7 7-7 7" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
              <path d="M28 8v32" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>
            </svg>
            <h3>Prohibido evitar la muerte <span class="rule-alias">Combat Log</span></h3>
            <ul>
              <li>Desconectarse en medio de un combate, caída, lava o situación de peligro para evitar morir será sancionado con eliminación directa.</li>
            </ul>
          </article>

          <article class="rule-card">
            <span class="rule-num">03</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M24 4 40 10v12c0 9.6-6.4 16.5-16 21-9.6-4.5-16-11.4-16-21V10Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="m16 24 5.5 5.5L33 17" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
            <h3>Juego Limpio · Cero Hacks</h3>
            <ul>
              <li>Prohibido cualquier cliente modificado, X-Ray, autoclick, macros o mods que den ventaja injusta.</li>
              <li>Solo se permiten mods de optimización (Sodium, OptiFine, etc.) y estética básica.</li>
              <li>Tampoco el fullbright.</li>
            </ul>
          </article>

          <article class="rule-card">
            <span class="rule-num">04</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <rect x="15" y="17" width="18" height="22" rx="9" stroke="currentColor" stroke-width="1.5"/>
              <path d="M24 17v22M15 24H7m8 8H7m34-8h-8m8 8h-8" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
              <path d="m17 11 5 6m9-6-5 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <h3>Cero Exploits y Dupeo</h3>
            <ul>
              <li>Prohibido aprovechar bugs del juego o del servidor para duplicar ítems, atravesar bloques o farmear experiencia de forma ilegal.</li>
            </ul>
          </article>

          <article class="rule-card">
            <span class="rule-num">05</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path d="M8 22 24 8l16 14v18H8Z" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="M19 40V28h10v12" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round"/>
              <path d="m5 5 38 38" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" opacity=".55"/>
            </svg>
            <h3>Grifeo</h3>
            <ul>
              <li><strong>Server PvE hasta nuevo aviso.</strong></li>
              <li>Prohibido destruir bases, robar cofres o hacer trampas mortales (trapping) a otros jugadores.</li>
            </ul>
          </article>

          <article class="rule-card">
            <span class="rule-num">06</span>
            <svg class="rule-icon" viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <circle cx="17" cy="14" r="5" stroke="currentColor" stroke-width="1.5"/>
              <circle cx="33" cy="17" r="4" stroke="currentColor" stroke-width="1.5"/>
              <path d="M7 40c0-8 4.5-13 10-13s10 5 10 13M27 40c0-6 2.5-10 6-10 3.4 0 5.8 2.2 6.8 6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
            </svg>
            <h3>Convivencia</h3>
            <ul>
              <li>Respeto entre jugadores. Cero toxicidad extrema, spam o discriminación.</li>
              <li><strong>Las decisiones del Staff son definitivas.</strong></li>
            </ul>
          </article>
        </div>
      </div>
    </section>`;

window.PM_VIEWS.anuncios = `<section class="section" id="anuncios" aria-labelledby="announcementsTitle">
      <div class="section-inner">
        <span class="section-ghost" aria-hidden="true">III</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Capítulo III · Comunicados</p>
          <h2 class="section-title" id="announcementsTitle">ANUNCIOS Y EVENTOS</h2>
          <p class="section-lead">Las novedades oficiales del proyecto, fechas importantes y eventos de la comunidad se publicarán aquí para que nadie se pierda nada.</p>
        </div>

        <div class="announcements-grid" data-reveal>
          <article class="announcement-card">
            <div class="announcement-meta">
              <span class="announcement-tag">Anuncio</span>
              <time class="announcement-date" datetime="2026-12-15">15 DIC 2026</time>
            </div>
            <h3>La cuenta regresiva ya está en marcha</h3>
            <p>El inicio oficial de PERMADEATH queda fijado para el 15 de enero de 2027 a las 12:00 PM (hora Perú). El reloj avanza y no hay vuelta atrás: cuarenta participantes, treinta días y una única vida en juego. Afina tu estrategia, revisa las reglas y mantente atento a los próximos comunicados oficiales antes de que se abran las puertas.</p>
          </article>

          <article class="announcement-card">
            <div class="announcement-meta">
              <span class="announcement-tag announcement-tag--event">Evento</span>
              <time class="announcement-date" datetime="2027-01-10">10 ENE 2027</time>
            </div>
            <h3>Revelación final del roster</h3>
            <p>Los últimos participantes que completarán las 40 plazas serán anunciados pocos días antes de la apertura del servidor. Muy pronto se desvelarán los nombres restantes que enfrentarán el juicio de Griend. Revisa la sección de miembros para conocer a todos los elegidos, explorar sus perfiles y descubrir quiénes comparten tu destino en esta temporada.</p>
          </article>

          <article class="announcement-card">
            <div class="announcement-meta">
              <span class="announcement-tag announcement-tag--update">Actualización</span>
              <time class="announcement-date" datetime="2027-01-15">15 ENE 2027</time>
            </div>
            <h3>Apertura oficial del servidor</h3>
            <p>El día del estreno se publicará la IP oficial, el paquete de recursos obligatorio y las indicaciones de acceso final directamente en nuestro servidor de Discord. Una vez dentro, no habrá segundas oportunidades ni margen de error. Únete a la comunidad ahora para recibir las alertas al instante y asegurar tu entrada desde el primer segundo.</p>
          </article>
        </div>
      </div>
    </section>`;

window.PM_VIEWS.miembros = `<section class="section" id="miembros" aria-labelledby="membersTitle">
      <div class="section-inner section-inner--wide">
        <span class="section-ghost" aria-hidden="true">IV</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Capítulo IV · Roster oficial</p>
          <h2 class="section-title" id="membersTitle">LOS 40 ELEGIDOS</h2>
          <p class="section-lead">Cuarenta nombres. Cuarenta almas. Una sola vida para demostrar por qué fueron elegidos. <strong>Haz clic en una ficha para ver su expediente.</strong></p>
        </div>

        <p class="members-note" data-reveal>El roster se revela por fases. Las fichas marcadas como «Por Revelar» se anunciarán antes de la apertura del servidor.</p>

        <div class="members-toolbar" data-reveal>
          <div class="member-search">
            <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="10.5" cy="10.5" r="6.5" stroke="currentColor" stroke-width="1.4"/>
              <path d="m15.4 15.4 5 5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/>
            </svg>
            <label class="sr-only" for="memberSearch">Buscar participante por nickname</label>
            <input
              id="memberSearch"
              type="search"
              placeholder="Buscar por nickname o lema…"
              autocomplete="off"
              spellcheck="false"
              enterkeyhint="search">
          </div>

          <div class="member-filters" role="group" aria-label="Filtrar participantes">
            <button class="filter-btn is-active" type="button" data-filter="all" aria-pressed="true">Todos (<span data-count="all">40</span>)</button>
            <button class="filter-btn" type="button" data-filter="confirmado" aria-pressed="false">Confirmados (<span data-count="confirmado">6</span>)</button>
            <button class="filter-btn" type="button" data-filter="por-revelar" aria-pressed="false">Por Revelar (<span data-count="por-revelar">34</span>)</button>
          </div>
        </div>

        <div class="members-status-line">
          <span id="membersResult" aria-live="polite">Mostrando 40 de 40</span>
          <span id="membersSummary">6 confirmados · 34 por revelar</span>
        </div>

        <div class="member-grid" id="memberGrid"></div>
        <p class="members-empty" id="membersEmpty" hidden>No hay almas que coincidan con esa búsqueda. Prueba con otro nombre o limpia los filtros.</p>
      </div>
    </section>`;

window.PM_VIEWS.apoyo = `<section class="section" id="apoyo" aria-labelledby="supportTitle">
      <div class="section-inner">
        <span class="section-ghost" aria-hidden="true">V</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Capítulo V · Apoya el proyecto</p>
          <h2 class="section-title" id="supportTitle">APOYA LA LEYENDA</h2>
          <p class="section-lead">PERMADEATH es un proyecto hecho con pasión para la comunidad. Si quieres apoyar su crecimiento, <strong>aceptamos tu apoyo</strong> con total cariño y transparencia.</p>
        </div>

        <div class="support-wrap" data-reveal>
          <div class="support-card">
            <h3>Tu apoyo hace posible este mundo</h3>
            <p>Cada aporte ayuda a cubrir organización, mejoras, premios y detalles que hacen que la experiencia sea más épica para todos. No es una obligación: es una forma de ser parte de la construcción de esta historia.</p>
            <p>Si te nace apoyar, puedes hacerlo por Yape escaneando el QR. Gracias por creer en el proyecto y por acompañarnos desde el inicio.</p>
            <div class="support-note">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M12 21s-7-4.4-9.3-9A5.5 5.5 0 0 1 12 6.6 5.5 5.5 0 0 1 21.3 12c-2.3 4.6-9.3 9-9.3 9Z" stroke="currentColor" stroke-width="1.5"/><path d="M12 10.2v3.6M12 7.8h.01" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
              <span>Apoyo voluntario. Tu aporte no compra ventajas dentro del servidor: aquí todos juegan con las mismas reglas.</span>
            </div>
          </div>

          <div class="yape-qr-card">
            <span class="yape-badge">Yape</span>
            <div class="yape-qr-frame">
              <img id="yapeQrImage" src="yape-qr.png" alt="Código QR de Yape para apoyar PERMADEATH" loading="lazy" onerror="this.style.display='none';document.getElementById('yapeQrFallback').style.display='flex';">
              <div class="yape-qr-placeholder" id="yapeQrFallback" style="display:none;">
                <span>Coloca aquí tu QR de Yape</span>
                <small>Guarda la imagen como <strong>yape-qr.png</strong> en la carpeta del proyecto.</small>
              </div>
            </div>
            <p class="yape-name" id="yapeName">Apoya a PERMADEATH</p>
            <p class="yape-caption">Escanea el QR desde tu app de Yape<br>Gracias por tu apoyo</p>
          </div>
        </div>
      </div>
    </section>`;

window.PM_VIEWS.sponsors = `<section class="section" id="sponsors" aria-labelledby="sponsorsTitle">
      <div class="section-inner">
        <span class="section-ghost" aria-hidden="true">VI</span>

        <div class="section-head" data-reveal>
          <p class="section-kicker">Capítulo VI · Alianzas</p>
          <h2 class="section-title" id="sponsorsTitle">ALIANZAS OFICIALES</h2>
          <p class="section-lead">Ninguna supervivencia es solitaria. Estas marcas sostienen la infraestructura, la energía y el espectáculo de <strong>PERMADEATH</strong>.</p>
        </div>

        <div class="sponsor-grid" data-reveal>
          <article class="sponsor-card" style="--brand:#79c143; --brand-rgb:121,193,67">
            <span class="sponsor-index" aria-hidden="true">01</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoMonster">
                <title id="logoMonster">Monster Energy</title>
                <g fill="currentColor">
                  <path d="M8 7h7L9.2 23h6L9 47H2l6-24H2z"/>
                  <path d="M21 7h7l-5.8 16h6L22 47h-7l6-24h-6z"/>
                  <path d="M34 7h7l-5.8 16h6L35 47h-7l6-24h-6z"/>
                </g>
                <text x="50" y="28" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="900" letter-spacing=".3">MONSTER</text>
                <text x="51" y="43" font-family="Arial, Helvetica, sans-serif" font-size="9.5" font-weight="700" letter-spacing="5">ENERGY</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Monster Energy</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Bebidas energéticas oficiales para las maratones nocturnas de supervivencia.</p>
              <a class="sponsor-link" href="https://www.monsterenergy.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#00b8fc; --brand-rgb:0,184,252">
            <span class="sponsor-index" aria-hidden="true">02</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoLogitech">
                <title id="logoLogitech">Logitech G</title>
                <g fill="none" stroke="currentColor" stroke-width="2.1" stroke-linejoin="round">
                  <path d="m24 5 14 7.5v24L24 44 10 36.5v-24Z"/>
                  <path d="M32.2 19.4a7.2 7.2 0 1 0 0 10.9v-5.2h-6.9" stroke-linecap="round"/>
                </g>
                <text x="50" y="32" font-family="Arial, Helvetica, sans-serif" font-size="17.5" font-weight="800" letter-spacing="1.1">LOGITECH</text>
                <text x="151" y="33" font-family="Arial Black, Arial, Helvetica, sans-serif" font-size="27" font-weight="900">G</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Logitech G</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Periféricos gaming de alta precisión y equipamiento para los participantes.</p>
              <a class="sponsor-link" href="https://www.logitechg.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#f40009; --brand-rgb:244,0,9">
            <span class="sponsor-index" aria-hidden="true">03</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoCoca">
                <title id="logoCoca">Coca-Cola</title>
                <g fill="currentColor">
                  <text x="16" y="37" font-family="Brush Script MT, Segoe Script, Lucida Handwriting, cursive" font-size="33" font-style="italic" font-weight="700" letter-spacing="-.8" transform="rotate(-3 95 27)">Coca-Cola</text>
                  <path d="M20 45c30 6 93 5 151-5" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" opacity=".68"/>
                </g>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Coca-Cola</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Hidratación oficial de la comunidad y eventos especiales en vivo.</p>
              <a class="sponsor-link" href="https://www.coca-cola.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#f5c400; --brand-rgb:245,196,0">
            <span class="sponsor-index" aria-hidden="true">04</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoInca">
                <title id="logoInca">Inca Kola</title>
                <g fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round">
                  <circle cx="24" cy="27" r="10.5"/>
                  <path d="M24 7v6.5M24 40.5V47M4 27h6.5M37.5 27H44M9.8 12.8l4.6 4.6M33.6 36.6l4.6 4.6M38.2 12.8l-4.6 4.6M14.4 36.6l-4.6 4.6"/>
                </g>
                <path d="M17 27c2.1-5.2 11.9-5.2 14 0-2.1 5.2-11.9 5.2-14 0Z" fill="currentColor"/>
                <text x="53" y="25" font-family="Arial, Helvetica, sans-serif" font-size="17.5" font-weight="900" letter-spacing="1.5">INCA</text>
                <text x="53" y="43.5" font-family="Arial, Helvetica, sans-serif" font-size="17.5" font-weight="900" letter-spacing="1.5">KOLA</text>
                <text x="145" y="43" font-family="Arial, Helvetica, sans-serif" font-size="6.7" font-weight="700" letter-spacing="2.2" opacity=".8">PERÚ</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Inca Kola</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>El sabor oficial del Perú acompañando cada transmisión del evento.</p>
              <a class="sponsor-link" href="https://www.coca-cola.com/pe/es/brands/inca-kola" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#ef2b2d; --brand-rgb:239,43,45">
            <span class="sponsor-index" aria-hidden="true">05</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoBembos">
                <title id="logoBembos">Bembos</title>
                <g fill="currentColor">
                  <path d="M8 22.5c0-8 7.2-13.5 16.5-13.5S41 14.5 41 22.5H8Z"/>
                  <path d="M8.5 27.7h32v4.2h-32z"/>
                  <path d="M10 35.8c0 6.7 6 10.7 14.5 10.7S39 42.5 39 35.8H10Z"/>
                </g>
                <g fill="#080303" opacity=".95">
                  <circle cx="17" cy="17.5" r=".9"/>
                  <circle cx="24.5" cy="14.2" r=".9"/>
                  <circle cx="32" cy="18.2" r=".9"/>
                </g>
                <text x="53" y="29" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="900" letter-spacing="1.4">BEMBOS</text>
                <text x="54" y="43" font-family="Arial, Helvetica, sans-serif" font-size="7" font-weight="700" letter-spacing="4.2">HAMBURGUESAS</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Bembos</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Combos oficiales y recompensas gastronómicas para los sobrevivientes.</p>
              <a class="sponsor-link" href="https://www.bembos.com.pe" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#00a9e0; --brand-rgb:0,169,224">
            <span class="sponsor-index" aria-hidden="true">06</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoEntel">
                <title id="logoEntel">Entel Perú</title>
                <g fill="currentColor">
                  <circle cx="9" cy="37" r="2.3"/>
                  <circle cx="16" cy="31.5" r="2.3"/>
                  <circle cx="23" cy="24.5" r="2.3"/>
                  <circle cx="30" cy="16.5" r="2.3"/>
                  <path d="M8 22c9-2.8 16.5-7.3 22-12.2" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".52" stroke-linecap="round"/>
                </g>
                <text x="43" y="37" font-family="Arial, Helvetica, sans-serif" font-size="31" font-weight="800" letter-spacing="-.6">entel</text>
                <text x="118" y="36" font-family="Arial, Helvetica, sans-serif" font-size="7.5" font-weight="700" letter-spacing="3.2" opacity=".82">PERÚ</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Entel Perú</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Conectividad de baja latencia y soporte de red para los jugadores.</p>
              <a class="sponsor-link" href="https://www.entel.pe" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#e4002b; --brand-rgb:228,0,43">
            <span class="sponsor-index" aria-hidden="true">07</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoRedBull">
                <title id="logoRedBull">Red Bull</title>
                <g>
                  <circle cx="25" cy="27" r="12.5" fill="none" stroke="currentColor" stroke-width="1.7"/>
                  <path d="M14.5 30.5c-4-2.3-6.2-6.4-5.3-10.7 3.2 1 5.8 3.3 7.1 6.1l-1.7 1.9 3.3.8-1.2 3.4ZM35.5 30.5c4-2.3 6.2-6.4 5.3-10.7-3.2 1-5.8 3.3-7.1 6.1l1.7 1.9-3.3.8 1.2 3.4Z" fill="currentColor"/>
                  <path d="m19 20.6 3.1 2 2.9-3 2.9 3 3.1-2" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
                </g>
                <text x="51" y="27" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="800" letter-spacing=".5">RED</text>
                <text x="51" y="44" font-family="Arial, Helvetica, sans-serif" font-size="18" font-weight="800" letter-spacing=".5">BULL</text>
                <text x="103" y="43" font-family="Arial, Helvetica, sans-serif" font-size="6.5" font-weight="700" letter-spacing="2.3" opacity=".72">ENERGY DRINK</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Red Bull</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Impulso oficial para los desafíos extremos y las noches de resistencia de Griend.</p>
              <a class="sponsor-link" href="https://www.redbull.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#e0002a; --brand-rgb:224,0,42">
            <span class="sponsor-index" aria-hidden="true">08</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoHyperX">
                <title id="logoHyperX">HyperX</title>
                <path d="M7 8h8.3v13.2L24.5 8H34L22 26.7 34.7 46H24.8l-9.5-14.2V46H7Z" fill="currentColor"/>
                <text x="47" y="33" font-family="Arial, Helvetica, sans-serif" font-size="22" font-weight="900" letter-spacing="1.1">HYPERX</text>
                <path d="M158 33h20" stroke="currentColor" stroke-width="2" opacity=".58"/>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>HyperX</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Audio envolvente y micrófonos profesionales para la comunicación del servidor.</p>
              <a class="sponsor-link" href="https://hyperx.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#44d62c; --brand-rgb:68,214,44">
            <span class="sponsor-index" aria-hidden="true">09</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoRazer">
                <title id="logoRazer">Razer</title>
                <g fill="currentColor">
                  <path d="m25 4 4.7 8.5-4.7 3.1-4.7-3.1Z"/>
                  <path d="m12.7 14.8 5.8 6.9-4 2.7-4.2-2.1-3.8 2.5-1.2-4.6Z"/>
                  <path d="m37.3 14.8-5.8 6.9 4 2.7 4.2-2.1 3.8 2.5 1.2-4.6Z"/>
                  <path d="M23.7 17.2h2.6l1.7 12.6L25 46l-3-16.2Z"/>
                  <path d="m15.6 24.2 5 4.2-5.5 12.3-4.1-8.7Z"/>
                  <path d="m34.4 24.2-5 4.2 5.5 12.3 4.1-8.7Z"/>
                </g>
                <text x="50" y="33" font-family="Arial, Helvetica, sans-serif" font-size="24" font-weight="900" letter-spacing="3.1">RAZER</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Razer</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Hardware de alto rendimiento y premios para los finalistas de la temporada.</p>
              <a class="sponsor-link" href="https://www.razer.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>

          <article class="sponsor-card" style="--brand:#5865f2; --brand-rgb:88,101,242">
            <span class="sponsor-index" aria-hidden="true">10</span>
            <div class="sponsor-logo-box">
              <svg class="sponsor-logo" viewBox="0 0 190 54" role="img" aria-labelledby="logoDiscord">
                <title id="logoDiscord">Discord</title>
                <g transform="translate(7 11) scale(1.34)" fill="currentColor">
                  <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.865-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.058a.082.082 0 0 0 .031.056 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.873-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.291a.074.074 0 0 1 .078-.011c3.928 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .079.009c.12.099.246.198.373.292a.077.077 0 0 1-.006.128 12.3 12.3 0 0 1-1.873.891.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.029ZM8.02 15.331c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.956 2.419-2.157 2.419Zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.419 0 1.334-.946 2.419-2.157 2.419Z"/>
                </g>
                <text x="47" y="35" font-family="Arial Rounded MT Bold, Arial, Helvetica, sans-serif" font-size="24" font-weight="700" letter-spacing="-.7">discord</text>
              </svg>
            </div>
            <div class="sponsor-content">
              <h3>Discord</h3>
              <p class="sponsor-aporte"><span>Aporte oficial</span>Plataforma oficial de comunicación, roles y sala de espera del servidor.</p>
              <a class="sponsor-link" href="https://discord.com" target="_blank" rel="noopener noreferrer">Visitar sitio <span aria-hidden="true">↗</span></a>
            </div>
          </article>
        </div>
      </div>
    </section>`;
