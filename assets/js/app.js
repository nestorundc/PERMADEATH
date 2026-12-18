    /* ============================================================
       CONFIGURACIÓN DEL EVENTO
       Reemplaza "#DISCORD_INVITE" por la invitación real de Discord.
       ============================================================ */
    const EVENT_CONFIG = Object.freeze({
      targetDate: "2027-01-15T12:00:00-05:00",
      discordInvite: "https://discord.gg/QZqHxCMaSC",
      twitterUrl: "https://x.com/PERMADEATHPE",
      instagramUrl: "https://www.instagram.com/permadeathpe_",
      eventName: "PERMADEATH",
      unrevealedSkin: "lxcas1510",
      skinRenderer: "https://skinrender.dev/render/",
      nameMcProfile: "https://namemc.com/profile/",
      yapeQR: "yape-qr.jpeg",
      yapeName: "Apoya a PERMADEATH",
      adminPassword: "permadeath2027",
      storageKey: "permadeath_roster_v2"
    });

    (() => {
      "use strict";

      const $ = (selector, context = document) => context.querySelector(selector);
      const $$ = (selector, context = document) => Array.from(context.querySelectorAll(selector));
      const pad = (value, length = 2) => String(value).padStart(length, "0");
      const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

            /* ---------- Navegaci?n: p?gina ?nica + Apoyo aparte ---------- */
      const MAIN_SECTION_IDS = ["inicio", "lore", "reglas", "anuncios", "miembros", "sponsors"];
      const ALL_NAV_IDS = [...MAIN_SECTION_IDS, "apoyo"];
      const navLinks = $$(".site-nav a, .footer-nav a");
      const mainPage = document.getElementById("mainPage");
      const apoyoPage = document.getElementById("apoyoPage");

      function setActiveNav(id) {
        navLinks.forEach((link) => {
          const active = link.getAttribute("href") === "#" + id;
          if (active && link.closest(".site-nav")) {
            link.setAttribute("aria-current", "location");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      }

      function showApoyoPage(updateHash = true) {
        if (mainPage) mainPage.hidden = true;
        if (apoyoPage) apoyoPage.hidden = false;
        setActiveNav("apoyo");
        if (updateHash) {
          try { history.replaceState(null, "", "#apoyo"); } catch (e) { /* noop */ }
        }
        // reveal items inside apoyo
        $$("#apoyoPage [data-reveal]").forEach((item) => item.classList.add("is-revealed"));
        window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
      }

      function showMainPage(targetId, updateHash = true, smooth = true) {
        if (mainPage) mainPage.hidden = false;
        if (apoyoPage) apoyoPage.hidden = true;

        const sectionId = MAIN_SECTION_IDS.includes(targetId) ? targetId : "inicio";
        setActiveNav(sectionId);

        if (updateHash) {
          try { history.replaceState(null, "", "#" + sectionId); } catch (e) { /* noop */ }
        }

        const target = document.getElementById(sectionId);
        if (target) {
          const headerH = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--header-h"), 10) || 74;
          const top = target.getBoundingClientRect().top + window.scrollY - headerH - 12;
          window.scrollTo({ top: Math.max(0, top), behavior: (smooth && !reduceMotion) ? "smooth" : "auto" });
        } else {
          window.scrollTo({ top: 0, behavior: (smooth && !reduceMotion) ? "smooth" : "auto" });
        }
      }

      document.addEventListener("click", (e) => {
        const link = e.target.closest('a[href^="#"]');
        if (!link) return;
        const id = link.getAttribute("href").slice(1);
        if (!ALL_NAV_IDS.includes(id)) return;
        e.preventDefault();
        if (id === "apoyo") {
          showApoyoPage(true);
        } else {
          showMainPage(id, true, true);
        }
      });

      // Resaltar secci?n activa al hacer scroll en la p?gina principal
      function setupScrollSpy() {
        const sections = MAIN_SECTION_IDS
          .map((id) => document.getElementById(id))
          .filter(Boolean);
        if (!sections.length || !("IntersectionObserver" in window)) return;

        let current = "inicio";
        const observer = new IntersectionObserver((entries) => {
          if (apoyoPage && !apoyoPage.hidden) return;
          // pick the most visible intersecting section
          const visible = entries
            .filter((e) => e.isIntersecting)
            .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
          if (visible) {
            current = visible.target.id;
            setActiveNav(current);
          }
        }, {
          root: null,
          rootMargin: "-20% 0px -55% 0px",
          threshold: [0, 0.25, 0.5]
        });

        sections.forEach((s) => observer.observe(s));
      }
      setupScrollSpy();

      // Ruta inicial
      (function handleInitialRoute() {
        const hash = (window.location.hash || "").replace("#", "");
        if (hash === "apoyo") {
          showApoyoPage(false);
          window.scrollTo({ top: 0, behavior: "auto" });
          return;
        }
        // mostrar p?gina principal
        if (mainPage) mainPage.hidden = false;
        if (apoyoPage) apoyoPage.hidden = true;
        if (MAIN_SECTION_IDS.includes(hash) && hash !== "inicio") {
          // esperar layout para scroll preciso
          setActiveNav(hash);
          requestAnimationFrame(() => showMainPage(hash, false, false));
        } else {
          setActiveNav("inicio");
          window.scrollTo({ top: 0, behavior: "auto" });
        }
      })();

      /* ---------- Fecha objetivo (hora exacta de Perú) ---------- */
      const targetDate = new Date(EVENT_CONFIG.targetDate);
      const targetTime = targetDate.getTime();

      if (!Number.isFinite(targetTime)) {
        console.error("La fecha objetivo de EVENT_CONFIG no es válida:", EVENT_CONFIG.targetDate);
        return;
      }

      const dom = {
        header: $("#siteHeader"),
        timer: $("#timer"),
        days: $("#days"),
        hours: $("#hours"),
        minutes: $("#minutes"),
        seconds: $("#seconds"),
        // milliseconds removed
        clockShell: $("#clockShell"),
        countdownMeta: $("#countdownMeta"),
        statusLine: $("#statusLine"),
        targetTime: $("#targetTime"),
        eventLive: $("#eventLive"),
        soundToggle: $("#soundToggle"),
        soundState: $("#soundState"),
        ambientToggle: $("#ambientToggle"),
        ambientState: $("#ambientState"),
        toast: $("#toast"),
        heroSponsorsRow: $("#heroSponsorsRow"),
        memberGrid: $("#memberGrid"),
        membersResult: $("#membersResult"),
        membersSummary: $("#membersSummary"),
        membersEmpty: $("#membersEmpty"),
        memberSearch: $("#memberSearch"),
        memberModal: $("#memberModal"),
        modalClose: $("#modalClose"),
        modalSkin: $("#modalSkin"),
        modalSkinSide: $("#modalSkinSide"),
        modalCountryFlag: $("#modalCountryFlag"),
        modalNumber: $("#modalNumber"),
        modalName: $("#modalName"),
        modalChips: $("#modalChips"),
        modalQuote: $("#modalQuote"),
        modalLives: $("#modalLives"),
        modalDays: $("#modalDays"),
        modalHours: $("#modalHours"),
        modalCountry: $("#modalCountry"),
        modalStatus: $("#modalStatus"),
        modalNameMc: $("#modalNameMc")
      };

      const values = {
        days: dom.days,
        hours: dom.hours,
        minutes: dom.minutes,
        seconds: dom.seconds,
        // milliseconds removed
      };

      let lastValues = Object.create(null);
      let isOpen = false;
      let countdownFrame = 0;
      let toastTimer = 0;

      function showToast(message) {
        dom.toast.textContent = message;
        dom.toast.classList.add("is-visible");
        clearTimeout(toastTimer);
        toastTimer = window.setTimeout(() => {
          dom.toast.classList.remove("is-visible");
        }, 4400);
      }

      /* ---------- Redes sociales (X / Instagram) ---------- */
      $$("[data-social]").forEach((link) => {
        const url = link.dataset.social === "twitter" ? EVENT_CONFIG.twitterUrl : EVENT_CONFIG.instagramUrl;
        if (url && !url.startsWith("#")) {
          link.href = url;
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        } else {
          link.removeAttribute("href");
          link.addEventListener("click", (event) => {
            event.preventDefault();
            showToast("Red social oficial disponible muy pronto.");
          });
        }
      });

      /* ---------- QR de Yape ---------- */
      const yapeImg = $("#yapeQrImage");
      const yapeFallback = $("#yapeQrFallback");
      if (yapeImg) {
        yapeImg.src = EVENT_CONFIG.yapeQR;
        yapeImg.addEventListener("error", () => {
          yapeImg.style.display = "none";
          if (yapeFallback) yapeFallback.style.display = "flex";
        });
      }
      const yapeNameEl = $("#yapeName");
      if (yapeNameEl) yapeNameEl.textContent = EVENT_CONFIG.yapeName;

      /* ---------- Enlaces de Discord ---------- */
      const discordLinks = $$("[data-discord]");
      const isPlaceholder = EVENT_CONFIG.discordInvite.startsWith("#");

      discordLinks.forEach((link) => {
        link.href = isPlaceholder ? "#" : EVENT_CONFIG.discordInvite;
        if (isPlaceholder) {
          link.removeAttribute("target");
          link.addEventListener("click", (event) => {
            event.preventDefault();
            showToast("La invitación oficial se habilitará muy pronto. ¡Atento al anuncio!");
          });
        } else {
          link.target = "_blank";
          link.rel = "noopener noreferrer";
        }
      });

      /* ---------- Cuenta regresiva ---------- */
      function setValue(element, next) {
        const key = element.id;
        if (lastValues[key] !== next) {
          element.textContent = next;
          lastValues[key] = next;
        }
      }

      function renderCountdown(remaining) {
        const safeRemaining = Math.max(0, remaining);
        const days = Math.floor(safeRemaining / 86400000);
        const hours = Math.floor(safeRemaining / 3600000) % 24;
        const minutes = Math.floor(safeRemaining / 60000) % 60;
        const seconds = Math.floor(safeRemaining / 1000) % 60;
        // milliseconds removed

        setValue(values.days, pad(days));
        setValue(values.hours, pad(hours));
        setValue(values.minutes, pad(minutes));
        setValue(values.seconds, pad(seconds));
      }

      function openEvent() {
        if (isOpen) return;
        isOpen = true;

        renderCountdown(0);
        document.body.classList.add("is-live");
        dom.timer.hidden = true;
        dom.countdownMeta.hidden = true;
        dom.eventLive.hidden = false;
        dom.eventLive.classList.add("is-live");
        document.title = "¡LAS PUERTAS SE HAN ABIERTO! | PERMADEATH";

        if (window.SoundEngine) window.SoundEngine.stop();
        cancelAnimationFrame(countdownFrame);
      }

      function updateCountdown() {
        if (isOpen) return;

        const now = (window.performance && performance.timeOrigin)
          ? performance.timeOrigin + performance.now()
          : Date.now();
        const remaining = targetTime - now;

        if (remaining <= 0) {
          openEvent();
          return;
        }

        renderCountdown(remaining);
        countdownFrame = requestAnimationFrame(updateCountdown);
      }

      if (targetTime <= Date.now()) {
        openEvent();
      } else {
        renderCountdown(targetTime - Date.now());
        countdownFrame = requestAnimationFrame(updateCountdown);
      }

      /* ---------- Datos finales de fecha ---------- */
      dom.targetTime.dateTime = EVENT_CONFIG.targetDate;
      dom.targetTime.title = new Intl.DateTimeFormat("es-PE", {
        dateStyle: "full",
        timeStyle: "long",
        timeZone: "America/Lima"
      }).format(targetDate);

      /* ============================================================
         ROSTER OFICIAL — reemplaza los nombres provisionales aquí.
         estado: "confirmado" | "por-revelar"
         ============================================================ */
      const DEFAULT_PARTICIPANTES = [
        { numero: 1, nick: "_PetitAless", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Si post malone fuera bueno sería post buenon.", pais: "peru" },
        { numero: 2, nick: "ZzzangelzzZ", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Face your fear, you will survive.", pais: "peru" },
        { numero: 3, nick: "Quakeer", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "inga tu roña", pais: "mx" },
        { numero: 4, nick: "Kirito3006", estado: "confirmado", premium: false, skinNick: "J6A0", vida: "vivo", dias: 0, horas: 0, frase: "La guerra nunca cambia, solo cambian las armas.", pais: "peru" },
        { numero: 5, nick: "Razordead01", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Pendejo no dura nada.", pais: "arg" },
        { numero: 6, nick: "SloppyRacketeer", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "...", pais: "mx" },
        { numero: 7, nick: "nessstorr", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Haría esto todo el día.", pais: "peru" },
        { numero: 8, nick: "dnnial", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "ya vagiiiii", pais: "peru" },
        { numero: 9, nick: "zennhe", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Isekai enjoyer", pais: "peru" },
        { numero: 10, nick: "ttrysw", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Un último baile.", pais: "peru" },
        { numero: 11, nick: "gzie", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "MORÍ AMÁNDOTE CAMI.", pais: "peru" },
        { numero: 12, nick: "ImHanzel", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Ayeye Enjoyer", pais: "peru" },
        { numero: 13, nick: "loversssrockkk", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "La muerte es como el viento, siempre a mi lado.", pais: "peru" },
        { numero: 14, nick: "HeartWhispers", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Los tontos no tienen cura.", pais: "peru" },
        { numero: 15, nick: "kenz0hh", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Juve te extraño.", pais: "sv" },
        { numero: 16, nick: "TerioLaBurra1043", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Si mis pantalones se ponen marrones... Corre.", pais: "peru" },
        { numero: 17, nick: "Raowot", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Tengo un brazo mucho mas grande que el otro.", pais: "peru" },
        { numero: 18, nick: "NeyKat", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Nothing... Nothing...", pais: "bo" },
        { numero: 19, nick: "apros99", estado: "confirmado", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Entré solo por el chisme y ya me quedé por el admin.", pais: "peru" },
        { numero: 20, nick: "HexaFlame", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Seis lados, una sola oportunidad.", pais: "" },
        { numero: 21, nick: "MishiAsesino", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Ronroneo antes de acuchillar.", pais: "" },
        { numero: 22, nick: "GhostPixel", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Ya estoy detrás de ti.", pais: "" },
        { numero: 23, nick: "CobreViejo", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Vale más mi pico que tu armadura.", pais: "" },
        { numero: 24, nick: "NocturnoX", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "El sol es para los débiles.", pais: "" },
        { numero: 25, nick: "DamaDeHierro", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "La armadura no hace al guerrero.", pais: "" },
        { numero: 26, nick: "TumiLegend", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Forjado por los dioses del Perú.", pais: "" },
        { numero: 27, nick: "CeroPiedad", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "El nombre lo dice todo.", pais: "" },
        { numero: 28, nick: "AlbaRoja", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Amaneceré sobre tu tumba.", pais: "" },
        { numero: 29, nick: "JetKun", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Velocidad sin frenos ni piedad.", pais: "" },
        { numero: 30, nick: "Mística", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Puedo oler el miedo en tu inventario.", pais: "" },
        { numero: 31, nick: "CuyVolador", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Nadie sospecha del roedor.", pais: "" },
        { numero: 32, nick: "FuriaAndina", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "La altura no me quita el aire: me lo da.", pais: "" },
        { numero: 33, nick: "PanConChicharrón", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Desayuno antes de destruirte.", pais: "" },
        { numero: 34, nick: "OnyxWolf", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Aúllo cuando cae la última vida.", pais: "" },
        { numero: 35, nick: "SerpienteDeCobre", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Me arrastro, espero, muerdo.", pais: "" },
        { numero: 36, nick: "TemploOculto", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Veinte trampas y una puerta.", pais: "" },
        { numero: 37, nick: "YanaPuma", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "El puma negro no pide permiso.", pais: "" },
        { numero: 38, nick: "ÚltimoEco", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Soy el sonido que queda cuando todos callan.", pais: "" },
        { numero: 39, nick: "CazadorDeSueños", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Tus sueños son mi botín.", pais: "" },
        { numero: 40, nick: "FénixRoto", estado: "por-revelar", premium: true, skinNick: "", vida: "vivo", dias: 0, horas: 0, frase: "Resucitar no está en las reglas.", pais: "" }
      ];

      function normalizePlayer(p, index) {
        const numero = Number(p && p.numero) || (index + 1);
        const estado = p && p.estado === "por-revelar" ? "por-revelar" : "confirmado";
        const vida = p && p.vida === "muerto" ? "muerto" : "vivo";
        const premiumRaw = p && p.premium;
        const premiumText = String(premiumRaw).toLowerCase();
        const premium = premiumRaw === true || premiumRaw === 1 || premiumRaw === "1" || premiumRaw === "true" || premiumText === "si" || premiumText === "sí";
        return {
          numero,
          nick: String((p && p.nick) || ("Jugador" + numero)),
          estado,
          vida,
          premium,
          skinNick: String((p && (p.skinNick || p.skin || p.namemcSkin)) || ""),
          pais: String((p && (p.pais || p.country)) || ""),
          dias: Math.max(0, Number(p && p.dias) || 0),
          horas: Math.max(0, Number(p && p.horas) || 0),
          frase: String((p && p.frase) || "...")
        };
      }

      function loadRoster() {
        try {
          const raw = localStorage.getItem(EVENT_CONFIG.storageKey);
          if (!raw) return DEFAULT_PARTICIPANTES.map(normalizePlayer);
          const parsed = JSON.parse(raw);
          if (!Array.isArray(parsed) || !parsed.length) return DEFAULT_PARTICIPANTES.map(normalizePlayer);
          return parsed.map(normalizePlayer).sort((a, b) => a.numero - b.numero);
        } catch (e) {
          return DEFAULT_PARTICIPANTES.map(normalizePlayer);
        }
      }

      function saveRoster() {
        try { localStorage.setItem(EVENT_CONFIG.storageKey, JSON.stringify(PARTICIPANTES)); }
        catch (e) { /* ignore */ }
      }

      let PARTICIPANTES = loadRoster();


      /* ---------- Utilidades de roster ---------- */
      const escapeHTML = (value) => String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#39;");

      const normalize = (value) => String(value)
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .trim();

      const skinURL = (nick, size) =>
        EVENT_CONFIG.skinRenderer + encodeURIComponent(nick) + "/body?size=" + size;

      const UNREVEALED_NICK = "???";
      const UNREVEALED_CARD_QUOTE = "«Identidad clasificada hasta el anuncio oficial.»";
      const UNREVEALED_MODAL_QUOTE = "«Expediente sellado por orden de Griend.»";
      const isConfirmedPlayer = (player) => player.estado === "confirmado";
      const displayNick = (player) => isConfirmedPlayer(player) ? player.nick : UNREVEALED_NICK;

      const svgFlag = (content) =>
        "data:image/svg+xml," + encodeURIComponent(
          '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 40">' + content + '</svg>'
        );

      const COUNTRY_FLAGS = {
        "mx": { code: "mx", name: "M\u00e9xico", flag: svgFlag('<rect width="20" height="40" fill="#006847"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce1126"/><circle cx="30" cy="20" r="4" fill="#7a4b21"/>') },
        "mexico": { code: "mx", name: "M\u00e9xico", flag: svgFlag('<rect width="20" height="40" fill="#006847"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#ce1126"/><circle cx="30" cy="20" r="4" fill="#7a4b21"/>') },
        "arg": { code: "ar", name: "Argentina", flag: svgFlag('<rect width="60" height="40" fill="#75aadb"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><circle cx="30" cy="20" r="4" fill="#f6c700"/><circle cx="30" cy="20" r="2" fill="#e8a800"/>') },
        "ar": { code: "ar", name: "Argentina", flag: svgFlag('<rect width="60" height="40" fill="#75aadb"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><circle cx="30" cy="20" r="4" fill="#f6c700"/><circle cx="30" cy="20" r="2" fill="#e8a800"/>') },
        "argentina": { code: "ar", name: "Argentina", flag: svgFlag('<rect width="60" height="40" fill="#75aadb"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><circle cx="30" cy="20" r="4" fill="#f6c700"/><circle cx="30" cy="20" r="2" fill="#e8a800"/>') },
        "peru": { code: "pe", name: "Per\u00fa", flag: svgFlag('<rect width="20" height="40" fill="#d91023"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#d91023"/>') },
        "per\u00fa": { code: "pe", name: "Per\u00fa", flag: svgFlag('<rect width="20" height="40" fill="#d91023"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#d91023"/>') },
        "pe": { code: "pe", name: "Per\u00fa", flag: svgFlag('<rect width="20" height="40" fill="#d91023"/><rect x="20" width="20" height="40" fill="#fff"/><rect x="40" width="20" height="40" fill="#d91023"/>') },
        "bolivia": { code: "bo", name: "Bolivia", flag: svgFlag('<rect width="60" height="13.34" fill="#d91023"/><rect y="13.34" width="60" height="13.32" fill="#f4d000"/><rect y="26.66" width="60" height="13.34" fill="#007934"/><circle cx="30" cy="20" r="4" fill="#7a4b21"/>') },
        "bo": { code: "bo", name: "Bolivia", flag: svgFlag('<rect width="60" height="13.34" fill="#d91023"/><rect y="13.34" width="60" height="13.32" fill="#f4d000"/><rect y="26.66" width="60" height="13.34" fill="#007934"/><circle cx="30" cy="20" r="4" fill="#7a4b21"/>') },
        "sv": { code: "sv", name: "El Salvador", flag: svgFlag('<rect width="60" height="40" fill="#0b4ea2"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#0b4ea2"/><rect x="25" y="15" width="10" height="10" fill="#f4d000"/>') },
        "elsalvador": { code: "sv", name: "El Salvador", flag: svgFlag('<rect width="60" height="40" fill="#0b4ea2"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#0b4ea2"/><rect x="25" y="15" width="10" height="10" fill="#f4d000"/>') },
        "el salvador": { code: "sv", name: "El Salvador", flag: svgFlag('<rect width="60" height="40" fill="#0b4ea2"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#0b4ea2"/><rect x="25" y="15" width="10" height="10" fill="#f4d000"/>') },
        "salvador": { code: "sv", name: "El Salvador", flag: svgFlag('<rect width="60" height="40" fill="#0b4ea2"/><rect y="13.34" width="60" height="13.32" fill="#fff"/><rect y="26.66" width="60" height="13.34" fill="#0b4ea2"/><rect x="25" y="15" width="10" height="10" fill="#f4d000"/>') },
        "cl": { code: "cl", name: "Chile", flag: svgFlag('<rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#d91023"/><rect width="24" height="20" fill="#0b4ea2"/><path d="M12 3l2.2 6.9h7.3l-5.9 4.3 2.3 7-6-4.4-6 4.4 2.3-7-5.9-4.3h7.3z" fill="#fff"/>') },
        "chile": { code: "cl", name: "Chile", flag: svgFlag('<rect width="60" height="20" fill="#fff"/><rect y="20" width="60" height="20" fill="#d91023"/><rect width="24" height="20" fill="#0b4ea2"/><path d="M12 3l2.2 6.9h7.3l-5.9 4.3 2.3 7-6-4.4-6 4.4 2.3-7-5.9-4.3h7.3z" fill="#fff"/>') }
      };

      function resolveCountry(country) {
        if (!country) return null;
        const key = String(country).trim().toLowerCase();
        return COUNTRY_FLAGS[key] || null;
      }

      function countryFlagHTML(country, variant) {
        const data = resolveCountry(country);
        if (!data) return "";
        return '<img class="country-flag country-flag--' + variant + '" src="' + data.flag + '" data-country="' + data.code + '" alt="Bandera de ' + data.name + '" title="' + data.name + '" loading="lazy" decoding="async">';
      }

      function countryOptionsHTML(selected) {
        const selectedKey = resolveCountry(selected);
        const options = [
          ["", "Sin país"],
          ["mx", "México"],
          ["ar", "Argentina"],
          ["pe", "Perú"],
          ["bo", "Bolivia"],
          ["sv", "El Salvador"],
          ["cl", "Chile"]
        ];
        return options.map(([value, label]) =>
          '<option value="' + value + '"' + ((selectedKey && selectedKey.code === value) || (!selectedKey && value === "") ? " selected" : "") + '>' + label + '</option>'
        ).join("");
      }

      const skinNickFor = (player) => {
        if (!isConfirmedPlayer(player)) return EVENT_CONFIG.unrevealedSkin;
        if (player.premium) return player.nick;
        return player.skinNick || player.nick;
      };

      const skinFor = (player, size) =>
        skinURL(skinNickFor(player), size);

      function attachSkinFallback(img) {
        img.addEventListener("error", () => {
          const step = Number(img.dataset.fallbackStep || 0);
          if (img.dataset.allowSteve !== "false" && step === 0 && !/\/Steve\//.test(img.src)) {
            img.dataset.fallbackStep = "1";
            img.src = skinURL("Steve", img.dataset.size || "180");
            return;
          }
          img.removeAttribute("src");
          const holder = img.closest(".member-skin, .modal-skin-side");
          if (holder) holder.classList.add("skin-missing");
        });
      }

      /* ---------- Construcción de fichas ---------- */
      const memberCards = [];
      const memberFragment = document.createDocumentFragment();
      const seenNumbers = new Set();

      PARTICIPANTES.forEach((player) => {
        if (seenNumbers.has(player.numero)) return;
        seenNumbers.add(player.numero);

        const number = pad(player.numero);
        const confirmed = isConfirmedPlayer(player);
        const visibleNick = displayNick(player);
        const card = document.createElement("button");
        card.type = "button";
        card.className = "member-card" + (confirmed ? "" : " member-card--unrevealed") + (confirmed && player.vida === "muerto" ? " member-card--dead" : "");
        card.dataset.index = String(memberCards.length);
        card.setAttribute(
          "aria-label",
          confirmed
            ? "Ver ficha de " + player.nick + ", participante número " + player.numero
            : "Ver ficha de un participante por revelar, número " + player.numero
        );

        card.innerHTML =
          '<span class="member-glare" aria-hidden="true"></span>' +
          '<span class="member-top">' +
            '<span class="member-number">#' + number + '</span>' +
            (!confirmed
              ? '<span class="state-chip state-chip--unrevealed">POR REVELAR</span>'
              : (player.vida === "muerto"
                ? '<span class="state-chip state-chip--dead">MUERTO</span>'
                : '<span class="state-chip state-chip--alive"><i aria-hidden="true"></i>VIVO</span>')) +
          '</span>' +
          '<span class="member-skin">' +
            '<img src="' + skinFor(player, 180) + '" alt="' +
              (confirmed ? "Skin de " + escapeHTML(player.nick) : "Silueta clasificada de un participante por revelar") +
              '" loading="lazy" decoding="async" data-size="180" data-allow-steve="' + (confirmed ? "true" : "false") + '"' +
              (confirmed && !player.premium && player.skinNick ? ' title="Skin: ' + escapeHTML(player.skinNick) + '"' : '') + '>' +
            (confirmed ? countryFlagHTML(player.pais, "card") : "") +
          '</span>' +
          '<span class="member-body">' +
            '<span class="member-name">' + escapeHTML(visibleNick) + '</span>' +
            '<span class="member-quote">' + escapeHTML(confirmed ? "«" + player.frase + "»" : UNREVEALED_CARD_QUOTE) + '</span>' +
            '<span class="member-foot">' +
              (confirmed ? '<span class="confirm-tag">CONFIRMADO</span>' : '<span></span>') +
              '<span class="view-hint">VER FICHA ↗</span>' +
            '</span>' +
          '</span>';

        const img = card.querySelector("img");
        attachSkinFallback(img);

        card.addEventListener("click", () => openMemberModal(player, card));
        memberFragment.appendChild(card);
        memberCards.push({ el: card, player });
      });

      dom.memberGrid.appendChild(memberFragment);

      /* ---------- Contadores de filtros ---------- */
      const total = PARTICIPANTES.length;
      const confirmedTotal = PARTICIPANTES.filter((p) => p.estado === "confirmado").length;
      const pendingTotal = total - confirmedTotal;

      $$("[data-count]").forEach((node) => {
        const key = node.dataset.count;
        if (key === "all") node.textContent = String(total);
        if (key === "confirmado") node.textContent = String(confirmedTotal);
        if (key === "por-revelar") node.textContent = String(pendingTotal);
      });

      dom.membersSummary.textContent = confirmedTotal + " confirmados · " + pendingTotal + " por revelar";

      /* ---------- Alianzas destacadas en portada ---------- */
      if (dom.heroSponsorsRow) {
        $$(".sponsor-card").forEach((card) => {
          const logo = card.querySelector(".sponsor-logo");
          const link = card.querySelector(".sponsor-link");
          const name = card.querySelector("h3");
          if (!logo || !link || !name) return;

          const anchor = document.createElement("a");
          anchor.className = "hero-sponsor";
          anchor.href = link.href;
          anchor.target = "_blank";
          anchor.rel = "noopener noreferrer";
          anchor.title = name.textContent;
          anchor.setAttribute("aria-label", name.textContent + " — sitio oficial");
          anchor.style.setProperty("--brand", card.style.getPropertyValue("--brand"));
          anchor.style.setProperty("--brand-rgb", card.style.getPropertyValue("--brand-rgb"));

          const clone = logo.cloneNode(true);
          clone.querySelectorAll("title").forEach((title) => title.remove());
          clone.removeAttribute("aria-labelledby");
          clone.removeAttribute("role");
          clone.setAttribute("aria-hidden", "true");
          clone.setAttribute("focusable", "false");
          anchor.appendChild(clone);
          dom.heroSponsorsRow.appendChild(anchor);
        });
      }

      /* ---------- Búsqueda + filtros ---------- */
      const filterButtons = $$(".filter-btn");
      let activeFilter = "all";
      let activeQuery = "";

      function applyRosterFilter() {
        let visible = 0;

        memberCards.forEach(({ el, player }) => {
          const matchesFilter =
            activeFilter === "all" ||
            (activeFilter === "confirmado" && player.estado === "confirmado") ||
            (activeFilter === "por-revelar" && player.estado !== "confirmado");

          const searchable = isConfirmedPlayer(player)
            ? player.nick + " " + player.frase
            : "por revelar identidad clasificada " + UNREVEALED_NICK;
          const haystack = normalize(searchable + " #" + pad(player.numero));
          const matchesQuery = activeQuery === "" || haystack.includes(activeQuery);

          const show = matchesFilter && matchesQuery;
          el.hidden = !show;
          if (show) visible += 1;
        });

        dom.membersEmpty.hidden = visible !== 0;
        dom.membersResult.textContent = "Mostrando " + visible + " de " + total;
      }

      filterButtons.forEach((button) => {
        button.addEventListener("click", () => {
          activeFilter = button.dataset.filter || "all";
          filterButtons.forEach((item) => {
            const isActive = item === button;
            item.classList.toggle("is-active", isActive);
            item.setAttribute("aria-pressed", isActive ? "true" : "false");
          });
          applyRosterFilter();
        });
      });

      dom.memberSearch.addEventListener("input", () => {
        activeQuery = normalize(dom.memberSearch.value);
        applyRosterFilter();
      });

      applyRosterFilter();

      /* ---------- Inclinación 3D de las fichas ---------- */
      const canTilt =
        !reduceMotion &&
        window.matchMedia("(hover: hover) and (pointer: fine)").matches;

      if (canTilt) {
        const maxTilt = 7;

        memberCards.forEach(({ el }) => {
          const glare = el.querySelector(".member-glare");

          el.addEventListener("pointermove", (event) => {
            if (el.hidden) return;
            const rect = el.getBoundingClientRect();
            const px = (event.clientX - rect.left) / rect.width;
            const py = (event.clientY - rect.top) / rect.height;
            const ry = ((px - 0.5) * 2 * maxTilt).toFixed(2) + "deg";
            const rx = ((0.5 - py) * 2 * maxTilt).toFixed(2) + "deg";
            el.style.setProperty("--rx", rx);
            el.style.setProperty("--ry", ry);
            el.style.setProperty("--mx", (px * 100).toFixed(1) + "%");
            el.style.setProperty("--my", (py * 100).toFixed(1) + "%");
            if (glare) glare.style.opacity = "1";
          });

          el.addEventListener("pointerleave", () => {
            el.style.setProperty("--rx", "0deg");
            el.style.setProperty("--ry", "0deg");
            if (glare) glare.style.opacity = "";
          });
        });
      }

      /* ---------- Modal de jugador ---------- */
      let lastFocused = null;

      function openMemberModal(player, trigger) {
        lastFocused = trigger || null;
        const confirmed = isConfirmedPlayer(player);
        const isDead = confirmed && player.vida === "muerto";
        const country = confirmed ? resolveCountry(player.pais) : null;

        dom.modalNumber.textContent = "PARTICIPANTE #" + pad(player.numero);
        dom.modalName.textContent = displayNick(player);
        dom.modalQuote.textContent = confirmed ? "«" + player.frase + "»" : UNREVEALED_MODAL_QUOTE;

        const chipClass = !confirmed ? "state-chip--unrevealed" : (isDead ? "state-chip--dead" : "state-chip--alive");
        const chipLabel = !confirmed ? "POR REVELAR" : (isDead ? "MUERTO" : "VIVO");
        dom.modalChips.innerHTML =
          '<span class="state-chip ' + chipClass + '">' +
            (!confirmed ? chipLabel : (isDead ? chipLabel : '<i aria-hidden="true"></i>' + chipLabel)) +
          '</span>' +
          (confirmed && !player.premium && player.skinNick ? '<span class="skin-source-chip">SKIN: ' + escapeHTML(player.skinNick) + '</span>' : "") +
          (confirmed ? '<span class="confirm-tag">' + (isDead ? 'CAÍDO' : 'CONFIRMADO') + '</span>' : "");

        dom.modalSkinSide.classList.remove("skin-missing");
        dom.modalSkinSide.classList.toggle("is-classified", !confirmed);
        dom.modalSkinSide.classList.toggle("is-dead", isDead);
        dom.modalSkin.dataset.size = "320";
        dom.modalSkin.dataset.allowSteve = confirmed ? "true" : "false";
        delete dom.modalSkin.dataset.fallbackStep;
        dom.modalSkin.alt = confirmed
          ? "Skin de " + player.nick
          : "Silueta clasificada de un participante por revelar";
        dom.modalSkin.src = skinFor(player, 320);

        if (country && dom.modalCountryFlag) {
          dom.modalCountryFlag.src = country.flag;
          dom.modalCountryFlag.alt = "Bandera de " + country.name;
          dom.modalCountryFlag.dataset.country = country.code;
          dom.modalCountryFlag.title = country.name;
          dom.modalCountryFlag.hidden = false;
        } else if (dom.modalCountryFlag) {
          dom.modalCountryFlag.hidden = true;
          dom.modalCountryFlag.removeAttribute("src");
          dom.modalCountryFlag.alt = "";
        }

        dom.modalLives.textContent = confirmed ? (isDead ? "0/1" : "1/1") : "—";
        dom.modalDays.textContent = confirmed ? String(player.dias ?? 0) : "—";
        dom.modalHours.textContent = confirmed ? (String(player.horas ?? 0) + " h") : "—";
        dom.modalCountry.textContent = country ? country.name : "—";
        dom.modalStatus.textContent = !confirmed ? "Por revelar" : (isDead ? "Muerto" : "Listo para el inicio");

        if (confirmed && player.premium) {
          dom.modalNameMc.href = EVENT_CONFIG.nameMcProfile + encodeURIComponent(player.nick);
          dom.modalNameMc.setAttribute("aria-label", "Ver perfil de " + player.nick + " en NameMC");
          dom.modalNameMc.hidden = false;
        } else {
          dom.modalNameMc.hidden = true;
          dom.modalNameMc.setAttribute("href", "#");
          dom.modalNameMc.setAttribute("aria-label", "Perfil de NameMC no disponible para skins externos");
        }

        if (typeof dom.memberModal.showModal === "function") {
          dom.memberModal.showModal();
        } else {
          dom.memberModal.setAttribute("open", "");
        }

        document.body.classList.add("modal-open");
      }

      function closeMemberModal() {
        if (dom.memberModal.open && typeof dom.memberModal.close === "function") {
          dom.memberModal.close();
        } else {
          dom.memberModal.removeAttribute("open");
          document.body.classList.remove("modal-open");
        }
        if (lastFocused) lastFocused.focus();
      }

      attachSkinFallback(dom.modalSkin);

      dom.modalClose.addEventListener("click", closeMemberModal);

      dom.memberModal.addEventListener("click", (event) => {
        if (event.target === dom.memberModal) closeMemberModal();
      });

      dom.memberModal.addEventListener("close", () => {
        document.body.classList.remove("modal-open");
      });

      /* ---------- Fases interactivas ---------- */
      $$(".phase-card").forEach((card) => {
        card.addEventListener("click", () => {
          const isOpen = card.classList.toggle("is-open");
          card.setAttribute("aria-expanded", isOpen ? "true" : "false");
        });
      });

      /* ---------- Prólogo expandible ---------- */
      const lorePanel = $(".lore-panel");
      const loreToggle = $("#loreToggle");
      const loreMore = $("#loreMore");

      if (lorePanel && loreToggle && loreMore) {
        const loreLabel = $(".lore-toggle-label", loreToggle);

        loreToggle.addEventListener("click", () => {
          const isOpen = lorePanel.classList.toggle("is-lore-open");
          loreToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
          loreMore.setAttribute("aria-hidden", isOpen ? "false" : "true");
          if (loreLabel) {
            loreLabel.textContent = isOpen ? "Comprimir el prólogo" : "Leer el prólogo completo";
          }
        });
      }

      /* ---------- Motor de sonido (Web Audio) ---------- */
      const SoundEngine = {
        ctx: null,
        timer: 0,
        enabled: false,

        ensure() {
          if (this.ctx) return this.ctx;
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          try {
            this.ctx = new AudioCtx();
          } catch (error) {
            this.ctx = null;
          }
          return this.ctx;
        },

        beep(frequency, duration, volume) {
          const ctx = this.ctx;
          if (!ctx || ctx.state !== "running") return;
          const osc = ctx.createOscillator();
          const gain = ctx.createGain();
          const now = ctx.currentTime;

          osc.type = "triangle";
          osc.frequency.setValueAtTime(frequency, now);
          gain.gain.setValueAtTime(0, now);
          gain.gain.linearRampToValueAtTime(volume, now + 0.006);
          gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

          osc.connect(gain).connect(ctx.destination);
          osc.start(now);
          osc.stop(now + duration + 0.02);
        },

        tick() {
          if (!this.enabled || isOpen) return;
          const urgent = targetTime - Date.now() <= 60000;
          this.beep(urgent ? 1320 : 1040, 0.055, 0.028);
        },

        start() {
          const ctx = this.ensure();
          if (!ctx) return false;
          if (ctx.state === "suspended") ctx.resume();
          this.enabled = true;
          clearInterval(this.timer);
          this.timer = window.setInterval(() => this.tick(), 1000);
          this.beep(880, 0.12, 0.035);
          return true;
        },

        stop() {
          this.enabled = false;
          clearInterval(this.timer);
          this.timer = 0;
        }
      };

      const defaultAudioPending = { sound: true, ambient: true };

      window.SoundEngine = SoundEngine;

      dom.soundToggle.addEventListener("click", () => {
        const nextState = !defaultAudioPending.sound;
        defaultAudioPending.sound = nextState;
        if (nextState) {
          const started = SoundEngine.start();
          if (!started) {
            showToast("Tu navegador no permite audio en este momento.");
            return;
          }
        } else {
          SoundEngine.stop();
        }

        dom.soundToggle.classList.toggle("is-on", nextState);
        dom.soundToggle.setAttribute("aria-pressed", nextState ? "true" : "false");
        dom.soundToggle.setAttribute(
          "aria-label",
          nextState ? "Desactivar sonido de cuenta regresiva" : "Activar sonido de cuenta regresiva"
        );
        dom.soundState.textContent = nextState ? "AUDIO ON" : "AUDIO OFF";
        showToast(nextState ? "Audio activado: el reloj ya late contigo." : "Audio desactivado.");
      });

      /* ---------- Ambiente tétrico (Web Audio) ---------- */
      const AmbienceEngine = {
        ctx: null,
        master: null,
        sources: [],
        chimeTimer: 0,
        enabled: false,

        ensure() {
          if (this.ctx) return this.ctx;
          const AudioCtx = window.AudioContext || window.webkitAudioContext;
          if (!AudioCtx) return null;
          try {
            this.ctx = new AudioCtx();
          } catch (error) {
            this.ctx = null;
          }
          return this.ctx;
        },

        start() {
          const ctx = this.ensure();
          if (!ctx) return false;
          if (ctx.state === "suspended") ctx.resume();
          if (this.enabled) return true;
          this.enabled = true;

          const now = ctx.currentTime;
          const master = ctx.createGain();
          master.gain.setValueAtTime(0.0001, now);
          master.gain.exponentialRampToValueAtTime(0.075, now + 3.5);
          master.connect(ctx.destination);
          this.master = master;

          const filter = ctx.createBiquadFilter();
          filter.type = "lowpass";
          filter.frequency.value = 210;
          filter.Q.value = 0.9;
          filter.connect(master);
          this.sources.push(filter);

          [43.65, 44.18, 87.31].forEach((frequency, index) => {
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = index === 2 ? "triangle" : "sine";
            osc.frequency.value = frequency;
            gain.gain.value = index === 2 ? 0.16 : 0.46;
            osc.connect(gain).connect(filter);
            osc.start(now);
            this.sources.push(osc, gain);
          });

          const noiseLength = Math.floor(ctx.sampleRate * 2.4);
          const noiseBuffer = ctx.createBuffer(1, noiseLength, ctx.sampleRate);
          const noiseData = noiseBuffer.getChannelData(0);
          let lastSample = 0;
          for (let i = 0; i < noiseLength; i += 1) {
            const white = Math.random() * 2 - 1;
            lastSample = (lastSample + 0.018 * white) / 1.018;
            noiseData[i] = Math.max(-1, Math.min(1, lastSample * 3.4));
          }
          const noise = ctx.createBufferSource();
          noise.buffer = noiseBuffer;
          noise.loop = true;
          const noiseFilter = ctx.createBiquadFilter();
          noiseFilter.type = "bandpass";
          noiseFilter.frequency.value = 310;
          noiseFilter.Q.value = 0.62;
          const noiseGain = ctx.createGain();
          noiseGain.gain.value = 0.13;
          noise.connect(noiseFilter).connect(noiseGain).connect(master);
          noise.start(now);
          this.sources.push(noise, noiseFilter, noiseGain);

          const lfo = ctx.createOscillator();
          const lfoGain = ctx.createGain();
          lfo.frequency.value = 0.057;
          lfoGain.gain.value = 72;
          lfo.connect(lfoGain).connect(filter.frequency);
          lfo.start(now);
          this.sources.push(lfo, lfoGain);

          const scheduleChime = () => {
            if (!this.enabled) return;
            const at = ctx.currentTime;
            const notes = [174.61, 196, 233.08, 261.63, 311.13];
            const frequency = notes[Math.floor(Math.random() * notes.length)];
            const osc = ctx.createOscillator();
            const gain = ctx.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(frequency, at);
            osc.frequency.exponentialRampToValueAtTime(frequency * 0.985, at + 4.2);
            gain.gain.setValueAtTime(0.0001, at);
            gain.gain.exponentialRampToValueAtTime(0.032, at + 0.03);
            gain.gain.exponentialRampToValueAtTime(0.0001, at + 4.6);
            osc.connect(gain).connect(master);
            osc.start(at);
            osc.stop(at + 4.8);
            this.chimeTimer = window.setTimeout(scheduleChime, 8000 + Math.random() * 9000);
          };

          this.chimeTimer = window.setTimeout(scheduleChime, 2800);
          return true;
        },

        stop() {
          this.enabled = false;
          clearTimeout(this.chimeTimer);
          const ctx = this.ctx;
          const master = this.master;
          this.master = null;
          if (ctx && master) {
            const now = ctx.currentTime;
            master.gain.cancelScheduledValues(now);
            master.gain.setValueAtTime(Math.max(0.0001, master.gain.value), now);
            master.gain.exponentialRampToValueAtTime(0.0001, now + 0.7);
          }

          const nodes = this.sources;
          this.sources = [];
          window.setTimeout(() => {
            nodes.forEach((node) => {
              try {
                if (typeof node.stop === "function") node.stop();
              } catch (error) { /* nodo ya detenido */ }
              try {
                node.disconnect();
              } catch (error) { /* nodo ya desconectado */ }
            });
            if (master) {
              try { master.disconnect(); } catch (error) { /* ya desconectado */ }
            }
          }, 780);
        }
      };

      document.addEventListener("click", () => {
        if (defaultAudioPending.sound && !SoundEngine.enabled) SoundEngine.start();
        if (defaultAudioPending.ambient && !AmbienceEngine.enabled) AmbienceEngine.start();
      });

      dom.ambientToggle.addEventListener("click", () => {
        const nextState = !defaultAudioPending.ambient;
        defaultAudioPending.ambient = nextState;
        if (nextState) {
          const started = AmbienceEngine.start();
          if (!started) {
            showToast("Tu navegador no permite audio en este momento.");
            return;
          }
        } else {
          AmbienceEngine.stop();
        }

        dom.ambientToggle.classList.toggle("is-on", nextState);
        dom.ambientToggle.setAttribute("aria-pressed", nextState ? "true" : "false");
        dom.ambientToggle.setAttribute(
          "aria-label",
          nextState ? "Desactivar ambiente tétrico" : "Activar ambiente tétrico"
        );
        dom.ambientState.textContent = nextState ? "TÉTRICO ON" : "TÉTRICO OFF";
        showToast(
          nextState
            ? "Ambiente activado: algo respira detrás de la piedra."
            : "Ambiente tétrico desactivado."
        );
      });

      /* ---------- Brasas (canvas) ---------- */
      (() => {
        const canvas = $("#emberCanvas");
        if (!canvas) return;
        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = 0;
        let height = 0;
        let dpr = 1;
        let particles = [];
        let raf = 0;

        function makeParticle(seed) {
          const depth = Math.random();
          return {
            x: Math.random() * width,
            y: seed ? Math.random() * height : height + Math.random() * 40,
            r: 0.5 + depth * 1.7,
            speed: 0.16 + depth * 0.62,
            drift: (Math.random() - 0.5) * 0.24,
            sway: Math.random() * Math.PI * 2,
            swaySpeed: 0.004 + Math.random() * 0.01,
            alpha: 0.12 + depth * 0.42,
            hue: Math.random() > 0.7 ? 40 : 18
          };
        }

        function resize() {
          dpr = Math.min(window.devicePixelRatio || 1, 2);
          width = window.innerWidth;
          height = window.innerHeight;
          canvas.width = Math.round(width * dpr);
          canvas.height = Math.round(height * dpr);
          canvas.style.width = width + "px";
          canvas.style.height = height + "px";
          ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

          const target = reduceMotion ? 18 : Math.round(Math.min(120, Math.max(34, width / 15)));
          particles = Array.from({ length: target }, () => makeParticle(true));
        }

        function draw() {
          ctx.clearRect(0, 0, width, height);

          for (let i = 0; i < particles.length; i += 1) {
            const p = particles[i];
            p.sway += p.swaySpeed;
            p.y -= p.speed;
            p.x += p.drift + Math.sin(p.sway) * 0.16;

            if (p.y < -12) {
              particles[i] = makeParticle(false);
              continue;
            }

            const glow = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r * 7);
            glow.addColorStop(0, "hsla(" + p.hue + ", 100%, 62%, " + p.alpha + ")");
            glow.addColorStop(0.4, "hsla(" + p.hue + ", 100%, 52%, " + (p.alpha * 0.34) + ")");
            glow.addColorStop(1, "hsla(" + p.hue + ", 100%, 46%, 0)");

            ctx.fillStyle = glow;
            ctx.beginPath();
            ctx.arc(p.x, p.y, p.r * 7, 0, Math.PI * 2);
            ctx.fill();
          }

          raf = requestAnimationFrame(draw);
        }

        resize();
        window.addEventListener("resize", resize, { passive: true });

        if (!reduceMotion) {
          raf = requestAnimationFrame(draw);
        }

        document.addEventListener("visibilitychange", () => {
          if (document.hidden) {
            cancelAnimationFrame(raf);
            raf = 0;
          } else if (!raf && !reduceMotion) {
            raf = requestAnimationFrame(draw);
          }
        });
      })();

      /* ---------- Parallax sutil del fondo ---------- */
      if (!reduceMotion && window.matchMedia("(hover: hover) and (pointer: fine)").matches) {
        const scene = $("#sceneArt");
        let parallaxFrame = 0;
        let targetX = 0;
        let targetY = 0;

        window.addEventListener("pointermove", (event) => {
          const nx = event.clientX / window.innerWidth - 0.5;
          const ny = event.clientY / window.innerHeight - 0.5;
          targetX = (-nx * 16).toFixed(1) + "px";
          targetY = (-ny * 10).toFixed(1) + "px";

          if (!parallaxFrame) {
            parallaxFrame = requestAnimationFrame(() => {
              if (scene) {
                scene.style.setProperty("--bg-x", targetX);
                scene.style.setProperty("--bg-y", targetY);
              }
              parallaxFrame = 0;
            });
          }
        }, { passive: true });
      }

      /* ---------- Header sticky ---------- */
      function syncHeaderHeight() {
        if (dom.header) {
          document.documentElement.style.setProperty(
            "--header-h",
            dom.header.offsetHeight + "px"
          );
        }
      }

      function onScroll() {
        if (dom.header) {
          dom.header.classList.toggle("is-scrolled", window.scrollY > 14);
        }
      }

      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", () => {
        syncHeaderHeight();
        onScroll();
      }, { passive: true });

      syncHeaderHeight();
      onScroll();
      window.addEventListener("load", syncHeaderHeight, { once: true });

      /* ---------- Aparición al hacer scroll ---------- */
      const revealItems = $$("[data-reveal]");

      if ("IntersectionObserver" in window && !reduceMotion) {
        const revealObserver = new IntersectionObserver((entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-revealed");
            observer.unobserve(entry.target);
          });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });

        revealItems.forEach((item, index) => {
          item.classList.add("reveal-pending");
          item.style.setProperty("--reveal-delay", (index % 4) * 60 + "ms");
          revealObserver.observe(item);
        });
      }

      /* ---------- Ajustes finales ---------- */
      if (!Number.isFinite(total) || total === 0) {
        dom.membersEmpty.hidden = false;
        dom.membersEmpty.textContent = "El roster se anunciará muy pronto. Vuelve a esta página para conocer a los 40 elegidos.";
      }

      dom.membersResult.setAttribute("aria-live", "polite");

      /* ============================================================
         PANEL ADMIN (staff)
         - Clave: EVENT_CONFIG.adminPassword
         - Persistencia: localStorage (EVENT_CONFIG.storageKey)
         ============================================================ */
      const adminPanel = $("#adminPanel");
      const adminLogin = $("#adminLogin");
      const adminContent = $("#adminContent");
      const adminPass = $("#adminPassword");
      const adminError = $("#adminError");
      const adminBody = $("#adminPlayersBody");
      const adminSaveState = $("#adminSaveState");
      let adminUnlocked = false;

      function escapeAttribute(value) {
        return String(value == null ? "" : value)
          .replace(/&/g, "&amp;")
          .replace(/"/g, "&quot;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;");
      }

      function adminStats() {
        const total = PARTICIPANTES.length;
        const confirmed = PARTICIPANTES.filter((p) => p.estado === "confirmado");
        const alive = confirmed.filter((p) => p.vida !== "muerto").length;
        const dead = confirmed.filter((p) => p.vida === "muerto").length;
        const hidden = total - confirmed.length;
        $("#adminStatTotal").textContent = total;
        $("#adminStatAlive").textContent = alive;
        $("#adminStatDead").textContent = dead;
        $("#adminStatHidden").textContent = hidden;
      }

      function adminRow(player, index) {
        const tr = document.createElement("tr");
        tr.dataset.index = index;
        tr.innerHTML =
          '<td><input type="number" data-field="numero" value="' + player.numero + '" min="1"></td>' +
          '<td><input type="text" data-field="nick" value="' + escapeAttribute(player.nick) + '" maxlength="40"></td>' +
          '<td><select data-field="premium">' +
            '<option value="true"' + (player.premium ? " selected" : "") + '>S\u00ed</option>' +
            '<option value="false"' + (!player.premium ? " selected" : "") + '>No</option>' +
          '</select></td>' +
          '<td><input type="text" data-field="skinNick" value="' + escapeAttribute(player.skinNick) + '" placeholder="Nick del skin" maxlength="40"></td>' +
          '<td><select data-field="pais">' + countryOptionsHTML(player.pais) + '</select></td>' +
          '<td><select data-field="estado">' +
            '<option value="confirmado"' + (player.estado === "confirmado" ? " selected" : "") + '>Confirmado</option>' +
            '<option value="por-revelar"' + (player.estado === "por-revelar" ? " selected" : "") + '>Por revelar</option>' +
          '</select></td>' +
          '<td><select data-field="vida">' +
            '<option value="vivo"' + (player.vida !== "muerto" ? " selected" : "") + '>Vivo</option>' +
            '<option value="muerto"' + (player.vida === "muerto" ? " selected" : "") + '>Muerto</option>' +
          '</select></td>' +
          '<td><input type="number" data-field="dias" value="' + player.dias + '" min="0"></td>' +
          '<td><input type="number" data-field="horas" value="' + player.horas + '" min="0"></td>' +
          '<td><input type="text" data-field="frase" value="' + escapeAttribute(player.frase) + '" maxlength="160"></td>' +
          '<td class="admin-row-actions">' +
            '<button class="admin-mini" data-act="save" type="button">Guardar</button> ' +
            '<button class="admin-mini danger" data-act="delete" type="button">Borrar</button>' +
          '</td>';
        return tr;
      }

      function renderAdminTable() {
        if (!adminBody) return;
        adminBody.innerHTML = "";
        PARTICIPANTES.forEach((player, index) => adminBody.appendChild(adminRow(player, index)));
        adminStats();
      }

      function persistPublicRoster() {
        saveRoster();
        if (adminSaveState) {
          adminSaveState.textContent = "Guardado " + new Date().toLocaleTimeString("es-PE", {
            hour: "2-digit", minute: "2-digit", second: "2-digit"
          });
        }
        const base = window.location.href.split("?")[0].split("#")[0];
        window.location.replace(base + "?_saved=" + Date.now() + window.location.hash);
      }

      function openAdmin() {
        if (!adminPanel) return;
        adminPanel.classList.add("is-open");
        adminPanel.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        if (!adminUnlocked) {
          if (adminLogin) adminLogin.hidden = false;
          if (adminContent) adminContent.hidden = true;
          if (adminPass) adminPass.focus();
        } else {
          if (adminLogin) adminLogin.hidden = true;
          if (adminContent) adminContent.hidden = false;
          renderAdminTable();
        }
      }

      function closeAdmin() {
        if (!adminPanel) return;
        adminPanel.classList.remove("is-open");
        adminPanel.setAttribute("aria-hidden", "true");
        document.body.classList.remove("modal-open");
      }

      function unlockAdmin() {
        if (!adminPass || !adminError) return;
        if (adminPass.value === EVENT_CONFIG.adminPassword) {
          adminUnlocked = true;
          adminError.textContent = "";
          if (adminLogin) adminLogin.hidden = true;
          if (adminContent) adminContent.hidden = false;
          renderAdminTable();
        } else {
          adminError.textContent = "Clave incorrecta. Intenta de nuevo.";
          adminPass.value = "";
          adminPass.focus();
        }
      }

      const adminTrigger = $("#adminTrigger");
      const adminClose = $("#adminClose");
      const adminLoginBtn = $("#adminLoginBtn");
      if (adminTrigger) adminTrigger.addEventListener("click", openAdmin);
      if (adminClose) adminClose.addEventListener("click", closeAdmin);
      if (adminLoginBtn) adminLoginBtn.addEventListener("click", unlockAdmin);
      if (adminPass) adminPass.addEventListener("keydown", (event) => {
        if (event.key === "Enter") unlockAdmin();
      });
      if (adminPanel) adminPanel.addEventListener("click", (event) => {
        if (event.target === adminPanel) closeAdmin();
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && adminPanel && adminPanel.classList.contains("is-open")) closeAdmin();
      });

      const adminAddPlayer = $("#adminAddPlayer");
      if (adminAddPlayer) adminAddPlayer.addEventListener("click", () => {
        const nextNum = PARTICIPANTES.reduce((max, p) => Math.max(max, Number(p.numero) || 0), 0) + 1;
        PARTICIPANTES.push(normalizePlayer({
          numero: nextNum,
          nick: "NuevoJugador" + nextNum,
          estado: "confirmado",
          premium: true,
          skinNick: "",
          pais: "",
          vida: "vivo",
          dias: 0,
          horas: 0,
          frase: "..."
        }, PARTICIPANTES.length));
        persistPublicRoster();
      });

      const adminExport = $("#adminExport");
      if (adminExport) adminExport.addEventListener("click", () => {
        const blob = new Blob([JSON.stringify(PARTICIPANTES, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "permadeath-roster.json";
        a.click();
        URL.revokeObjectURL(url);
      });

      const adminReset = $("#adminReset");
      if (adminReset) adminReset.addEventListener("click", () => {
        if (!window.confirm("\u00bfRestablecer el roster a los datos originales? Esto borrar\u00e1 tus cambios guardados.")) return;
        PARTICIPANTES = DEFAULT_PARTICIPANTES.map(normalizePlayer);
        persistPublicRoster();
      });

      if (adminBody) {
        adminBody.addEventListener("click", (event) => {
          const btn = event.target.closest("button[data-act]");
          if (!btn) return;
          const tr = btn.closest("tr");
          const index = Number(tr.dataset.index);
          if (btn.dataset.act === "delete") {
            if (!window.confirm("\u00bfEliminar este participante del roster?")) return;
            PARTICIPANTES.splice(index, 1);
          } else if (btn.dataset.act === "save") {
            tr.querySelectorAll("[data-field]").forEach((input) => {
              const field = input.dataset.field;
              if (field === "premium") {
                PARTICIPANTES[index].premium = input.value === "true";
              } else if (field === "pais") {
                const country = resolveCountry(input.value);
                PARTICIPANTES[index].pais = country ? country.code : "";
              } else if (field === "numero" || field === "dias" || field === "horas") {
                PARTICIPANTES[index][field] = Math.max(0, Number(input.value) || 0);
              } else {
                PARTICIPANTES[index][field] = input.value.trim() || (field === "nick" ? "Jugador" : "...");
              }
            });
            PARTICIPANTES[index] = normalizePlayer(PARTICIPANTES[index], index);
          }
          persistPublicRoster();
        });
      }
})();
