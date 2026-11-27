/* ==========================================================================
   R-WORKS · KRAKEN 4 — V3 Flagship Interactive Engine (MotionSites Craft)
   1. Full-Res Crisp 120-Frame RGBA Inertia 3D Compositor + Pointer Parallax
   2. Exact 1:1 Firmware Bench Wiring (garden_boss.ino state machine & 7-way ALPS)
   3. Choreographed Reveals, Mobile Drawer, Complete IT/EN i18n, Accessible Form
   ========================================================================== */

(() => {
  'use strict';

  /**
   * OPTIONAL LIVE ENDPOINT (Formspree or Web3Forms)
   * Example: 'https://formspree.io/f/your_form_id'
   */
  const WAITLIST_ENDPOINT = '';

  const TOTAL_FRAMES = 120;
  const FRAME_URL = (i) => `assets/frames_v2/frame_${String(i).padStart(3, '0')}.webp`;
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ========================================================================
     1. COMPLETE BILINGUAL DICTIONARY (IT / EN — 100% Page Coverage)
     ======================================================================== */
  const I18N = {
    it: {
      skip_content: 'Vai al contenuto principale',
      nav_arch: 'Esploso 3D',
      nav_demo: 'Prova Display',
      nav_specs: 'Ingegneria',
      nav_compare: 'Confronto',
      nav_cta: 'Lotto 1',
      hero_eyebrow: 'R-WORKS · HARDWARE INDIPENDENTE',
      hero_statement: '4 tentacoli sul tuo giardino. Montaggio in 5 minuti. Zero abbonamenti.',
      hero_cta_primary: 'Prenota il Lotto 1',
      hero_cta_secondary: 'Prova il vero Firmware',
      hero_scroll: 'Scorri lentamente per aprire KRAKEN 4',
      s1_idx: '01 — DESIGN INDUSTRIALE',
      s1_title: 'Costruita per farsi guardare.',
      s1_body: 'Scocca compatta a doppio livello nero carbonio, finestra trasparente sui 4 stadi di potenza, display OLED ad alto contrasto e joystick meccanico ALPS a 7 vie.',
      s1_tag3: 'ALPS 7-VIE',
      s2_idx: '02 — ARCHITETTURA INTERNA',
      s2_title: 'Ingegneria vera sotto il cofano.',
      s2_body: 'PCB custom progettata su misura, ESP32 con Wi-Fi e MQTT su TLS, 4 uscite a stato solido optoisolate e sicurezza failsafe Hi-Z: a ogni avvio o riavvio l’acqua resta sempre chiusa.',
      s3_idx: '03 — MONTAGGIO IN 5 MINUTI',
      s3_title: 'Alza la leva. Infila il filo. Fatto.',
      s3_body: 'Morsetti rapidi a leva senza cacciavite. Colleghi le 4 valvole nell’ordine che vuoi: il Wizard integrato le attiva una alla volta e misura l’assorbimento reale di ogni bobina.',
      s3_tag1: 'ZERO CACCIAVITE',
      s3_tag2: 'DIAGNOSI mA',
      s3_tag3: 'WIZARD ZONE',
      s4_idx: '04 — 100% LOCAL-FIRST',
      s4_title: 'Nessun cloud obbligatorio. 0 €/mese.',
      s4_body: '12 programmi salvati nella memoria flash NVS locale: irriga puntuale anche se internet cade. Integrazione nativa Home Assistant & MQTT e salto pioggia automatico gratuito.',
      s4_tag3: '0 €/MESE',
      rail_1: '01 · Scocca',
      rail_2: '02 · Elettronica',
      rail_3: '03 · Morsetti',
      rail_4: '04 · Local-First',
      st1: 'Montaggio con morsetti a leva',
      st2_num: '0 €',
      st2: 'Canone mensile, per sempre',
      st3: 'Canali stato solido failsafe Hi-Z',
      st4: 'Programmi locali in flash NVS',
      sim_eyebrow: 'EMULATORE FIRMWARE REALE · PIXEL-ACCURATE 128×64',
      sim_title: 'Il vero firmware. Provalo dal vivo.',
      sim_subtitle: 'Questo non è un mockup: gira la stessa macchina a stati del firmware ESP32 reale. Spingi a sinistra per il Wi-Fi, a destra per le Valvole, ruota la ghiera per i valori e tieni premuto 3 secondi per il Kill Switch.',
      map_wifi: '[ Wi-Fi & Portale ]',
      map_left: '◄ Sinistra',
      map_right: 'Destra ►',
      map_valves: '[ VALVOLE → PROGRAMMA / MANUALE ]',
      sim_reboot: 'Boot Reset',
      cp_title: 'Smartphone connesso a "Kraken-4-Setup"',
      cp_btn: 'Connetti',
      enc_label: 'GHIERA ROTATIVA (SOLO VALORI)',
      sim_hold_btn: 'Pressione 3s (Kill Switch / Scollega Wi-Fi)',
      hub_title: 'Dashboard Web Sincronizzata',
      hub_desc: 'Attiva una zona da qui (timer di sicurezza automatico da 15 min) o avviala dal menu VALVOLE → TIMER MANUALE sull\'OLED: i due schermi restano sempre allineati tramite stati MQTT retained.',
      z1_name: 'Fasce / Prato',
      z2_name: 'Cortile Anteriore',
      z3_name: 'Orto',
      z4_name: 'Cortile Posteriore',
      hub_kbd_tip: 'Scorciatoia: Frecce direzionali, +/- per ruotare, Invio per Click, K per Long-Press 3s.',
      specs_eyebrow: 'INGEGNERIA HARDWARE & SOFTWARE',
      specs_title: 'Tutto quello che i grandi marchi chiudono dietro un paywall.',
      b1_title: 'Morsetti a leva + Diagnosi reale delle bobine',
      b1_body: 'Apri lo sportello cablaggio, alzi le leve, inserisci i cavi delle elettrovalvole 24V AC e chiudi. Il circuito di sensing verifica che la bobina assorba davvero corrente e segnala subito cavi interrotti o cortocircuiti.',
      b2_title: 'Home Assistant & MQTT nativi',
      b2_body: 'Auto-discovery immediata, broker TLS o locale, e interfaccia web integrata. Nessun account obbligatorio su server esteri.',
      b3_title: 'Salto pioggia automatico gratis',
      b3_body: 'Senza comprare sensori esterni: legge le precipitazioni locali via Open-Meteo e sospende i cicli quando ha già piovuto.',
      b4_title: 'Acqua sempre chiusa in caso di guasto',
      b4_body: 'Uscite in alta impedenza al boot, watchdog hardware a 45 secondi, auto-spegnimento su ogni comando remoto e scrittura anti-usura su memoria NVS.',
      cmp_eyebrow: 'IL CONFRONTO',
      cmp_title: 'Progettata contro l’obsolescenza programmata.',
      cmp_col_feat: 'Funzione',
      cmp_col_old: 'Centralina 1998',
      cmp_col_cheap: 'Box Cloud Cinese',
      cmp_col_big: 'Big Brand Wi-Fi',
      cmp_r1: 'Interfaccia fisica sul dispositivo',
      cmp_r1_old: 'LCD anni ’90',
      cmp_r1_cheap: 'Assente',
      cmp_r1_big: 'Rotella base',
      cmp_r1_k4: 'OLED 128×64 + ALPS 7-vie',
      cmp_r2: '100% funzionante offline & senza abbonamenti',
      cmp_yes: 'Sì',
      cmp_no: 'No (cloud forzato)',
      cmp_r2_big: 'Cloud proprietario',
      cmp_r2_k4: 'Local-First · 0 €/mese',
      cmp_r3: 'Home Assistant & MQTT nativo',
      cmp_r3_big: 'Chiuso',
      cmp_r3_k4: 'Auto-Discovery nativo',
      cmp_r4: 'Morsetti a leva senza cacciavite + Wizard zone',
      cmp_r4_k4: 'Di serie',
      cmp_r5: 'Diagnosi assorbimento bobine 24V AC',
      cmp_r5_big: 'Solo modelli 300 €+',
      cmp_r5_k4: 'Di serie',
      p1_desc: 'Per chi sostituisce una vecchia centralina e ha già il trasformatore 24V AC a muro.',
      p1_f1: 'Centralina KRAKEN 4 completa (4 zone 24V AC)',
      p1_f2: 'OLED 128×64 + Joystick ALPS 7-vie + morsetti rapidi',
      p1_f3: 'Home Assistant, MQTT, Web UI locale & Meteo gratis',
      p2_badge: 'CONSIGLIATA',
      p2_desc: 'Kit completo pronto in 5 minuti: apri la scatola, fissi al muro, chiudi le leve e parti.',
      p2_f1: 'Tutto ciò che è incluso in KRAKEN 4 Core',
      p2_f2: 'Alimentatore 24V AC certificato CE incluso',
      p2_f3: 'Dima di foratura, viti/tasselli inox ed etichette cavi',
      wl_eyebrow: 'LOTTO 1 · PRODUZIONE SU RICHIESTA',
      wl_title: 'Entra nella lista prioritaria.',
      wl_copy: 'Nessun pagamento oggi. Costruiremo il primo lotto in serie limitata per i primi iscritti: lasciando la tua email riceverai l\'accesso anticipato e ci aiuterai a calibrare le ultime scelte hardware.',
      wl_email_label: 'Indirizzo Email *',
      wl_email_hint: 'Formato: nome@esempio.it — zero spam, una sola mail al lancio.',
      wl_email_error: 'Inserisci un indirizzo email valido nel formato nome@esempio.it.',
      wl_zones_label: 'Zone del tuo giardino',
      wl_ha_label: 'Usi Home Assistant?',
      wl_ha_yes: 'Sì',
      wl_ha_curious: 'In futuro',
      wl_ed_label: 'Versione preferita',
      wl_note_label: 'Cosa vorresti vedere assolutamente? (opzionale)',
      wl_note_ph: 'Es. modulo 8 zone, box IP65 da esterno, sensore pioggia cablato...',
      wl_submit: 'Prenota accesso prioritario Lotto 1',
      wl_ok_title: 'Posto riservato nella lista Lotto 1.',
      wl_ok_body: 'Grazie! Ti avviseremo in anteprima appena apriremo gli ordini delle prime unità KRAKEN 4.',
      guides: {
        STATE_BOOT: '<strong>BOOT FAILSAFE:</strong> Tutte le valvole partono in alta impedenza (Hi-Z, chiuse). Attendi 1.5s.',
        STATE_IDLE_DASHBOARD: '<strong>DASHBOARD:</strong> Spingi <strong>◄ Sinistra</strong> per Scansione Wi-Fi · Spingi <strong>Destra ►</strong> per il Menu Valvole.',
        STATE_WIFI_SCAN_WAIT: '<strong>SCANSIONE WI-FI:</strong> Ricerca reti 2.4 GHz in corso · Spingi <strong>Destra ►</strong> per tornare alla Dashboard.',
        STATE_WIFI_LIST: '<strong>RETI TROVATE:</strong> <strong>Su/Giù</strong> scorre le reti · <strong>Click</strong> apre il Captive Portal · <strong>Pressione 3s</strong> scollega il Wi-Fi · <strong>Destra ►</strong> esce.',
        STATE_WIFI_PORTAL_RUN: '<strong>PORTALE ATTIVO:</strong> Clicca "Connetti" nel riquadro verde qui sopra per inviare la password, oppure <strong>Destra ►</strong> per uscire.',
        STATE_WIFI_CONNECTING: '<strong>CONNESSIONE:</strong> Sincronizzazione Wi-Fi, NTP (ora solare/legale) e broker TLS...',
        STATE_MANUAL_MENU: '<strong>MENU VALVOLE:</strong> <strong>Su/Giù</strong> sceglie Valvola 1..4 · <strong>Click / Destra ►</strong> apre Azioni · <strong>Pressione 3s</strong> su valvola accesa apre il <strong>KILL SWITCH</strong> · <strong>◄ Sinistra</strong> torna alla Dashboard.',
        STATE_VALVE_ACTION_MENU: '<strong>AZIONE VALVOLA:</strong> <strong>Su/Giù</strong> sceglie tra 1. PROGRAMMA e 2. TIMER MANUALE · <strong>Click / Destra ►</strong> entra · <strong>◄ Sinistra</strong> indietro.',
        STATE_INSTANT_ON_MENU: '<strong>TIMER MANUALE:</strong> <strong>Ruota CW/CCW (±)</strong> cambia i minuti (5–240m) · <strong>Giù</strong> scende su <em>AVVIA ORA</em> · <strong>Click</strong> avvia la valvola · <strong>◄ Sinistra</strong> indietro.',
        STATE_SCHEDULE_MENU: '<strong>SCHEDULING:</strong> Riga Giorni: <strong>◄/►</strong> muove cursore, <strong>Click</strong> attiva giorno · <strong>Su/Giù</strong> passa a Inizio Ore, Minuti, Durata (modifica con <strong>CW/CCW ±</strong>) e <strong>SALVA (Click)</strong>.',
        STATE_CONFIRM_OFF_MENU: '<strong>KILL SWITCH:</strong> <strong>Su/Giù/Destra</strong> sceglie NO o SI · <strong>Click</strong> conferma spegnimento immediato · <strong>◄ Sinistra</strong> annulla.',
        STATE_SLEEP_SCREENSAVER: '<strong>SCREENSAVER OLED:</strong> Contrasto ridotto anti-burn-in. Qualsiasi movimento o click risveglia la Dashboard.',
      }
    },
    en: {
      skip_content: 'Skip to main content',
      nav_arch: '3D Teardown',
      nav_demo: 'Live Firmware',
      nav_specs: 'Engineering',
      nav_compare: 'Compare',
      nav_cta: 'Batch #1',
      hero_eyebrow: 'R-WORKS · INDEPENDENT HARDWARE',
      hero_statement: '4 tentacles on your yard. 5-minute tool-free install. Zero subscriptions.',
      hero_cta_primary: 'Join Batch #1 Waitlist',
      hero_cta_secondary: 'Try Real Firmware',
      hero_scroll: 'Scroll slowly to open KRAKEN 4',
      s1_idx: '01 — INDUSTRIAL DESIGN',
      s1_title: 'Built to be seen, not hidden.',
      s1_body: 'Stepped carbon-matte enclosure, clear inspection window over all 4 power stages, high-contrast OLED, and a tactile 7-way ALPS mechanical joystick.',
      s1_tag3: 'ALPS 7-WAY',
      s2_idx: '02 — INTERNAL ARCHITECTURE',
      s2_title: 'Real engineering under the hood.',
      s2_body: 'Custom-designed carrier PCB, ESP32 with Wi-Fi and TLS MQTT, 4 opto-isolated solid-state channels, and Hi-Z failsafe logic: water stays strictly closed on every boot.',
      s3_idx: '03 — 5-MINUTE INSTALL',
      s3_title: 'Flip the lever. Insert wire. Done.',
      s3_body: 'Tool-free quick-lever terminals. Connect your 4 valve wires in any order — the built-in Zone Wizard pulses each channel and measures real coil current.',
      s3_tag1: 'ZERO SCREWDRIVERS',
      s3_tag2: 'mA DIAGNOSTICS',
      s3_tag3: 'ZONE WIZARD',
      s4_idx: '04 — 100% LOCAL-FIRST',
      s4_title: 'Zero mandatory cloud. €0/month.',
      s4_body: '12 schedules stored in local NVS flash: waters right on time even if internet drops. Native Home Assistant & MQTT integration plus free automatic rain skip.',
      s4_tag3: '€0/MONTH',
      rail_1: '01 · Shell',
      rail_2: '02 · Electronics',
      rail_3: '03 · Terminals',
      rail_4: '04 · Local-First',
      st1: 'Tool-free lever terminal install',
      st2_num: '€0',
      st2: 'Monthly cloud fees, forever',
      st3: 'Hi-Z failsafe solid-state channels',
      st4: 'Local schedules in NVS flash',
      sim_eyebrow: 'REAL FIRMWARE EMULATOR · PIXEL-ACCURATE 128×64',
      sim_title: 'The real firmware. Try it live.',
      sim_subtitle: 'Not a static mockup: this runs the exact state machine from our ESP32 firmware. Nudge Left for Wi-Fi, Right for Valves, rotate the ring for values, and hold 3s for Kill Switch.',
      map_wifi: '[ Wi-Fi & Portal ]',
      map_left: '◄ Left',
      map_right: 'Right ►',
      map_valves: '[ VALVES → SCHEDULE / MANUAL ]',
      sim_reboot: 'Boot Reset',
      cp_title: 'Phone connected to "Kraken-4-Setup"',
      cp_btn: 'Connect',
      enc_label: 'ROTARY RING (VALUES ONLY)',
      sim_hold_btn: '3s Hold (Kill Switch / Disconnect Wi-Fi)',
      hub_title: 'Synced Web Dashboard',
      hub_desc: 'Toggle a zone here (automatic 15-min safety timer) or start it via VALVOLE → TIMER MANUALE on the OLED: both stay instantaneously synced via retained MQTT state.',
      z1_name: 'Front Lawn',
      z2_name: 'Front Courtyard',
      z3_name: 'Veggie Garden',
      z4_name: 'Backyard',
      hub_kbd_tip: 'Keyboard: Arrow keys to nudge, +/- to rotate, Enter to Click, K for 3s Hold.',
      specs_eyebrow: 'HARDWARE & SOFTWARE ENGINEERING',
      specs_title: 'Everything big brands lock behind a paywall.',
      b1_title: 'Lever terminals + real coil diagnostics',
      b1_body: 'Open the wiring bay, flip the levers, insert 24V AC solenoid wires, snap shut. Current sensing verifies each coil actually draws power and flags broken or shorted wires.',
      b2_title: 'Native Home Assistant & MQTT',
      b2_body: 'Instant auto-discovery, TLS or local broker support, and built-in web UI. Zero forced accounts on foreign servers.',
      b3_title: 'Free automatic rain skip',
      b3_body: 'No extra rain sensor required: fetches local precipitation from Open-Meteo and skips cycles automatically after rainfall.',
      b4_title: 'Water stays off on any fault',
      b4_body: 'High-impedance outputs at boot, 45-second hardware watchdog, auto-off safety timer on remote commands, and wear-leveled NVS writes.',
      cmp_eyebrow: 'HEAD-TO-HEAD',
      cmp_title: 'Engineered against planned obsolescence.',
      cmp_col_feat: 'Capability',
      cmp_col_old: '1998 Garage Box',
      cmp_col_cheap: 'Cheap Cloud Box',
      cmp_col_big: 'Big Brand Wi-Fi',
      cmp_r1: 'On-device physical interface',
      cmp_r1_old: '90s segment LCD',
      cmp_r1_cheap: 'None',
      cmp_r1_big: 'Basic dial',
      cmp_r1_k4: '128×64 OLED + 7-way ALPS',
      cmp_r2: '100% offline-capable & zero subscriptions',
      cmp_yes: 'Yes',
      cmp_no: 'No (forced cloud)',
      cmp_r2_big: 'Proprietary cloud',
      cmp_r2_k4: 'Local-First · €0/month',
      cmp_r3: 'Native Home Assistant & MQTT',
      cmp_r3_big: 'Locked',
      cmp_r3_k4: 'Native Auto-Discovery',
      cmp_r4: 'Tool-free lever terminals + Zone Wizard',
      cmp_r4_k4: 'Standard',
      cmp_r5: '24V AC solenoid current diagnostics',
      cmp_r5_big: '€300+ pro models only',
      cmp_r5_k4: 'Standard',
      p1_desc: 'Ideal if you are replacing an old timer and already have a 24V AC transformer on the wall.',
      p1_f1: 'Complete KRAKEN 4 unit (4× 24V AC zones)',
      p1_f2: '128×64 OLED + 7-way ALPS joystick + quick levers',
      p1_f3: 'Home Assistant, MQTT, local web UI & free weather skip',
      p2_badge: 'RECOMMENDED',
      p2_desc: 'Complete 5-minute kit: unbox, mount to the wall, snap the levers shut, and run.',
      p2_f1: 'Everything included in KRAKEN 4 Core',
      p2_f2: 'CE-certified 24V AC power adapter included',
      p2_f3: 'Drill template, stainless screws/plugs & wire labels',
      wl_eyebrow: 'BATCH #1 · MADE-TO-ORDER',
      wl_title: 'Join the priority waitlist.',
      wl_copy: 'Zero payment today. We are building our first limited batch for early backers — leave your email for priority access and help shape the final Rev 2 details.',
      wl_email_label: 'Email Address *',
      wl_email_hint: 'Format: you@example.com — zero spam, one launch email only.',
      wl_email_error: 'Please enter a valid email address in the format you@example.com.',
      wl_zones_label: 'Zones in your yard',
      wl_ha_label: 'Use Home Assistant?',
      wl_ha_yes: 'Yes',
      wl_ha_curious: 'Planning to',
      wl_ed_label: 'Preferred edition',
      wl_note_label: 'Any must-have feature? (optional)',
      wl_note_ph: 'e.g. 8-zone module, outdoor IP65 enclosure, wired rain sensor...',
      wl_submit: 'Reserve Batch #1 Priority Access',
      wl_ok_title: 'Spot reserved on Batch #1 waitlist.',
      wl_ok_body: 'Thank you! We\'ll notify you first as soon as the initial KRAKEN 4 units open.',
      guides: {
        STATE_BOOT: '<strong>BOOT FAILSAFE:</strong> All valves initialize in high-impedance (Hi-Z, closed). Wait 1.5s.',
        STATE_IDLE_DASHBOARD: '<strong>DASHBOARD:</strong> Nudge <strong>◄ Left</strong> for Wi-Fi Setup · Nudge <strong>Right ►</strong> for Valves Menu.',
        STATE_WIFI_SCAN_WAIT: '<strong>WI-FI SCAN:</strong> Scanning 2.4 GHz networks · Nudge <strong>Right ►</strong> to return to Dashboard.',
        STATE_WIFI_LIST: '<strong>NETWORKS:</strong> <strong>Up/Down</strong> scrolls SSIDs · <strong>Click</strong> starts Captive Portal · <strong>Hold 3s</strong> disconnects Wi-Fi · <strong>Right ►</strong> exits.',
        STATE_WIFI_PORTAL_RUN: '<strong>CAPTIVE PORTAL:</strong> Click "Connect" in the green card above to send Wi-Fi password, or <strong>Right ►</strong> to cancel.',
        STATE_WIFI_CONNECTING: '<strong>CONNECTING:</strong> Syncing Wi-Fi, NTP clock, and TLS MQTT broker...',
        STATE_MANUAL_MENU: '<strong>VALVES MENU:</strong> <strong>Up/Down</strong> selects Valvola 1..4 · <strong>Click / Right ►</strong> opens Actions · <strong>Hold 3s</strong> on an active valve opens <strong>KILL SWITCH</strong> · <strong>◄ Left</strong> back.',
        STATE_VALVE_ACTION_MENU: '<strong>VALVE ACTION:</strong> <strong>Up/Down</strong> picks 1. PROGRAMMA or 2. TIMER MANUALE · <strong>Click / Right ►</strong> enters · <strong>◄ Left</strong> back.',
        STATE_INSTANT_ON_MENU: '<strong>MANUAL TIMER:</strong> <strong>Rotate CW/CCW (±)</strong> adjusts minutes (5–240m) · <strong>Down</strong> highlights <em>AVVIA ORA</em> · <strong>Click</strong> starts valve · <strong>◄ Left</strong> back.',
        STATE_SCHEDULE_MENU: '<strong>SCHEDULING:</strong> Days row: <strong>◄/►</strong> moves cursor, <strong>Click</strong> toggles day · <strong>Up/Down</strong> moves to Start Hour, Min, Duration (adjust via <strong>CW/CCW ±</strong>) & <strong>SALVA (Click)</strong>.',
        STATE_CONFIRM_OFF_MENU: '<strong>KILL SWITCH:</strong> <strong>Up/Down/Right</strong> toggles NO / SI · <strong>Click</strong> confirms instant shutoff · <strong>◄ Left</strong> cancels.',
        STATE_SLEEP_SCREENSAVER: '<strong>OLED SCREENSAVER:</strong> Low-contrast anti-burn-in bounce. Any nudge or click wakes the Dashboard.',
      }
    }
  };

  let currentLang = localStorage.getItem('rworks_lang') || (navigator.language?.startsWith('en') ? 'en' : 'it');
  if (!I18N[currentLang]) currentLang = 'it';

  function applyLanguage(lang) {
    currentLang = I18N[lang] ? lang : 'it';
    localStorage.setItem('rworks_lang', currentLang);
    document.documentElement.lang = currentLang;

    const dict = I18N[currentLang];
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const k = el.getAttribute('data-i18n');
      if (dict[k] !== undefined) el.textContent = dict[k];
    });
    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const k = el.getAttribute('data-i18n-placeholder');
      if (dict[k] !== undefined) el.setAttribute('placeholder', dict[k]);
    });
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      const on = btn.dataset.lang === currentLang;
      btn.classList.toggle('is-active', on);
      btn.setAttribute('aria-pressed', String(on));
    });

    if (window.KrakenFirmwareSim) {
      syncBenchUI(window.KrakenFirmwareSim.getSnapshot());
    }
  }

  document.querySelectorAll('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => applyLanguage(btn.dataset.lang));
  });

  /* ========================================================================
     2. MOBILE DRAWER, CHOREOGRAPHED APPEAR & INTERSECTION REVEALS
     ======================================================================== */
  const burgerBtn = document.getElementById('nav-burger');
  const mobileDrawer = document.getElementById('mobile-drawer');

  function setDrawerOpen(open) {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burgerBtn && mobileDrawer) {
    burgerBtn.addEventListener('click', () => {
      setDrawerOpen(burgerBtn.getAttribute('aria-expanded') !== 'true');
    });
    mobileDrawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => setDrawerOpen(false));
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    });
    window.addEventListener('resize', () => {
      if (window.innerWidth > 768) setDrawerOpen(false);
    });
  }

  // Ensure .appear items always finish cleanly and never stick hidden
  document.querySelectorAll('.appear').forEach((el) => {
    el.addEventListener('animationend', () => el.classList.add('is-in'), { once: true });
  });
  setTimeout(() => {
    document.querySelectorAll('.appear').forEach((el) => el.classList.add('is-in'));
  }, 1500);

  // Scroll-triggered reveals for below-the-fold sections
  const revealEls = Array.from(document.querySelectorAll('[data-reveal]'));
  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealEls.length) {
    const revealIO = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          revealIO.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
    revealEls.forEach((el) => revealIO.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-in'));
  }

  /* ========================================================================
     3. FULL-RES CRISP 120-FRAME RGBA INERTIA ENGINE + POINTER PARALLAX
     ======================================================================== */
  const siteHeader = document.getElementById('site-header');
  const progressBar = document.getElementById('scroll-progress');
  const supportsCssScroll = typeof CSS !== 'undefined' && CSS.supports('animation-timeline', 'scroll()');

  const cinemaTrack = document.getElementById('cinema-track');
  const cinemaSticky = document.getElementById('cinema-sticky');
  const heroOverlay = document.getElementById('hero-overlay');
  const heroScrollHint = document.getElementById('hero-scroll-hint');
  const productStage = document.getElementById('product-stage');
  const studioHalo = document.getElementById('studio-halo');
  const cinemaRail = document.getElementById('cinema-rail');
  const frameStatusPill = document.getElementById('frame-status-pill');
  const posterImg = document.getElementById('hero-poster-img');
  const canvas = document.getElementById('kraken-canvas');
  const ctx = canvas ? canvas.getContext('2d') : null;
  const storyPanels = Array.from(document.querySelectorAll('.story-panel'));
  const railSteps = Array.from(document.querySelectorAll('.rail-step'));

  // Subtle pointer parallax on desktop fine pointers (depth-and-interaction.md #3)
  if (cinemaSticky && isFinePointer && !prefersReducedMotion) {
    let tx = 0, ty = 0, cx = 0, cy = 0, pRaf = 0;
    const parallaxStep = () => {
      cx += (tx - cx) * 0.12;
      cy += (ty - cy) * 0.12;
      cinemaSticky.style.setProperty('--mx', cx.toFixed(4));
      cinemaSticky.style.setProperty('--my', cy.toFixed(4));
      pRaf = (Math.abs(tx - cx) > 0.0006 || Math.abs(ty - cy) > 0.0006)
        ? requestAnimationFrame(parallaxStep)
        : 0;
    };
    window.addEventListener('pointermove', (e) => {
      tx = e.clientX / window.innerWidth - 0.5;
      ty = e.clientY / window.innerHeight - 0.5;
      if (!pRaf) pRaf = requestAnimationFrame(parallaxStep);
    }, { passive: true });
  }

  const frames = new Array(TOTAL_FRAMES).fill(null);
  let loadedCount = 0;
  let targetProgress = 0;
  let smoothProgress = 0;
  let lastRenderedFrame = -1;

  // Measure UNTRANSFORMED layout box (clientWidth/clientHeight) so canvas is NEVER undersized!
  function resizeProductCanvas() {
    if (!canvas) return;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cssW = canvas.clientWidth;
    const cssH = canvas.clientHeight;
    if (!cssW || !cssH) return;
    const w = Math.round(cssW * dpr);
    const h = Math.round(cssH * dpr);
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
      lastRenderedFrame = -1;
    }
  }

  function nearestLoaded(idx) {
    if (frames[idx]) return idx;
    for (let d = 1; d < TOTAL_FRAMES; d++) {
      if (idx - d >= 0 && frames[idx - d]) return idx - d;
      if (idx + d < TOTAL_FRAMES && frames[idx + d]) return idx + d;
    }
    return -1;
  }

  function drawImageContained(img, cw, ch) {
    const ir = img.naturalWidth / img.naturalHeight;
    const cr = cw / ch;
    let dw, dh;
    if (cr > ir) { dh = ch; dw = ch * ir; }
    else         { dw = cw; dh = cw / ir; }
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(img, (cw - dw) * 0.5, (ch - dh) * 0.5, dw, dh);
  }

  // Razor-sharp single-frame draw (zero double-exposure ghosting on moving lid/knob edges!)
  function renderCrispFrame(floatFrame) {
    if (!ctx || !canvas) return;
    const targetIdx = Math.max(0, Math.min(TOTAL_FRAMES - 1, Math.round(floatFrame)));
    const idx = nearestLoaded(targetIdx);
    if (idx === -1 || idx === lastRenderedFrame) return;
    lastRenderedFrame = idx;

    const cw = canvas.width;
    const ch = canvas.height;
    ctx.clearRect(0, 0, cw, ch);
    drawImageContained(frames[idx], cw, ch);

    if (posterImg && !posterImg.classList.contains('is-hidden')) {
      posterImg.classList.add('is-hidden');
    }
  }

  function preloadCinemaSequence() {
    const order = [];
    const seen = new Set();
    [6, 2, 1].forEach((step) => {
      for (let i = 0; i < TOTAL_FRAMES; i += step) {
        if (!seen.has(i)) { seen.add(i); order.push(i); }
      }
    });

    let ptr = 0;
    const WORKERS = 6;
    function next() {
      if (ptr >= order.length) return;
      const idx = order[ptr++];
      const img = new Image();
      img.decoding = 'async';
      img.onload = () => {
        frames[idx] = img;
        loadedCount++;
        if (idx === lastRenderedFrame || lastRenderedFrame === -1) lastRenderedFrame = -1;
        if (frameStatusPill) {
          frameStatusPill.textContent = loadedCount >= TOTAL_FRAMES
            ? '120 FPS HD · READY'
            : `STREAMING 3D · ${Math.round((loadedCount / TOTAL_FRAMES) * 100)}%`;
        }
        next();
      };
      img.onerror = () => next();
      img.src = FRAME_URL(idx);
    }
    for (let w = 0; w < WORKERS; w++) next();
  }

  function heroRestingPose() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    if (w <= 768) return { ty: 19, sc: 0.90 };
    if (h <= 820) return { ty: 19.5, sc: 0.72 };
    return { ty: 17, sc: 0.76 };
  }

  function readScrollTarget() {
    const y = window.scrollY;
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', y > 24);

    if (progressBar && !supportsCssScroll && !prefersReducedMotion) {
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      progressBar.style.transform = `scaleX(${Math.min(1, y / maxScroll)})`;
    }

    if (!cinemaTrack) return;
    const rect = cinemaTrack.getBoundingClientRect();
    const scrollable = Math.max(1, rect.height - window.innerHeight);
    targetProgress = Math.max(0, Math.min(1, -rect.top / scrollable));
  }

  function tickCinemaLoop() {
    // MotionSites smooth inertia damping (lerp ~0.12 for responsive, buttery keynote glide)
    const diff = targetProgress - smoothProgress;
    if (Math.abs(diff) > 0.00008) {
      smoothProgress += diff * 0.12;
    } else {
      smoothProgress = targetProgress;
    }

    const p = smoothProgress;

    // 1. Hero Typography dissolves gracefully between p = 0.00 -> 0.11
    if (heroOverlay) {
      const hp = Math.min(1, p / 0.11);
      heroOverlay.style.opacity = String(Math.max(0, 1 - hp * 1.18));
      heroOverlay.style.transform = `translate3d(-50%, ${(-hp * 52).toFixed(1)}px, 0)`;
      heroOverlay.style.pointerEvents = hp > 0.6 ? 'none' : 'auto';
    }
    if (heroScrollHint) {
      heroScrollHint.style.opacity = p > 0.035 ? '0' : '1';
    }

    // 2. Floating 3D Hardware glides from clean resting hero pose into full-size center stage
    if (productStage) {
      const rest = heroRestingPose();
      const sp = Math.min(1, p / 0.14);
      const ease = 1 - Math.pow(1 - sp, 3);
      const ty = rest.ty * (1 - ease);
      const sc = rest.sc + (1.00 - rest.sc) * ease;
      productStage.style.transform = `translate3d(0, ${ty.toFixed(2)}vh, 0) scale(${sc.toFixed(4)})`;
    }

    // 3. Subtle Studio Halo breathes open during exploded plateau
    if (studioHalo) {
      studioHalo.style.opacity = (p > 0.30 && p < 0.84) ? '1' : '0.68';
    }

    // 4. Map p (0.06 -> 0.97) onto 120 crisp Cycles frames
    const seqP = Math.max(0, Math.min(1, (p - 0.06) / 0.91));
    renderCrispFrame(seqP * (TOTAL_FRAMES - 1));

    // 5. Long, Unrushed Dwell Windows for Each Architectural Story Panel
    let activePanel = -1;
    if      (p >= 0.14 && p <= 0.33)  activePanel = 0;
    else if (p >= 0.36 && p <= 0.56)  activePanel = 1;
    else if (p >= 0.59 && p <= 0.79)  activePanel = 2;
    else if (p >= 0.82 && p <= 0.985) activePanel = 3;

    storyPanels.forEach((panel, idx) => {
      panel.classList.toggle('is-active', idx === activePanel);
    });

    if (cinemaRail) {
      cinemaRail.classList.toggle('is-shown', p >= 0.12 && p <= 0.99);
    }
    const railHighlight = p < 0.345 ? 0 : p < 0.575 ? 1 : p < 0.805 ? 2 : 3;
    railSteps.forEach((btn, idx) => {
      btn.classList.toggle('is-active', idx === railHighlight);
    });

    requestAnimationFrame(tickCinemaLoop);
  }

  const railTargets = [0.20, 0.46, 0.68, 0.90];
  railSteps.forEach((btn, idx) => {
    btn.addEventListener('click', () => {
      if (!cinemaTrack) return;
      const top = cinemaTrack.offsetTop;
      const scrollable = cinemaTrack.offsetHeight - window.innerHeight;
      window.scrollTo({ top: top + scrollable * railTargets[idx], behavior: 'smooth' });
    });
  });

  if (!prefersReducedMotion && canvas) {
    resizeProductCanvas();
    window.addEventListener('resize', resizeProductCanvas);
    window.addEventListener('scroll', readScrollTarget, { passive: true });
    readScrollTarget();
    preloadCinemaSequence();
    requestAnimationFrame(tickCinemaLoop);
  } else {
    window.addEventListener('scroll', readScrollTarget, { passive: true });
    readScrollTarget();
  }

  /* ========================================================================
     4. 100% EXACT 1:1 FIRMWARE BENCH WIRING (garden_boss.ino)
     ======================================================================== */
  const oledCanvas = document.getElementById('oled-canvas');
  const simStateBadge = document.getElementById('sim-state-badge');
  const simContextGuide = document.getElementById('sim-context-guide');
  const captiveCard = document.getElementById('captive-portal-card');
  const cpSsidLabel = document.getElementById('cp-ssid-label');
  const cpConnectBtn = document.getElementById('cp-connect-btn');
  const knobKnurl = document.getElementById('knob-knurl');
  const centerBtn = document.getElementById('alps-center-btn');
  const holdCircle = document.getElementById('hold-progress-circle');
  const wheelWrap = document.getElementById('alps-wheel-wrap');
  const mapWifi = document.getElementById('map-wifi');
  const mapDash = document.getElementById('map-dash');
  const mapValves = document.getElementById('map-valves');
  const hubLwtBadge = document.getElementById('hub-lwt-badge');
  const hubLwtText = document.getElementById('hub-lwt-text');

  let knobAngle = 0;

  function rotateKnobVisual(deltaSteps) {
    knobAngle += deltaSteps * 18;
    if (knobKnurl) knobKnurl.style.transform = `rotate(${knobAngle}deg)`;
  }

  function syncBenchUI(snap) {
    if (!snap) return;

    const cleanState = snap.currentState.replace('STATE_', '').replace(/_/g, ' ');
    if (simStateBadge) simStateBadge.textContent = cleanState;

    const isWifiState = snap.currentState.includes('WIFI');
    const isDashState = snap.currentState === 'STATE_IDLE_DASHBOARD' || snap.currentState === 'STATE_BOOT' || snap.currentState === 'STATE_SLEEP_SCREENSAVER';
    if (mapWifi)   mapWifi.classList.toggle('is-current', isWifiState);
    if (mapDash)   mapDash.classList.toggle('is-current', isDashState);
    if (mapValves) mapValves.classList.toggle('is-current', !isWifiState && !isDashState);

    const guides = I18N[currentLang].guides;
    if (simContextGuide && guides[snap.currentState]) {
      simContextGuide.innerHTML = guides[snap.currentState];
    }

    if (captiveCard) {
      const showPortal = snap.currentState === 'STATE_WIFI_PORTAL_RUN';
      captiveCard.hidden = !showPortal;
      if (showPortal && cpSsidLabel) {
        cpSsidLabel.textContent = `SSID: ${snap.selectedSSID || 'Casa_Fibra_24'}`;
      }
    }

    const online = snap.isWifiConnected && snap.isMqttConnected;
    if (hubLwtBadge) hubLwtBadge.classList.toggle('is-online', online);
    if (hubLwtText) hubLwtText.textContent = online ? 'ONLINE · TLS' : 'OFFLINE (LWT)';

    for (let i = 0; i < 4; i++) {
      const on = snap.valveStates[i];
      const led = document.getElementById(`hw-led-${i}`);
      if (led) led.classList.toggle('is-on', on);

      const row = document.querySelector(`[data-hub-row="${i}"]`);
      const btn = document.querySelector(`[data-remote-valve="${i}"]`);
      const schedLbl = document.getElementById(`hz-sched-${i}`);

      if (row) row.classList.toggle('is-active', on);
      if (btn) {
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = on ? 'ON' : 'OFF';
        btn.disabled = !online;
      }
      if (schedLbl) {
        if (on && snap.remainingMins[i] >= 0) {
          schedLbl.textContent = currentLang === 'it'
            ? `Attiva · residuo ${snap.remainingMins[i]}m`
            : `Running · ${snap.remainingMins[i]}m left`;
        } else {
          const nxt = snap.nextRuns[i] || '--';
          schedLbl.textContent = currentLang === 'it' ? `Prossimo: ${nxt}` : `Next: ${nxt}`;
        }
      }
    }
  }

  if (window.KrakenFirmwareSim && oledCanvas) {
    window.KrakenFirmwareSim.mount(oledCanvas, syncBenchUI);

    document.querySelectorAll('[data-cmd]').forEach((btn) => {
      btn.addEventListener('click', () => window.KrakenFirmwareSim.sendInput(btn.dataset.cmd));
    });

    document.querySelectorAll('[data-rot]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const dir = Number(btn.dataset.rot);
        rotateKnobVisual(dir);
        window.KrakenFirmwareSim.sendInput(dir > 0 ? '+' : '-');
      });
    });

    if (wheelWrap) {
      wheelWrap.addEventListener('wheel', (e) => {
        e.preventDefault();
        const dir = e.deltaY < 0 ? 1 : -1;
        rotateKnobVisual(dir);
        window.KrakenFirmwareSim.sendInput(dir > 0 ? '+' : '-');
      }, { passive: false });
    }

    let holdStart = 0;
    let holdRaf = 0;
    let holdFired = false;
    const CIRC = 565.5;

    function resetHoldRing() {
      holdStart = 0;
      cancelAnimationFrame(holdRaf);
      if (holdCircle) holdCircle.style.strokeDashoffset = String(CIRC);
    }

    function updateHoldRing() {
      if (!holdStart) return;
      const elapsed = Date.now() - holdStart;
      const pct = Math.min(1, elapsed / 3000);
      if (holdCircle) holdCircle.style.strokeDashoffset = String(CIRC * (1 - pct));
      if (elapsed >= 3000 && !holdFired) {
        holdFired = true;
        resetHoldRing();
        window.KrakenFirmwareSim.sendInput('k');
        return;
      }
      holdRaf = requestAnimationFrame(updateHoldRing);
    }

    if (centerBtn) {
      centerBtn.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        holdStart = Date.now();
        holdFired = false;
        holdRaf = requestAnimationFrame(updateHoldRing);
      });

      const endPress = () => {
        if (!holdStart) return;
        const elapsed = Date.now() - holdStart;
        resetHoldRing();
        if (!holdFired && elapsed >= 35) {
          window.KrakenFirmwareSim.sendInput('c');
        }
      };
      centerBtn.addEventListener('pointerup', endPress);
      centerBtn.addEventListener('pointerleave', resetHoldRing);
      centerBtn.addEventListener('pointercancel', resetHoldRing);
      centerBtn.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          window.KrakenFirmwareSim.sendInput('c');
        }
      });
    }

    document.getElementById('btn-hold-shortcut')?.addEventListener('click', () => {
      window.KrakenFirmwareSim.sendInput('k');
    });

    document.getElementById('btn-sim-reboot')?.addEventListener('click', () => {
      window.KrakenFirmwareSim.reboot();
    });

    cpConnectBtn?.addEventListener('click', () => {
      window.KrakenFirmwareSim.submitCaptivePortalPassword();
    });

    document.querySelectorAll('[data-remote-valve]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.remoteValve);
        const cur = btn.getAttribute('aria-pressed') === 'true';
        window.KrakenFirmwareSim.setValveRemote(idx, !cur);
      });
    });

    window.addEventListener('keydown', (e) => {
      if (e.target.matches('input, textarea, select')) return;
      const simEl = document.getElementById('simulator');
      if (!simEl) return;
      const r = simEl.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.75 || r.bottom < window.innerHeight * 0.25) return;

      const map = {
        ArrowUp: 'u', ArrowDown: 'j', ArrowLeft: 'l', ArrowRight: 'r',
        '+': '+', '=': '+', '-': '-', '_': '-', k: 'k', K: 'k',
      };
      if (map[e.key]) {
        e.preventDefault();
        if (map[e.key] === '+' || map[e.key] === '-') rotateKnobVisual(map[e.key] === '+' ? 1 : -1);
        window.KrakenFirmwareSim.sendInput(map[e.key]);
      } else if (e.key === 'Enter' && !e.target.matches('button, a')) {
        e.preventDefault();
        window.KrakenFirmwareSim.sendInput('c');
      }
    });
  }

  /* ========================================================================
     5. ACCESSIBLE WAITLIST FORM (Modern Web Guidance Compliant)
     ======================================================================== */
  const linkError = (el, shown) => {
    const errorId = el.dataset.error;
    if (!errorId) return;
    const ids = (el.getAttribute('aria-describedby') || '').split(/\s+/).filter((id) => id && id !== errorId);
    if (shown) ids.push(errorId);
    if (ids.length) el.setAttribute('aria-describedby', ids.join(' '));
    else el.removeAttribute('aria-describedby');
  };

  const announcer = document.createElement('div');
  announcer.setAttribute('aria-live', 'polite');
  announcer.classList.add('visually-hidden');
  document.body.append(announcer);
  let announceTimer;
  let announcedField;

  const spokenText = (node) => {
    const copy = node.cloneNode(true);
    copy.querySelectorAll('[aria-hidden="true"]').forEach((n) => n.remove());
    copy.querySelectorAll('[role="img"][aria-label]').forEach((n) => n.replaceWith(`${n.getAttribute('aria-label')}: `));
    return copy.textContent.replace(/\s+/g, ' ').trim();
  };

  const announceError = (el) => {
    const error = document.getElementById(el.dataset.error);
    if (!error) return;
    const label = el.labels?.[0] ? `${spokenText(el.labels[0])}: ` : '';
    clearTimeout(announceTimer);
    announcer.textContent = '';
    announcedField = el;
    announceTimer = setTimeout(() => { announcer.textContent = label + spokenText(error); }, 500);
  };

  const waitlistForm = document.getElementById('waitlist-form');
  const waitlistSuccess = document.getElementById('wl-success');
  const waitlistBtn = document.getElementById('wl-submit-btn');

  if (waitlistForm) {
    const supportsUserInvalid = typeof CSS !== 'undefined' && CSS.supports('selector(:user-invalid)');
    const flagged = new WeakSet();
    const announced = new WeakSet();

    const syncAria = (el, announce = false) => {
      if (!el.matches?.('input, select, textarea')) return;
      const isInvalid = supportsUserInvalid
        ? el.matches(':user-invalid')
        : el.classList.contains('user-invalid-fallback');
      if (isInvalid) {
        if (announce && !announced.has(el)) {
          announceError(el);
          announced.add(el);
        }
        el.setAttribute('aria-invalid', 'true');
        linkError(el, true);
        flagged.add(el);
      } else if (flagged.has(el) || el.getAttribute('aria-invalid') !== 'true') {
        el.setAttribute('aria-invalid', 'false');
        linkError(el, false);
        flagged.delete(el);
        announced.delete(el);
        if (announcedField === el) {
          clearTimeout(announceTimer);
          announcer.textContent = '';
        }
      }
    };

    waitlistForm.querySelectorAll('input, textarea').forEach((el) => syncAria(el));
    waitlistForm.addEventListener('blur', (e) => syncAria(e.target, true), true);
    waitlistForm.addEventListener('input', (e) => {
      if (e.target.hasAttribute('aria-invalid')) syncAria(e.target);
    });

    waitlistForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('wl-email');
      const ok = emailInput && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());

      if (!waitlistForm.checkValidity() || !ok) {
        if (emailInput) {
          emailInput.classList.add('user-invalid-fallback');
          emailInput.setAttribute('aria-invalid', 'true');
          linkError(emailInput, true);
          announceError(emailInput);
          emailInput.focus();
        }
        return;
      }

      const payload = {
        email: emailInput.value.trim(),
        zones: waitlistForm.querySelector('input[name="zones"]:checked')?.value || '4',
        home_assistant: waitlistForm.querySelector('input[name="home_assistant"]:checked')?.value || 'yes',
        edition: waitlistForm.querySelector('input[name="edition"]:checked')?.value || 'complete',
        note: document.getElementById('wl-note')?.value.trim() || '',
        lang: currentLang,
        product: 'R-WORKS KRAKEN 4',
        submitted_at: new Date().toISOString()
      };

      if (waitlistBtn) waitlistBtn.disabled = true;
      try {
        if (WAITLIST_ENDPOINT) {
          const res = await fetch(WAITLIST_ENDPOINT, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
            body: JSON.stringify(payload)
          });
          if (!res.ok) throw new Error('Submit error');
        } else {
          const list = JSON.parse(localStorage.getItem('rworks_waitlist_preview') || '[]');
          list.push(payload);
          localStorage.setItem('rworks_waitlist_preview', JSON.stringify(list));
        }
        if (waitlistSuccess) {
          waitlistSuccess.hidden = false;
          waitlistSuccess.focus();
        }
        waitlistForm.reset();
        waitlistForm.querySelectorAll('input, textarea').forEach((el) => {
          el.classList.remove('user-invalid-fallback', 'user-valid-fallback');
          syncAria(el);
        });
      } finally {
        if (waitlistBtn) waitlistBtn.disabled = false;
      }
    });
  }

  applyLanguage(currentLang);
})();
