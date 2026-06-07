// AutoClima — Diagnostic Data
// All diagnostic trees, steps and solutions

const DIAGS = {

  warm_air: {
    no: { name: "AC blåser varm luft" },
    en: { name: "AC blows warm air" },
    steps: [
      {
        txt_no: { q: "Steg 1 — Koble manometer (motor AV). Viser begge porter ca. 5 bar hviletrykk?", body: "Koble manometersettet til begge porter med motoren av. Begge sider skal vise ca. 5 bar i hvile.\n\n✅ Begge ~5 bar → Gå til Steg 2\n⚠️ Begge lave (1-3 bar) → Underfylt → Gå til Steg 2\n❌ Begge 0 bar → Stor lekkasje → Lekkasjesøk", tip: "Start alltid med hviletrykk. Raskeste måten å vurdere gassnivået på." },
        txt_en: { q: "Step 1 — Connect gauges (engine OFF). Do both ports show ~5 bar resting pressure?", body: "Connect gauge set to both ports with engine off. Both sides should show ~5 bar at rest.\n\n✅ Both ~5 bar → Go to Step 2\n⚠️ Both low (1-3 bar) → Undercharged → Go to Step 2\n❌ Both 0 bar → Major leak → Leak detection", tip: "Always start with resting pressure. Fastest way to assess gas level." },
        ansYes: 'wa_step2', ansNo: 'wa_low'
      },
      {
        id: 'wa_low',
        txt_no: { q: "Begge manometre viser 0 bar?", body: "0 bar = systemet helt tomt = betydelig lekkasje. Ikke fyll på uten å finne lekkasjen først.", warn: "Fyll aldri et 0 bar system uten å finne lekkasjen. Det vil tømme seg igjen umiddelbart." },
        txt_en: { q: "Both gauges show 0 bar?", body: "0 bar = system completely empty = significant leak. Do not fill without finding the leak first.", warn: "Never fill a 0 bar system without finding the leak. It will empty again immediately." },
        ansYes: 'sol_major_leak', ansNo: 'wa_step2'
      },
      {
        id: 'wa_step2',
        txt_no: { q: "Steg 2 — Start motor + AC. Stiger høysiden til 14-15 bar?", body: "Start motor og AC. Se på høytrykksmanometeret:\n\n✅ Stiger til 14-15 bar, lavside synker → Gass OK, sjekk kondensatorvifte / kupefilter / blandeventil\n⚠️ Stiger men stopper under 14 bar → For lite gass → Fyll på\n❌ Ingen bevegelse → 90% defekt kompressor", tip: "Høyside som ikke når 14-15 bar = trenger gass. Ingen bevegelse = kompressor." },
        txt_en: { q: "Step 2 — Start engine + AC. Does high side rise to 14-15 bar?", body: "Start engine and AC. Watch high pressure gauge:\n\n✅ Rises to 14-15 bar, low side drops → Gas OK, check condenser fan / cabin filter / blend door\n⚠️ Rises but stops below 14 bar → Too little gas → Fill up\n❌ No movement → 90% defective compressor", tip: "High side not reaching 14-15 bar = needs gas. No movement at all = compressor." },
        ansYes: 'sol_warm_other', ansNo: 'sol_refill_or_compressor'
      }
    ],
    solutions: {
      sol_major_leak: {
        no: { title: "Stor lekkasje — Systemet tomt (0 bar)", body: "Begge manometre viser 0 bar. Systemet er helt tomt.\n\n1. Bruk elektronisk lekkasjedetektor på alle rør og koblinger\n2. Bruk UV-lampe hvis fargestoff er tilsatt\n3. Etter reparasjon: bytt tørkefilter, bytt O-ringer, vakuumer 45 min, fyll på.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:"UV-lampe + fargestoff"},{icon:"🫙",name:"Tørkefilter",sub:"Obligatorisk når systemet åpnes"},{icon:"⭕",name:"O-Ring Sett",sub:"Bytt alle forstyrrede O-ringer"},{icon:"⛽",name:"Kuldemedium R134a / R1234yf",sub:"Sjekk etikett under panseret"}] },
        en: { title: "Major Leak — System Empty (0 bar)", body: "Both gauges show 0 bar. System is completely empty.\n\n1. Use electronic leak detector on all pipes and fittings\n2. Use UV lamp if dye was previously added\n3. After repair: replace receiver-drier, replace O-rings, vacuum 45 min, recharge.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:"UV lamp + dye"},{icon:"🫙",name:"Receiver-Drier",sub:"Mandatory when system is opened"},{icon:"⭕",name:"O-Ring Kit",sub:"Replace all disturbed O-rings"},{icon:"⛽",name:"Refrigerant R134a / R1234yf",sub:"Check underhood label"}] }
      },
      sol_warm_other: {
        no: { title: "Gassnivå OK — Sjekk disse videre", body: "Trykket er normalt. Gassnivået er bra. Kjøleproblemet er et annet sted:\n\n1. KONDENSATORVIFTE — Går viften bak kjøleren når AC er på og bilen står? Vanligste årsak nr 2.\n2. KUPELUFTFILTER — Et blokkert filter reduserer kald luft kraftig. Sjekk og bytt.\n3. BLANDEVENTIL — Kan sitte fast på 'varm'. Lytt etter klikking bak dashbordet.\n4. FORDAMPERIS — Luftstrøm gradvis reduseres og stopper? Ekspansjonsventil / termostatfeil.", parts: [{icon:"🌀",name:"Kondensatorvifte",sub:"Sjekk at den går"},{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt hvis gammelt eller blokkert"},{icon:"🚪",name:"Blandeventilaktuator",sub:"Hvis temperaturkontroll er feil"}] },
        en: { title: "Gas Level OK — Check These Next", body: "Pressures normal. Gas level fine. Cooling problem is elsewhere:\n\n1. CONDENSER FAN — Is the fan spinning when AC is on and car is stationary? Most common cause #2.\n2. CABIN AIR FILTER — A blocked filter severely reduces cold air. Check and replace.\n3. BLEND DOOR — May be stuck on 'hot'. Listen for clicking behind dashboard.\n4. EVAPORATOR ICING — Airflow gradually reduces? Expansion valve / thermostat fault.", parts: [{icon:"🌀",name:"Condenser Fan",sub:"Check it runs"},{icon:"🔍",name:"Cabin Air Filter",sub:"Replace if old or blocked"},{icon:"🚪",name:"Blend Door Actuator",sub:"If temperature control is wrong"}] }
      },
      sol_refill_or_compressor: {
        no: { title: "For lite gass ELLER defekt kompressor", body: "Høysiden stiger ikke normalt. To mulige årsaker:\n\nHVIS HØYSIDEN STIGER MEN STOPPER UNDER 14 BAR:\n→ For lite kuldemedium → Fyll forsiktig på\n→ Sjekk etikett under panseret for type og vekt\n→ Finn lekkasjen — det var lavt av en grunn\n\nHVIS HØYSIDEN VISER NULL BEVEGELSE:\n→ 90% sannsynlighet: defekt kompressor\n→ Bekreft med CAN/OBD-scanner\n→ Bytt kompressor + tørkefilter + O-ringer + olje", parts: [{icon:"⛽",name:"Kuldemedium R134a / R1234yf",sub:"Sjekk etikett under panseret"},{icon:"🔧",name:"AC Kompressor",sub:"Bekreft med scanner"},{icon:"🫙",name:"Tørkefilter",sub:"Alltid byttes ved kompressorbytte"},{icon:"⭕",name:"O-Ring Sett",sub:"Bytt alle"}] },
        en: { title: "Too Little Gas OR Defective Compressor", body: "High side not rising normally. Two possible causes:\n\nIF HIGH SIDE RISES BUT STOPS BELOW 14 BAR:\n→ Too little refrigerant → Fill up carefully\n→ Check underhood label for type and weight\n→ Find the leak — it was low for a reason\n\nIF HIGH SIDE SHOWS ZERO MOVEMENT:\n→ 90% probability: defective compressor\n→ Confirm with CAN/OBD scanner\n→ Replace compressor + drier + O-rings + oil", parts: [{icon:"⛽",name:"Refrigerant R134a / R1234yf",sub:"Check underhood label"},{icon:"🔧",name:"AC Compressor",sub:"Confirm with scanner"},{icon:"🫙",name:"Receiver-Drier",sub:"Always replace with compressor"},{icon:"⭕",name:"O-Ring Kit",sub:"Replace all"}] }
      }
    }
  },

  no_cold: {
    no: { name: "Ingen kald luft i det hele tatt" },
    en: { name: "No cold air at all" },
    steps: [
      {
        txt_no: { q: "Steg 1 — Sjekk hviletrykk (motor AV). Viser begge sider ca. 5 bar?", body: "Med motoren av, koble manometersettet til begge porter.\n\n✅ Begge ~5 bar → Start motor og gå til Steg 2\n⚠️ Begge lave (1-3 bar) → Underfylt, gå til Steg 2\n❌ Begge 0 bar → Stor lekkasje mistenkt", tip: "Hviletrykkssjekken tar 30 sekunder og forteller deg umiddelbart gassnivået." },
        txt_en: { q: "Step 1 — Check resting pressure (engine OFF). Do both sides show ~5 bar?", body: "With engine off, connect gauge set to both ports.\n\n✅ Both ~5 bar → Start engine, go to Step 2\n⚠️ Both low (1-3 bar) → Undercharged, go to Step 2\n❌ Both 0 bar → Major leak suspected", tip: "Resting pressure check takes 30 seconds and tells you the gas level immediately." },
        ansYes: 'nc_step2', ansNo: 'nc_zero'
      },
      {
        id: 'nc_zero',
        txt_no: { q: "Viser begge manometre nøyaktig 0 bar?", body: "0 bar = systemet er helt tomt = lekkasje. Kuldemediet forsvinner ikke av seg selv.\n\nHvis 1-3 bar: underfylt, gå til Steg 2.", warn: "Fyll aldri et system som viser 0 bar uten å finne lekkasjen først." },
        txt_en: { q: "Do both gauges show exactly 0 bar?", body: "0 bar = system completely empty = leak. Refrigerant does not disappear on its own.\n\nIf 1-3 bar: undercharged, go to Step 2.", warn: "Never fill a system showing 0 bar without finding the leak first." },
        ansYes: 'sol_major_leak', ansNo: 'nc_step2'
      },
      {
        id: 'nc_step2',
        txt_no: { q: "Steg 2 — Start motor + AC. Stiger høytrykkssiden mot 14-15 bar?", body: "Start motoren og slå på AC.\n\n✅ Høytrykk stiger til 14-15 bar OG lavtrykk synker → System OK, se etter annen årsak\n⚠️ Høytrykk stiger men stopper under 14 bar → For lite gass → Fyll på\n❌ Høytrykk viser INGEN bevegelse → Kompressor slår ikke inn → Gå til Steg 3", tip: "Gi systemet 2-3 minutter for å stabilisere seg." },
        txt_en: { q: "Step 2 — Start engine + AC. Does high pressure side rise towards 14-15 bar?", body: "Start engine and turn on AC.\n\n✅ High side rises to 14-15 bar AND low side drops → System charged, look for other cause\n⚠️ High side rises but stops below 14 bar → Not enough gas → Fill up\n❌ High side shows NO movement → Compressor not engaging → Go to Step 3", tip: "Give the system 2-3 minutes to stabilize." },
        ansYes: 'sol_system_ok', ansNo: 'nc_step3'
      },
      {
        id: 'nc_step3',
        txt_no: { q: "Steg 3 — Høytrykk beveger seg ikke. Kompressoren er defekt?", body: "Absolutt ingen bevegelse = kompressor kobler ikke inn.\n\n90% av tilfeller: defekt kompressor.\n\nBekreft med CAN/OBD-diagnoseskanning.", tip: "I 9 av 10 tilfeller er det kompressoren. Bekreft med scanner og bytt." },
        txt_en: { q: "Step 3 — High pressure not moving at all. Is the compressor defective?", body: "Absolutely no movement = compressor not engaging.\n\n90% of cases: defective compressor.\n\nConfirm with CAN/OBD diagnostic scan.", tip: "In 9 out of 10 cases it is the compressor. Confirm with scanner and replace." },
        ansYes: 'sol_refill_gas', ansNo: 'sol_compressor_dead'
      }
    ],
    solutions: {
      sol_major_leak: {
        no: { title: "Stor lekkasje — Systemet tomt", body: "0 bar på begge sider. Systemet er helt tomt. Finn lekkasjen FØR du fyller på.\n\nEtter reparasjon: bytt tørkefilter, bytt alle O-ringer, vakuumer 45 min minimum, fyll på.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:"Finn lekkasjen"},{icon:"📡",name:"Elektronisk Lekkasjedetektor",sub:""},{icon:"🫙",name:"Tørkefilter",sub:"Obligatorisk"},{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"⛽",name:"Kuldemedium",sub:"Sjekk etikett"}] },
        en: { title: "Major Leak — System Empty", body: "0 bar both sides. System completely empty. Find the leak BEFORE recharging.\n\nAfter repair: replace receiver-drier, replace all O-rings, vacuum minimum 45 min, recharge.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:"Find the leak"},{icon:"📡",name:"Electronic Leak Detector",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:"Mandatory"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:"Check label"}] }
      },
      sol_refill_gas: {
        no: { title: "Underfylt — Fyll på systemet", body: "Høytrykket stiger men når ikke 14-15 bar. Systemet er underfylt.\n\n1. Sjekk etikett under panseret for riktig type (R134a eller R1234yf) og vekt i gram\n2. Fyll sakte og overvåk høytrykket — mål 14-15 bar ved tomgang\n3. Sjekk for lekkasjer etter påfylling — det var lavt av en grunn", parts: [{icon:"⛽",name:"Kuldemedium R134a",sub:"Biler før 2015"},{icon:"⛽",name:"Kuldemedium R1234yf",sub:"Biler 2017+"},{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:"Finn lekkasjen"}] },
        en: { title: "Undercharged — Fill Up the System", body: "High side rises but doesn't reach 14-15 bar. System is undercharged.\n\n1. Check underhood label for correct type (R134a or R1234yf) and weight in grams\n2. Fill slowly and monitor high pressure — target 14-15 bar at idle\n3. Check for leaks after filling — it was low for a reason", parts: [{icon:"⛽",name:"R134a Refrigerant",sub:"Pre-2015 vehicles"},{icon:"⛽",name:"R1234yf Refrigerant",sub:"2017+ vehicles"},{icon:"🔍",name:"UV Leak Detection Kit",sub:"Find the leak"}] }
      },
      sol_compressor_dead: {
        no: { title: "Defekt kompressor", body: "Høytrykket viser ingen bevegelse. 90% sannsynlighet: defekt kompressor.\n\nBekreft med CAN/OBD-scanner.\n\nVed bytte, alltid bytt samtidig:\n• Tørkefilter (obligatorisk)\n• Alle O-ringer\n• Korrekt kompressorolje\n• Skyll systemet hvis metallpartikler\n• Vakuumer minimum 45 min", parts: [{icon:"🔧",name:"AC Kompressor",sub:"Bekreft med scanner"},{icon:"🫙",name:"Tørkefilter",sub:"Obligatorisk"},{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"🛢️",name:"Kompressorolje",sub:""},{icon:"⛽",name:"Kuldemedium",sub:""}] },
        en: { title: "Defective Compressor", body: "High pressure shows no movement. 90% probability: defective compressor.\n\nConfirm with CAN/OBD scanner.\n\nWhen replacing, always replace at the same time:\n• Receiver-drier (mandatory)\n• All O-rings\n• Correct compressor oil\n• Flush system if metal particles found\n• Vacuum minimum 45 minutes", parts: [{icon:"🔧",name:"AC Compressor",sub:"Confirm with scanner"},{icon:"🫙",name:"Receiver-Drier",sub:"Mandatory"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"🛢️",name:"Compressor Oil",sub:""},{icon:"⛽",name:"Refrigerant",sub:""}] }
      },
      sol_system_ok: {
        no: { title: "Gassnivå OK — Annen årsak", body: "Trykket er normalt. Kuldemedienivået er korrekt. Problemet er et annet sted.\n\nSjekk:\n• Kondensatorviften i gang?\n• Kupeluftfilter blokkert?\n• Blandeventil / temperaturaktuatorfeil?\n• Fordamper islagt?", parts: [{icon:"🌀",name:"Kondensatorvifte",sub:"Sjekk at den går"},{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt hvis blokkert"}] },
        en: { title: "Gas Level OK — Other Cause", body: "Pressures normal. Refrigerant level correct. Problem is elsewhere.\n\nCheck:\n• Condenser fan running?\n• Cabin air filter blocked?\n• Blend door / temperature actuator fault?\n• Evaporator iced up?", parts: [{icon:"🌀",name:"Condenser Fan",sub:"Check it runs"},{icon:"🔍",name:"Cabin Air Filter",sub:"Replace if blocked"}] }
      }
    }
  },

  highway_only: {
    no: { name: "Kaldt bare ved motorveihastighet" },
    en: { name: "Cold only at highway speed" },
    steps: [
      {
        txt_no: { q: "Kjører kondensatorviften når AC er på og bilen står stille?", body: "Med bilen stående og AC på, sjekk om viften bak kjøler/kondensator snurrer. Ved høy hastighet erstatter luftstrøm viften. Hvis viften ikke går, overopphetes kondensatoren i kø.", tip: "Dette er det klassiske mønsteret for 'kaldt ved fart, varmt i kø' — kondensatorviftefeil er det første som sjekkes." },
        txt_en: { q: "Is the condenser fan running when AC is on and car is stationary?", body: "With car stationary and AC on, check if fan behind radiator/condenser is spinning. At speed, airflow replaces the fan. Without the fan, condenser overheats in traffic.", tip: "This is the classic pattern for 'cold at speed, warm in traffic' — condenser fan failure is the first thing to check." },
        ansYes: 'hw_2', ansNo: 'sol_condenser_fan'
      },
      {
        id: 'hw_2',
        txt_no: { q: "Er kondensatorlammellene rene og uhindret?", body: "Se på forsiden av kondensatoren. Insekter, løv og skitt tetter lammellene og reduserer luftstrømmen drastisk.", tip: "Høytrykksspyling fra baksiden (ikke forsiden) fjerner rusk uten å bøye lammellene." },
        txt_en: { q: "Are the condenser fins clean and unobstructed?", body: "Look at the front of the condenser. Bugs, leaves and dirt clogging the fins reduces airflow dramatically.", tip: "Pressure wash from the back side (not front) clears debris without bending fins." },
        ansYes: 'hw_3', ansNo: 'sol_dirty_condenser'
      },
      {
        id: 'hw_3',
        txt_no: { q: "Med AC på og stående, overstiger høysidetrykkene 22 bar?", body: "Svært høyt trykk stående = kondensatoren kan ikke avgi nok varme. Kan også skyldes luft i systemet — ble det vakuumert riktig?", tip: "Luft i systemet etter feil service gir akkurat dette mønsteret." },
        txt_en: { q: "With AC on and stationary, do high side pressures exceed 22 bar?", body: "Very high pressure when stationary = condenser cannot reject enough heat. May also be caused by air in the system — was it properly vacuumed?", tip: "Air in the system after improper service causes exactly this pattern." },
        ansYes: 'sol_air_in_system', ansNo: 'sol_ref_low_hw'
      }
    ],
    solutions: {
      sol_condenser_fan: {
        no: { title: "Kondensatorvifte kjører ikke — Klassisk årsak", body: "Vanligste diagnose for AC som fungerer ved fart men ikke i kø.\n\nSjekk: (1) Viftesikring, (2) Vifterelé, (3) Viftemotor motstand 1–3Ω, (4) Ledninger til vifte.", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:"Sjekk motstand 1–3Ω"},{icon:"🔌",name:"Vifte Relé + Sikring",sub:"Sjekk disse først"}] },
        en: { title: "Condenser Fan Not Running — Classic Cause", body: "Most common diagnosis for AC that works at speed but not in traffic.\n\nCheck: (1) Fan fuse, (2) Fan relay, (3) Fan motor resistance 1–3Ω, (4) Wiring.", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:"Check resistance 1–3Ω"},{icon:"🔌",name:"Fan Relay + Fuse",sub:"Check these first"}] }
      },
      sol_dirty_condenser: {
        no: { title: "Blokkert / Skitten kondensator", body: "Kondensatorlammellene er blokkert. Rengjør grundig fra motorsiden med myk børste og lavtrykkvann. Ikke bruk høytrykk direkte på lammellene.", parts: [{icon:"🧹",name:"Kondensatorrengjøringssett",sub:"Spolrenserspray + myk børste"}] },
        en: { title: "Blocked / Dirty Condenser", body: "Condenser fins are blocked. Clean thoroughly from the engine side using soft brush and low-pressure water. Do not use high pressure directly on fins.", parts: [{icon:"🧹",name:"Condenser Cleaning Kit",sub:"Coil cleaner + soft brush"}] }
      },
      sol_air_in_system: {
        no: { title: "Luft / ikke-kondensbar gass i systemet", body: "Luft i systemet forårsaker uregelmessige høye trykk, spesielt stående. Løsning: gjenvinne kjølemiddelet, trekk ordentlig vakuum (minimum 45 min), fyll på med korrekt vekt.", parts: [{icon:"🫙",name:"Tørkefilter",sub:"Bytt"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Kjølemiddel",sub:"Korrekt type og vekt"}] },
        en: { title: "Air / Non-Condensable Gas in System", body: "Air in system causes erratic high pressures, especially stationary. Fix: fully recover refrigerant, pull proper vacuum (minimum 45 minutes), recharge with correct weight.", parts: [{icon:"🫙",name:"Receiver-Drier",sub:"Replace"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:"Correct type and weight"}] }
      },
      sol_ref_low_hw: {
        no: { title: "Lavt kjølemiddel — Finn lekkasjen", body: "Litt lavt nivå kan forårsake dette mønsteret. Finn lekkasjen, reparer, fyll på.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"⛽",name:"Kjølemiddel",sub:""}] },
        en: { title: "Low Refrigerant — Find the Leak", body: "Slightly low charge can cause this pattern. Find the leak, repair it, then recharge.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"⛽",name:"Refrigerant",sub:""}] }
      }
    }
  },

  weak_cooling: {
    no: { name: "Svak / utilstrekkelig kjøling" },
    en: { name: "Weak / insufficient cooling" },
    steps: [
      {
        txt_no: { q: "Koble manometer. Når høysiden 14-15 bar og lavside synker til 1,5-3 bar?", body: "Normale driftstrykk med svak kjøling = gassnivå OK men effektiviteten er redusert.\n\nHvis trykk er lave → underfylt → fyll på.\nHvis trykk er normale → sjekk kondensator, kupefilter, fordamper.", tip: "Svak kjøling med normalt trykk er ofte skitten kondensator eller blokkert kupefilter." },
        txt_en: { q: "Connect gauges. Does high side reach 14-15 bar and low side drop to 1.5-3 bar?", body: "Normal pressures with weak cooling = gas level OK but efficiency reduced.\n\nIf pressures low → undercharged → fill up.\nIf pressures normal → check condenser, cabin filter, evaporator.", tip: "Weak cooling with normal pressure is often a dirty condenser or blocked cabin filter." },
        ansYes: 'wc_2', ansNo: 'sol_refill_gas_wc'
      },
      {
        id: 'wc_2',
        txt_no: { q: "Går kondensatorviften når AC er på og bilen står stille?", body: "Kondensatorviftefeil er den nest vanligste årsaken til dårlig kjøling. Uten viften kan ikke kondensatoren avgi varme riktig når bilen ikke beveger seg.", tip: "Se bak frontgrillen — viften skal spinne tydelig når AC er på." },
        txt_en: { q: "Is the condenser fan running when AC is on and car is stationary?", body: "Condenser fan failure is the #2 most common cause of poor cooling. Without the fan, the condenser cannot reject heat properly when stationary.", tip: "Look behind the front grille — the fan should be spinning clearly when AC is on." },
        ansYes: 'sol_weak_other', ansNo: 'sol_condenser_fan_wc'
      }
    ],
    solutions: {
      sol_refill_gas_wc: {
        no: { title: "Underfylt — Fyll på", body: "Trykket er lavt. Systemet er underfylt. Finn lekkasjen, reparer den, fyll på til korrekt vekt.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"⛽",name:"Kuldemedium",sub:"Korrekt type"},{icon:"🫙",name:"Tørkefilter",sub:""}] },
        en: { title: "Undercharged — Fill Up", body: "Pressures are low. System is undercharged. Find the leak, repair it, fill to correct weight.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:"Correct type"},{icon:"🫙",name:"Receiver-Drier",sub:""}] }
      },
      sol_condenser_fan_wc: {
        no: { title: "Kondensatorvifte fungerer ikke", body: "Uten kondensatorvifte kan ikke systemet avgi varme når bilen står. Sjekk sikring, relé og motor.", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:"Motstand 1-3Ω"},{icon:"🔌",name:"Sikring + Relé",sub:""}] },
        en: { title: "Condenser Fan Not Working", body: "Without condenser fan, system cannot reject heat when stationary. Check fuse, relay and motor.", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:"Resistance 1-3Ω"},{icon:"🔌",name:"Fuse + Relay",sub:""}] }
      },
      sol_weak_other: {
        no: { title: "Sjekk kupefilter og kondensatorrenlighet", body: "Gass OK, vifte OK. Sjekk:\n\n1. KUPELUFTFILTER — Blokkert filter reduserer luftstrøm drastisk. Bytt det.\n2. KONDENSATORRENLIGHET — Insekter og skitt blokkerer varmeoggivelsen. Rengjør fra baksiden.\n3. FORDAMPER — Luftstrøm gradvis reduseres under bruk? Kan ise seg (termostat eller ekspansjonsventil).", parts: [{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt"},{icon:"🧹",name:"Kondensatorrenser",sub:"Rengjøringsspray + børste"}] },
        en: { title: "Check Cabin Filter and Condenser Cleanliness", body: "Gas OK, fan OK. Check:\n\n1. CABIN AIR FILTER — Blocked filter dramatically reduces airflow. Replace it.\n2. CONDENSER CLEANLINESS — Bugs and dirt block heat rejection. Clean from back side.\n3. EVAPORATOR — Airflow gradually reduces during use? May be icing (thermostat or expansion valve).", parts: [{icon:"🔍",name:"Cabin Air Filter",sub:"Replace"},{icon:"🧹",name:"Condenser Cleaner",sub:"Spray + brush"}] }
      }
    }
  },

  traffic_cut: {
    no: { name: "AC slutter å virke i kø / varme" },
    en: { name: "AC cuts out in traffic / heat" },
    steps: [
      {
        txt_no: { q: "Går kondensatorviften når AC er på og bilen står stille?", body: "Klassisk symptom på kondensatorviftefeil. Stående i kø klatrer trykkene til høytrykksbyteren kutter kompressoren.\n\n70% av 'slutter i kø'-tilfeller = kondensatorvifte.", tip: "Sjekk viften før alt annet." },
        txt_en: { q: "Is the condenser fan running when AC is on and car is stationary?", body: "Classic symptom of condenser fan failure. Stationary in traffic, pressures climb until the high pressure switch cuts the compressor.\n\n70% of 'cuts out in traffic' cases = condenser fan.", tip: "Check the fan before anything else." },
        ansYes: 'tc_2', ansNo: 'sol_condenser_fan_tc'
      },
      {
        id: 'tc_2',
        txt_no: { q: "Koble manometer. Overstiger høysidetrykkene 24 bar før den slår av?", body: "Svært høyt trykk = kondensator kan ikke avgi varme.\nNormale trykk men systemet slår av = høytrykksvakten kan være defekt og slå av for tidlig.", tip: "Høytrykksbryterens utkobling er ~28 bar. Slår av ved 20-22 bar = defekt bryter." },
        txt_en: { q: "Connect gauges. Does high side pressure exceed 24 bar before cutting out?", body: "Very high pressure = condenser cannot reject heat.\nNormal pressures but system cuts out = high pressure switch may be faulty and cutting out prematurely.", tip: "High pressure switch cutout is ~28 bar. Cutting out at 20-22 bar = faulty switch." },
        ansYes: 'sol_heat_rejection', ansNo: 'sol_hp_switch'
      }
    ],
    solutions: {
      sol_condenser_fan_tc: {
        no: { title: "Kondensatorvifte kjører ikke", body: "Sjekk i rekkefølge:\n1. Viftemotor motstand (skal være 1-3Ω)\n2. Viftesikring og relé\n3. Kondensatorrenlighet", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:"Sjekk motstand 1-3Ω"},{icon:"🔌",name:"Vifte relé + sikring",sub:""}] },
        en: { title: "Condenser Fan Not Running", body: "Check in order:\n1. Fan motor resistance (should be 1-3Ω)\n2. Fan fuse and relay\n3. Condenser cleanliness", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:"Check resistance 1-3Ω"},{icon:"🔌",name:"Fan relay + fuse",sub:""}] }
      },
      sol_heat_rejection: {
        no: { title: "Varmeoggivelsesproblem", body: "Høye trykk i kø = kondensatoren kan ikke avgi varme. Sjekk kondensatorviften og kondensatorrenheten.", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:""},{icon:"🔌",name:"Vifte relé + sikring",sub:""},{icon:"🧹",name:"Kondensatorrenser",sub:""}] },
        en: { title: "Heat Rejection Problem", body: "High pressures in traffic = condenser cannot reject heat. Check condenser fan and condenser cleanliness.", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:""},{icon:"🔌",name:"Fan relay + fuse",sub:""},{icon:"🧹",name:"Condenser Cleaner",sub:""}] }
      },
      sol_hp_switch: {
        no: { title: "Høytrykksvakt defekt", body: "Systemet slår av men trykkene er ikke ekstreme. Høytrykksbyteren slår av for tidlig. Bytt den.", parts: [{icon:"🎛️",name:"Høytrykksvakt",sub:"Rimelig del — bytt"}] },
        en: { title: "High Pressure Switch Faulty", body: "System cuts out but pressures not extreme. The high pressure switch is cutting out prematurely. Replace it.", parts: [{icon:"🎛️",name:"High Pressure Switch",sub:"Inexpensive — replace"}] }
      }
    }
  },

  intermittent: {
    no: { name: "Kjøling fungerer av og til" },
    en: { name: "Cooling works intermittently" },
    steps: [
      {
        txt_no: { q: "Oppstår problemet mer i varmt vær eller tett trafikk?", body: "Verre i varme/kø = varmeoggivelsesproblem (kondensatorvifte eller blokkert kondensator).\n\nTilfeldig uavhengig av temperatur = elektrisk feil eller lavt kuldemedium.", tip: "Spør kunden om å beskrive nøyaktig når det svikter." },
        txt_en: { q: "Does the problem occur more in hot weather or heavy traffic?", body: "Worse in heat/traffic = heat rejection problem (condenser fan or blocked condenser).\n\nRandom regardless of temperature = electrical fault or low refrigerant.", tip: "Ask the customer to describe exactly when it fails." },
        ansYes: 'sol_intermittent_heat', ansNo: 'sol_intermittent_elec'
      }
    ],
    solutions: {
      sol_intermittent_heat: {
        no: { title: "Varmerelatert intermittent feil", body: "Verre i varme/kø = kondensatorvifte eller varmeoggivelsesproblem. Sjekk kondensatorviften og gassnivå (hviletrykk ~5 bar begge sider).", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:""},{icon:"⛽",name:"Kuldemedium",sub:"Sjekk hviletrykk"}] },
        en: { title: "Heat-Related Intermittent Fault", body: "Worse in heat/traffic = condenser fan or heat rejection issue. Check condenser fan operation and gas level (resting pressure ~5 bar both sides).", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:""},{icon:"⛽",name:"Refrigerant",sub:"Check resting pressure"}] }
      },
      sol_intermittent_elec: {
        no: { title: "Tilfeldig intermittent feil — Elektrisk sjekk", body: "Tilfeldige feil er ofte:\n• Løs ledningskobling ved kompressorkoblingen\n• Defekt lav- eller høytrykksvakt\n• Termostat/termistor som slår av ved feil temperatur\n• Lavt kuldemedium\n\nSkann med OBD/CAN for lagrede feilkoder.", parts: [{icon:"🔌",name:"Ledningskobling kompressor",sub:"Sjekk at den sitter godt"},{icon:"🎛️",name:"Trykkvakter lav/høy",sub:"Test eller bytt"},{icon:"🌡️",name:"Termistor",sub:""}] },
        en: { title: "Random Intermittent Fault — Electrical Check", body: "Random faults are often:\n• Loose wiring connector at compressor clutch\n• Faulty low or high pressure switch\n• Thermostat/thermistor cutting out at wrong temperature\n• Low refrigerant\n\nScan with OBD/CAN for stored fault codes.", parts: [{icon:"🔌",name:"Compressor wiring connector",sub:"Check it is seated properly"},{icon:"🎛️",name:"Low/High Pressure Switches",sub:"Test or replace"},{icon:"🌡️",name:"Thermistor",sub:""}] }
      }
    }
  },

  icing: {
    no: { name: "Is dannes på fordamper / rør" },
    en: { name: "Ice forming on evaporator / pipes" },
    steps: [
      {
        txt_no: { q: "Reduseres luftstrømen gradvis og stopper, deretter bedres den når AC slås av?", body: "Klassisk isleggingsmønster: luftstrøm reduseres sakte som is bygges opp, og blokkerer til slutt alt. Når AC slås av, smelter isen.\n\nÅrsaker: Ekspansjonsventil fast åpen, defekt fordampertermostat/termistor, lavt kuldemedium.", tip: "Bekreft islegging ved å slå av AC i 10 minutter — hvis luftstrøm returnerer, var det is." },
        txt_en: { q: "Is there reduced airflow that gets worse over time, then improves when AC is turned off?", body: "Classic evaporator icing pattern: airflow slowly reduces as ice builds up, eventually blocking all airflow. When AC is turned off, ice melts and airflow returns.\n\nCauses: Expansion valve stuck open, faulty evaporator thermostat/thermistor, low refrigerant.", tip: "Confirm icing by turning off AC for 10 minutes — if airflow returns, it was ice." },
        ansYes: 'sol_icing_txv', ansNo: 'sol_icing_other'
      }
    ],
    solutions: {
      sol_icing_txv: {
        no: { title: "Fordamperislegging — Ekspansjonsventil eller termostat", body: "Is skyldes at fordamperen blir for kald uten at kompressoren sykles av i tide.\n\nBytt fordampetermostaten/termistoren først (rimeligere). Hvis problemet vedvarer, bytt ekspansjonsventilen.", parts: [{icon:"🌡️",name:"Fordampertermostat / Termistor",sub:"Bytt først"},{icon:"🌀",name:"Ekspansjonsventil / TXV",sub:"Bytt hvis termostaten ikke løser det"},{icon:"🫙",name:"Tørkefilter",sub:"Bytt når systemet åpnes"}] },
        en: { title: "Evaporator Icing — Expansion Valve or Thermostat", body: "Ice caused by evaporator getting too cold without compressor cycling off in time.\n\nReplace evaporator thermostat/thermistor first (cheaper). If problem persists, replace expansion valve.", parts: [{icon:"🌡️",name:"Evaporator Thermostat / Thermistor",sub:"Replace first"},{icon:"🌀",name:"Expansion Valve / TXV",sub:"Replace if thermostat doesn't fix it"},{icon:"🫙",name:"Receiver-Drier",sub:"Replace when system is opened"}] }
      },
      sol_icing_other: {
        no: { title: "Sjekk gassnivå og luftstrøm", body: "Hvis mønsteret ikke stemmer med klassisk islegging:\n• Gassnivå (hviletrykk ~5 bar begge sider)\n• Kupeluftfilter (blokkert filter = dårlig luftstrøm over fordamperen)\n• Blåserviftehastighet", parts: [{icon:"⛽",name:"Kuldemedium",sub:"Sjekk hviletrykk"},{icon:"🔍",name:"Kupeluftfilter",sub:""}] },
        en: { title: "Check Refrigerant Level and Airflow", body: "If pattern doesn't match classic icing:\n• Gas level (resting pressure ~5 bar both sides)\n• Cabin air filter (blocked filter = poor airflow over evaporator)\n• Blower fan speed", parts: [{icon:"⛽",name:"Refrigerant",sub:"Check resting pressure"},{icon:"🔍",name:"Cabin Air Filter",sub:""}] }
      }
    }
  },

  no_engage: {
    no: { name: "Kompressor kobler ikke inn" },
    en: { name: "Compressor won't engage" },
    steps: [
      {
        txt_no: { q: "Er AC-sikringen intakt i sikringsboksen?", body: "Sjekk sikringsboksen (under panseret og innvendig). Finn AC/kompressorsikringen. En brent sikring er den raskeste og billigste reparasjonen.", tip: "En brent AC-sikring indikerer ofte et underliggende problem. Hvis ny sikring brenner umiddelbart, undersøk kretsen." },
        txt_en: { q: "Is the AC fuse intact in the fuse box?", body: "Check the fuse box (underhood and cabin). Find the AC/compressor fuse. A blown fuse is the quickest and cheapest fix.", tip: "A blown AC fuse often indicates an underlying issue. If a new fuse blows immediately, investigate the circuit." },
        ansYes: 'ne_2', ansNo: 'sol_blown_fuse'
      },
      {
        id: 'ne_2',
        txt_no: { q: "Er det 12V ved kompressorkoblingskontakten når AC er på?", body: "Med AC på, bruk multimeter ved koblingskontakten. Du bør lese ~12V. Ingen spenning: spor tilbake gjennom relé og trykkvakter. 12V til stede men ingen innkobling: spole eller mekanisk feil.", tip: "Koblingsspolmotstand bør være 3–4Ω. Hvis 0Ω = kortslutning. Uendelig = brudd." },
        txt_en: { q: "Is there 12V at the compressor clutch connector when AC is on?", body: "With AC on, use multimeter at clutch connector. Should read ~12V. No voltage: trace back through relay and pressure switches. 12V present but clutch won't engage: coil or mechanical fault.", tip: "Clutch coil resistance should be 3–4Ω. If 0Ω = shorted. Infinity = open circuit." },
        ansYes: 'sol_clutch_mech', ansNo: 'sol_no_voltage'
      }
    ],
    solutions: {
      sol_blown_fuse: {
        no: { title: "Brent AC-sikring", body: "Bytt sikringen med korrekt ampere. Hvis ny sikring brenner umiddelbart: kortslutning i koblingsspolen. Mål spolmotstand (skal være 3–4Ω, hvis 0Ω = kortsluttet).", parts: [{icon:"🔌",name:"AC Sikringssett",sub:""},{icon:"🔧",name:"Koblingsspole",sub:"Hvis motstand er 0Ω"}] },
        en: { title: "Blown AC Fuse", body: "Replace with correct amperage. If new fuse blows immediately: short in clutch coil. Measure coil resistance (should be 3–4Ω, if 0Ω = shorted).", parts: [{icon:"🔌",name:"AC Fuse Kit",sub:""},{icon:"🔧",name:"Clutch Coil",sub:"If resistance reads 0Ω"}] }
      },
      sol_clutch_mech: {
        no: { title: "Koblingsspole eller mekanisk koblingsfeil", body: "12V når koblingen men den kobler ikke inn. Sjekk spolmotstand (3–4Ω). Sjekk luftspalten — skal være 0,40–0,55mm. For stor spalte: fjern shims.", parts: [{icon:"🔧",name:"Kompressorkoblingssammenstilling",sub:"Full kobling inkl. spole og rotor"},{icon:"📏",name:"Koblings-shim sett",sub:"0,40–0,55mm mål"}] },
        en: { title: "Clutch Coil or Mechanical Clutch Fault", body: "12V reaching clutch but not engaging. Check coil resistance (3–4Ω). Check air gap — should be 0.40–0.55mm. Gap too large: remove shims.", parts: [{icon:"🔧",name:"Compressor Clutch Assembly",sub:"Full clutch incl. coil and rotor"},{icon:"📏",name:"Clutch Shim Set",sub:"0.40–0.55mm target"}] }
      },
      sol_no_voltage: {
        no: { title: "Ingen spenningsvei — Relé eller trykkvakt", body: "Ingen spenning = signalet blokkeres. Sjekk: (1) AC-relé — bytt med identisk relé, (2) Lavtrykkvakt — blokkerer signalet hvis gass er lavt, (3) Høytrykkvakt, (4) Termistor.", parts: [{icon:"🔌",name:"AC Relé",sub:"Bytt med identisk"},{icon:"🎛️",name:"Lavtrykkvakt",sub:"Svært vanlig feil"},{icon:"🎛️",name:"Høytrykksvakt",sub:""}] },
        en: { title: "No Voltage Path — Relay or Pressure Switch", body: "No voltage = signal is blocked. Check: (1) AC relay — swap with identical relay, (2) Low pressure switch — blocks signal when refrigerant is low, (3) High pressure switch, (4) Thermistor.", parts: [{icon:"🔌",name:"AC Relay",sub:"Swap with identical"},{icon:"🎛️",name:"Low Pressure Switch",sub:"Very common failure"},{icon:"🎛️",name:"High Pressure Switch",sub:""}] }
      }
    }
  },

  clutch_slip: {
    no: { name: "Kompressorkoblingen slipper" },
    en: { name: "Compressor clutch slipping" },
    steps: [
      {
        txt_no: { q: "Hører du en pip- eller skrikende lyd fra kompressorområdet når AC er på?", body: "Koblingsslipping gir en karakteristisk pipende lyd. Koblingen kobler inn men kan ikke overføre fullt dreiemoment.\n\nÅrsaker: Luftspalte for stor, koblingsplate slitt, kobling forurenset med olje.", tip: "Sjekk luftspalten med bladmål — skal være 0,40-0,55mm." },
        txt_en: { q: "Can you hear a squealing or screeching sound from the compressor area when AC is on?", body: "Clutch slipping produces a characteristic squealing sound. The clutch engages but cannot transmit full torque.\n\nCauses: Air gap too large, clutch plate worn, clutch contaminated with oil.", tip: "Check air gap with feeler gauge — should be 0.40-0.55mm." },
        ansYes: 'sol_clutch_gap', ansNo: 'sol_clutch_worn'
      }
    ],
    solutions: {
      sol_clutch_gap: {
        no: { title: "Koblingsluftspalte — Juster eller bytt", body: "Sjekk luftspalten: skal være 0,40-0,55mm.\n\nHVIS SPALTE FOR STOR (>0,65mm): Fjern shims bak koblingsplaten.\nHVIS SPALTE KORREKT MEN SLIPPER: Koblingsplateflatne er slitt — bytt.", parts: [{icon:"📏",name:"Koblings-shim sett",sub:"Juster luftspalten"},{icon:"🔧",name:"Kompressorkoblingssammenstilling",sub:"Hvis slitt eller forurenset"}] },
        en: { title: "Clutch Air Gap — Adjust or Replace", body: "Check air gap: should be 0.40-0.55mm.\n\nIF GAP TOO LARGE (>0.65mm): Remove shims from behind clutch plate.\nIF GAP CORRECT BUT STILL SLIPPING: Clutch surface worn — replace.", parts: [{icon:"📏",name:"Clutch Shim Set",sub:"Adjust the gap"},{icon:"🔧",name:"Compressor Clutch Assembly",sub:"If worn or contaminated"}] }
      },
      sol_clutch_worn: {
        no: { title: "Koblingssammenstilling slitt — Bytt", body: "Ingen piping men koblingen slipper. Koblingsfrisksjonsflaten er slitt. Bytt full koblingssammenstilling. Sjekk kompressorakseltetningen for oljelekkasje.", parts: [{icon:"🔧",name:"Kompressorkoblingssammenstilling",sub:"Full bytte"},{icon:"🔍",name:"Kompressorakseltetning",sub:"Sjekk for oljelekkasje"}] },
        en: { title: "Clutch Assembly Worn — Replace", body: "No squealing but clutch slips. Clutch friction surface is worn. Replace full clutch assembly. Check compressor shaft seal for oil leak.", parts: [{icon:"🔧",name:"Compressor Clutch Assembly",sub:"Full replacement"},{icon:"🔍",name:"Compressor Shaft Seal",sub:"Check for oil leak"}] }
      }
    }
  },

  noisy_comp: {
    no: { name: "Høylytt / støyende kompressor" },
    en: { name: "Loud / noisy compressor" },
    steps: [
      {
        txt_no: { q: "Forsvinner lyden når AC slås av (kompressoren kobler ut)?", body: "Slå av AC og lytt. Stopper lyden umiddelbart = kompressor- eller koblingsområdet. Fortsetter lyden = rem, remskiveleie eller urelatert motorlyd.", tip: "La noen slå AC av og på gjentatte ganger mens du lytter fra motorrommet." },
        txt_en: { q: "Does the noise disappear when AC is turned off?", body: "Turn AC off and listen. Noise stops immediately = compressor or clutch area. Noise continues = belt, pulley bearing, or unrelated engine noise.", tip: "Have someone turn AC on and off repeatedly while you listen from the engine bay." },
        ansYes: 'nc_type', ansNo: 'sol_not_compressor'
      },
      {
        id: 'nc_type',
        txt_no: { q: "Er lyden en rasling/banking (intern) eller piping (overflate/kobling)?", body: "RASLING / BANKING fra innsiden = intern skade. Ødelagte interne komponenter.\nPIPING / SKRIKING = koblingsslipping eller fastlåst leie. Mye billigere å fikse.", tip: "Intern rasling = planlegg utskifting. Ikke utsett — metallpartikler vil forurense hele systemet." },
        txt_en: { q: "Is the noise a rattling/knocking (internal) or squealing (surface/clutch)?", body: "RATTLING / KNOCKING from inside = internal damage. Broken internal components.\nSQUEALING / SCREECHING = clutch slipping or seized bearing. Much cheaper to fix.", tip: "Internal rattling = plan for replacement. Don't delay — metal particles will contaminate the whole system." },
        ansYes: 'sol_internal_damage', ansNo: 'sol_clutch_noise'
      }
    ],
    solutions: {
      sol_not_compressor: {
        no: { title: "Lyd kommer ikke fra kompressoren", body: "Sjekk: drivremens tilstand og stramming, spennrullelager, tomgangsrullelager, kompressorremskiveleie.", parts: [{icon:"⚙️",name:"Drivrem",sub:"Sjekk tilstand og stramming"},{icon:"🔩",name:"Spennrulleleie",sub:""}] },
        en: { title: "Noise Not from Compressor", body: "Check: drive belt condition and tension, belt tensioner bearing, idler pulley bearing, compressor pulley bearing.", parts: [{icon:"⚙️",name:"Drive Belt",sub:"Check condition and tension"},{icon:"🔩",name:"Tensioner Bearing",sub:""}] }
      },
      sol_internal_damage: {
        no: { title: "Intern kompressorskade — Bytt", body: "Rasling/banking = intern komponentfeil. Kompressoren må byttes.\n\nVIKTIG: Hvis metallpartikler i systemet → skyll kondensatoren og bytt ekspansjonsventilen. Metallpartikler ødelegger ny kompressor raskt.", parts: [{icon:"🔧",name:"AC Kompressor",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"🌡️",name:"Ekspansjonsventil",sub:"Bytt ved metallforurensning"},{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"🛢️",name:"Kompressorolje",sub:""}] },
        en: { title: "Internal Compressor Damage — Replace", body: "Rattling/knocking = internal component failure. Compressor must be replaced.\n\nIMPORTANT: If metal particles found → flush condenser and replace expansion valve. Metal particles destroy new compressors quickly.", parts: [{icon:"🔧",name:"AC Compressor",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"🌡️",name:"Expansion Valve",sub:"Replace if metal contamination"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"🛢️",name:"Compressor Oil",sub:""}] }
      },
      sol_clutch_noise: {
        no: { title: "Kobling / Leiestøy", body: "Piping fra koblingsområdet. Sjekk luftspalte (0,40-0,55mm), koblingsplattilstand og koblingslager.", parts: [{icon:"🔧",name:"Kompressorkoblingssammenstilling",sub:""},{icon:"📏",name:"Koblings-shim sett",sub:""}] },
        en: { title: "Clutch / Bearing Noise", body: "Squealing from clutch area. Check air gap (0.40-0.55mm), clutch plate condition, and clutch bearing.", parts: [{icon:"🔧",name:"Compressor Clutch Assembly",sub:""},{icon:"📏",name:"Clutch Shim Set",sub:""}] }
      }
    }
  },

  seized_comp: {
    no: { name: "Kompressor fastlåst" },
    en: { name: "Compressor seized" },
    steps: [
      {
        txt_no: { q: "Piper drivreimen eller har den gått av?", body: "En fastlåst kompressor låser akselen helt. Drivreimen piper intenst eller røker.", warn: "Stopp motoren umiddelbart. Fortsatt kjøring risikerer å ødelegge reimen og skade andre remskiver." },
        txt_en: { q: "Is the drive belt squealing or has it snapped?", body: "A seized compressor locks the shaft completely. Drive belt squeals intensely or snaps.", warn: "Stop the engine immediately. Continued running risks destroying the belt and damaging other pulleys." },
        ansYes: 'sol_seized', ansNo: 'sol_seized'
      }
    ],
    solutions: {
      sol_seized: {
        no: { title: "Fastlåst kompressor — Full utskifting", body: "Kan ikke repareres.\n\nMELLOMFORURENSNINGSPROSEDYRE:\n1. Dren olje fra gammel kompressor — se etter metallpartikler\n2. Hvis metall: skyll kondensatoren, bytt ekspansjonsventil\n3. Bytt tørkefilter (obligatorisk)\n4. Bytt alle O-ringer\n5. Tilsett korrekt kompressorolje til ny enhet\n6. Vakuumer minimum 60 minutter\n7. Fyll på til spesifikasjon", parts: [{icon:"🔧",name:"AC Kompressor",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"🌡️",name:"Ekspansjonsventil",sub:""},{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"🛢️",name:"Kompressorolje",sub:""}] },
        en: { title: "Seized Compressor — Full Replacement", body: "Not repairable.\n\nMETAL CONTAMINATION PROCEDURE:\n1. Drain oil from old compressor — look for metal particles\n2. If metal found: flush condenser, replace expansion valve\n3. Replace receiver-drier (mandatory)\n4. Replace all O-rings\n5. Add correct compressor oil to new unit\n6. Vacuum minimum 60 minutes\n7. Recharge to specification", parts: [{icon:"🔧",name:"AC Compressor",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"🌡️",name:"Expansion Valve",sub:""},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"🛢️",name:"Compressor Oil",sub:""}] }
      }
    }
  },

  rapid_cycle: {
    no: { name: "Kompressor sykler raskt av/på" },
    en: { name: "Compressor cycling rapidly on/off" },
    steps: [
      {
        txt_no: { q: "Koble manometer. Synker lavsiden under 1,5 bar før kompressoren slår av?", body: "Rask sykling = lavtrykksbyteren kutter kompressoren gjentatte ganger.\n\nVanligste årsak: LAVT KULDEMEDIUM. Akkurat nok til å koble inn men ikke nok til å opprettholde trykket.", tip: "Hvert 3-5 sekund = nesten helt sikkert lite gass. Hvert 30-60 sekund = muligens normalt." },
        txt_en: { q: "Connect gauges. Does low side drop below 1.5 bar before compressor cuts out?", body: "Rapid cycling = low pressure switch cutting the compressor repeatedly.\n\nMost common cause: LOW REFRIGERANT. Just enough to engage but not enough to sustain pressure.", tip: "Every 3-5 seconds = almost certainly low on gas. Every 30-60 seconds = possibly normal." },
        ansYes: 'sol_rapid_gas', ansNo: 'sol_rapid_switch'
      }
    ],
    solutions: {
      sol_rapid_gas: {
        no: { title: "Lavt kuldemedium — forårsaker rask sykling", body: "Gassnivå er på grensen. Sjekk hviletrykk (~5 bar begge sider). Finn og reparer lekkasjen, fyll på.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"⛽",name:"Kuldemedium",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""}] },
        en: { title: "Low Refrigerant — Causing Rapid Cycling", body: "Gas level borderline. Check resting pressure (~5 bar both sides). Find and fix the leak, then recharge.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""}] }
      },
      sol_rapid_switch: {
        no: { title: "Defekt lavtrykksvakt", body: "Lavsidetrykkene er normale men kompressoren sykler raskt. Lavtrykksbyteren slår av for tidlig — bytt den.", parts: [{icon:"🎛️",name:"Lavtrykksvakt",sub:"Rimelig del — bytt"},{icon:"🌡️",name:"Ekspansjonsventil",sub:"Sjekk hvis lavside unormalt lav"}] },
        en: { title: "Faulty Low Pressure Switch", body: "Low side pressure normal but compressor cycling rapidly. Low pressure switch cutting out prematurely — replace it.", parts: [{icon:"🎛️",name:"Low Pressure Switch",sub:"Inexpensive — replace"},{icon:"🌡️",name:"Expansion Valve",sub:"Check if low side abnormally low"}] }
      }
    }
  },

  ref_leak: {
    no: { name: "Kjølemiddellekkasje" },
    en: { name: "Refrigerant leak" },
    steps: [
      {
        txt_no: { q: "Kan du se oljeaktig rest eller UV-fargestoffglød ved noen kobling, slange eller komponent?", body: "Kjølemiddel bærer kompressorolje med seg. Der du ser oljeaktig rest = der det lekker.\n\nVanlige steder: kompressorakseltetning, O-ringkoblinger, kondensator, fordamperdrenasje.", tip: "Hvis ingen UV-fargestoff i system, legg til før påfylling." },
        txt_en: { q: "Can you see oily residue or UV dye glow at any fitting, hose, or component?", body: "Refrigerant carries compressor oil. Where you see oily residue = where it is leaking.\n\nCommon locations: compressor shaft seal, O-ring fittings, condenser, evaporator drain.", tip: "If no UV dye in system, add it before recharging." },
        ansYes: 'sol_found_leak', ansNo: 'sol_find_leak'
      }
    ],
    solutions: {
      sol_found_leak: {
        no: { title: "Lekkasje funnet — Reparasjonsprosedyre", body: "1. Gjenvinne alt kuldemedium\n2. Reparer lekkasjekilden (O-ring, komponent)\n3. Bytt tørkefilter (obligatorisk)\n4. Bytt alle O-ringer ved forstyrrede koblinger\n5. Vakuumer minimum 45 minutter\n6. Sjekk at vakuumet holder 15 min\n7. Fyll på til korrekt vekt", parts: [{icon:"⭕",name:"O-Ring Kit",sub:"Bytt alle"},{icon:"🫙",name:"Tørkefilter",sub:"Obligatorisk"},{icon:"⛽",name:"Kjølemiddel",sub:"Korrekt type"}] },
        en: { title: "Leak Located — Repair Procedure", body: "1. Recover all refrigerant\n2. Repair leak source (O-ring, component)\n3. Replace receiver-drier (mandatory)\n4. Replace all O-rings at disturbed fittings\n5. Vacuum minimum 45 minutes\n6. Check vacuum holds for 15 minutes\n7. Recharge to correct weight", parts: [{icon:"⭕",name:"O-Ring Kit",sub:"Replace all"},{icon:"🫙",name:"Receiver-Drier",sub:"Mandatory"},{icon:"⛽",name:"Refrigerant",sub:"Correct type"}] }
      },
      sol_find_leak: {
        no: { title: "Lekkasje ikke funnet — Deteksjonsmetode", body: "Systematisk søkerekkefølge:\n1. Kompressorakseltetning\n2. Alle slangekoblinger og O-ringer\n3. Kondensator\n4. Schrader-ventiler\n5. Fordamper (søt lukt i kupeen = ledetråd)\n\nAldri bruk trykkluft — det introduserer fuktighet.", parts: [{icon:"🔍",name:"Elektronisk Lekkasjedetektor",sub:""},{icon:"💡",name:"UV Lekkasjedeteksjonssett",sub:"Best for fordamperlekkasjer"}] },
        en: { title: "Leak Not Yet Located — Detection Method", body: "Systematic search order:\n1. Compressor shaft seal\n2. All hose fittings and O-rings\n3. Condenser\n4. Schrader valves\n5. Evaporator (sweet smell in cabin = clue)\n\nNever use compressed air — it introduces moisture.", parts: [{icon:"🔍",name:"Electronic Leak Detector",sub:""},{icon:"💡",name:"UV Leak Detection Kit",sub:"Best for evaporator leaks"}] }
      }
    }
  },

  water_cabin: {
    no: { name: "Vann lekker inn i kupeen" },
    en: { name: "Water leaking into cabin" },
    steps: [
      {
        txt_no: { q: "Vises vannet på passasjersidegulvet?", body: "Vann på passasjergulvet = fordamperdrenasjen er nesten alltid blokkert. Fordamperen samler fuktighet og drenerer ut gjennom en gummibalg. Hvis blokkert, renner vann inn.", tip: "Finn drenasjeplugg under bilen på brannmurens passasjerside og fjern blokkeringen med en tynn wire." },
        txt_en: { q: "Is the water appearing on the passenger side floor?", body: "Water on passenger floor = evaporator drain (condensate drain) is almost always blocked. The evaporator collects moisture and drains outside through a rubber grommet. If blocked, water backs up inside.", tip: "Locate drain grommet under the car on firewall passenger side and clear blockage with thin wire." },
        ansYes: 'sol_drain_blocked', ansNo: 'sol_water_other'
      }
    ],
    solutions: {
      sol_drain_blocked: {
        no: { title: "Fordamperkondensatdrenasje blokkert", body: "Finn drenasjeutgang under brannmuren (passasjerside). Fjern blokkeringen med trykkluft eller tynn wire. Kjør AC i noen minutter for å skylle ut resterende vann. Ingen deler nødvendig i de fleste tilfeller.", parts: [{icon:"🔍",name:"Kupeluftfilter",sub:"Blokkert filter bidrar til fuktoppbygging"}] },
        en: { title: "Evaporator Condensate Drain Blocked", body: "Locate drain outlet under firewall (passenger side). Clear blockage with compressed air or thin wire. Run AC for a few minutes to flush remaining water. No parts needed in most cases.", parts: [{icon:"🔍",name:"Cabin Air Filter",sub:"Blocked filter contributes to moisture buildup"}] }
      },
      sol_water_other: {
        no: { title: "Vanninntrenging fra annen kilde", body: "Vann ikke på passasjergulvet kan være: frontrute/dørtetningslekkasje, soltak-drenasje blokkert, eller varmeradiator lekker (søt lukt + vått teppe + kjølevæsketap).", parts: [{icon:"🔧",name:"Varmeradiator",sub:"Hvis søt lukt og kjølevæsketap"}] },
        en: { title: "Water Ingress From Other Source", body: "Water not on passenger floor could be: windscreen/door seal leak, sunroof drain blocked, or heater matrix leaking (sweet smell + wet carpet + coolant loss).", parts: [{icon:"🔧",name:"Heater Matrix",sub:"If sweet smell and coolant loss"}] }
      }
    }
  },

  oil_stains: {
    no: { name: "Oljespor på AC-komponenter" },
    en: { name: "Oil stains on AC components" },
    steps: [
      {
        txt_no: { q: "Er oljeaktig rest spesifikt ved en kobling, slangeende eller tilkoblingspunkt?", body: "AC-olje reiser med kuldemediet. Der du ser oljeaktig rest = der kjølemidlet lekker ut.", tip: "UV-lampe — kompressorolje blandet med UV-fargestoff lyser sterkt gult/grønt." },
        txt_en: { q: "Is the oily residue specifically at a fitting, hose end, or connection point?", body: "AC oil travels with refrigerant. Where you see oily residue = where refrigerant is leaking out.", tip: "UV lamp — compressor oil mixed with UV dye glows bright yellow/green." },
        ansYes: 'sol_oil_found', ansNo: 'sol_oil_search'
      }
    ],
    solutions: {
      sol_oil_found: {
        no: { title: "Lekkasjestedet funnet — Reparer", body: "Oljespor = lekkasje på det punktet.\n1. Gjenvinne kuldemedium\n2. Åpne koblingen, bytt O-ring\n3. Bytt tørkefilter\n4. Bytt alle O-ringer ved forstyrrede koblinger\n5. Vakuumer 45-60 min\n6. Fyll på", parts: [{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"⛽",name:"Kuldemedium",sub:""}] },
        en: { title: "Leak Location Found — Repair", body: "Oil residue = leak at that point.\n1. Recover refrigerant\n2. Open fitting, replace O-ring\n3. Replace receiver-drier\n4. Replace all O-rings at disturbed fittings\n5. Vacuum 45-60 min\n6. Recharge", parts: [{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"⛽",name:"Refrigerant",sub:""}] }
      },
      sol_oil_search: {
        no: { title: "Oljespor til stede — Finn kilden", body: "Bruk UV-lampe systematisk over alle komponenter. Elektronisk detektor kan lokalisere selv små lekkasjer. Sjekk kompressorakseltetning, O-ringkoblinger, kondensator, fordamperdrenasje.", parts: [{icon:"💡",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"📡",name:"Elektronisk Lekkasjedetektor",sub:""}] },
        en: { title: "Oil Stains Present — Find the Source", body: "Use UV lamp systematically over all components. Electronic detector can pinpoint even small leaks. Check compressor shaft seal, O-ring fittings, condenser, evaporator drain.", parts: [{icon:"💡",name:"UV Leak Detection Kit",sub:""},{icon:"📡",name:"Electronic Leak Detector",sub:""}] }
      }
    }
  },

  no_hold: {
    no: { name: "Trykket holder ikke etter service" },
    en: { name: "Charge not holding after service" },
    steps: [
      {
        txt_no: { q: "Ble systemet riktig vakuumert før påfylling? (minimum 30 minutter)", body: "Hvis vakuum ble hoppet over eller for kort, forblir fuktighet og luft i systemet. Fuktighet → syre → tetningene svikter → raskt trykkfall.", tip: "Vakuumer alltid minimum 30 min, 45-60 anbefalt. Sjekk at vakuumet holder 15 min." },
        txt_en: { q: "Was the system properly vacuumed before recharging? (minimum 30 minutes)", body: "If vacuum was skipped or too short, moisture and air remain. Moisture → acid → seals fail → rapid pressure loss.", tip: "Always vacuum minimum 30 min, 45-60 recommended. Check vacuum holds for 15 min." },
        ansYes: 'nh_2', ansNo: 'sol_no_hold_vacuum'
      },
      {
        id: 'nh_2',
        txt_no: { q: "Ble alle O-ringer byttet da systemet ble åpnet?", body: "Gjenbruk av O-ringer er den vanligste årsaken til lekkasjer etter service.", warn: "Bytt alltid ALLE O-ringer ved ALLE koblinger som ble åpnet." },
        txt_en: { q: "Were all O-rings replaced when the system was opened?", body: "Reusing O-rings is the most common cause of post-service leaks.", warn: "Always replace EVERY O-ring at EVERY fitting that was opened." },
        ansYes: 'sol_leak_after', ansNo: 'sol_oring_fix'
      }
    ],
    solutions: {
      sol_no_hold_vacuum: {
        no: { title: "Vakuum hoppet over / for kort", body: "Systemet må gjenvinnes, vakuumeres riktig (minimum 45 min), og fylles på igjen.", parts: [{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"⭕",name:"O-Ring Sett",sub:""},{icon:"⛽",name:"Kuldemedium",sub:""}] },
        en: { title: "Vacuum Was Skipped / Too Short", body: "System must be recovered, re-vacuumed properly (minimum 45 minutes), and recharged.", parts: [{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:""}] }
      },
      sol_leak_after: {
        no: { title: "Finn lekkasjen etter service", body: "Vakuum og O-ringer ble gjort riktig men trykket holder ikke. Det er en lekkasje som ble oversett. Bruk UV-lampe og elektronisk detektor.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"📡",name:"Elektronisk Lekkasjedetektor",sub:""},{icon:"⭕",name:"O-Ring Sett",sub:""}] },
        en: { title: "Find the Post-Service Leak", body: "Vacuum and O-rings done correctly but charge still not holding. There is a missed leak. Use UV lamp and electronic detector.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:""},{icon:"📡",name:"Electronic Leak Detector",sub:""},{icon:"⭕",name:"O-Ring Kit",sub:""}] }
      },
      sol_oring_fix: {
        no: { title: "O-ringer ble gjenbrukt — Service må gjøres om", body: "Gamle O-ringer gjenbrukt = garantert langsom lekkasje. Gjenvinne, åpne alle koblinger, bytt ALLE O-ringer, bytt tørkefilter, vakuumer 45+ min, fyll på.", parts: [{icon:"⭕",name:"O-Ring Sett (Full sett)",sub:""},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"⛽",name:"Kuldemedium",sub:""}] },
        en: { title: "O-Rings Were Reused — Must Redo Service", body: "Reused O-rings = guaranteed slow leak. Recover, open all fittings, replace ALL O-rings, replace drier, vacuum 45+ min, recharge.", parts: [{icon:"⭕",name:"O-Ring Kit (Full set)",sub:""},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"⛽",name:"Refrigerant",sub:""}] }
      }
    }
  },

  ac_no_on: {
    no: { name: "AC slår seg ikke på" },
    en: { name: "AC won't turn on at all" },
    steps: [
      {
        txt_no: { q: "Er AC-sikringen intakt i sikringsboksen?", body: "Sjekk begge sikringsbokser (under panseret og kupeen). En brent sikring er den raskeste og billigste reparasjonen.", tip: "Sjekk begge sikringsboksene — AC-kretser kan være i begge steder." },
        txt_en: { q: "Is the AC fuse intact in the fuse box?", body: "Check both fuse boxes (underhood and cabin). A blown fuse is the fastest and cheapest fix.", tip: "Check both fuse boxes — AC circuits can be in either location." },
        ansYes: 'ac_2', ansNo: 'sol_ac_fuse'
      },
      {
        id: 'ac_2',
        txt_no: { q: "Klikker AC-kompressorrelet når AC slås på?", body: "Med sikring OK, sjekk reléet. Bytt med identisk relé for å teste raskt.", tip: "De fleste relébokser har flere identiske reléer — bytt ett uten å kjøpe nytt først." },
        txt_en: { q: "Does the AC compressor relay click when AC is turned on?", body: "With fuse OK, check relay. Swap with identical relay to test quickly.", tip: "Most relay boxes have multiple identical relays — swap one to test without buying first." },
        ansYes: 'ac_3', ansNo: 'sol_ac_relay'
      },
      {
        id: 'ac_3',
        txt_no: { q: "Er det 12V ved kompressorkoblingskontakten med AC på?", body: "Relé klikker = reléet fungerer. Sjekk om spenning når kompressoren.\n\nIngen spenning: lav- eller høytrykksvakt blokkerer signalet.\n12V til stede men ingen innkobling: koblingsspole eller mekanisk feil.", tip: "Lavtrykksvakt kutter signalet når kuldemediet er for lavt." },
        txt_en: { q: "Is there 12V at the compressor clutch connector with AC on?", body: "Relay clicks = relay working. Check if voltage reaches compressor.\n\nNo voltage: low or high pressure switch blocking signal.\n12V present but no engagement: clutch coil or mechanical fault.", tip: "Low pressure switch cuts signal when refrigerant is too low." },
        ansYes: 'sol_clutch_coil', ansNo: 'sol_pressure_block'
      }
    ],
    solutions: {
      sol_ac_fuse: {
        no: { title: "Brent AC-sikring", body: "Bytt med korrekt ampere. Hvis ny brenner umiddelbart: kortslutning i koblingsspole (mål motstand — skal være 3-4Ω, 0Ω = kortsluttet).", parts: [{icon:"🔌",name:"AC Sikringssett",sub:""},{icon:"🔧",name:"Koblingsspole",sub:"Hvis sikring brenner umiddelbart"}] },
        en: { title: "Blown AC Fuse", body: "Replace with correct amperage. If new fuse blows immediately: short in clutch coil (measure resistance — should be 3-4Ω, 0Ω = shorted).", parts: [{icon:"🔌",name:"AC Fuse Kit",sub:""},{icon:"🔧",name:"Clutch Coil",sub:"If fuse blows immediately"}] }
      },
      sol_ac_relay: {
        no: { title: "Defekt AC-relé", body: "Bytt med identisk relé for å bekrefte. Hvis byttet relé heller ikke klikker, sjekk styresignalet fra BCM/ECU.", parts: [{icon:"🔌",name:"AC Relé",sub:""}] },
        en: { title: "Faulty AC Relay", body: "Swap with identical relay to confirm. If swapped relay also doesn't click, check control signal from BCM/ECU.", parts: [{icon:"🔌",name:"AC Relay",sub:""}] }
      },
      sol_clutch_coil: {
        no: { title: "Koblingsspole eller mekanisk feil", body: "12V når koblingen men kobler ikke inn. Sjekk spolmotstand (3-4Ω). Sjekk luftspalte (0,40-0,55mm).", parts: [{icon:"🔧",name:"Koblingsspole",sub:"Bytt hvis motstand er 0Ω"},{icon:"📏",name:"Koblings-shim sett",sub:""}] },
        en: { title: "Clutch Coil or Mechanical Fault", body: "12V reaching clutch but not engaging. Check coil resistance (3-4Ω). Check air gap (0.40-0.55mm).", parts: [{icon:"🔧",name:"Clutch Coil",sub:"Replace if resistance 0Ω"},{icon:"📏",name:"Clutch Shim Set",sub:""}] }
      },
      sol_pressure_block: {
        no: { title: "Trykkbryter blokkerer signalet", body: "Ingen spenning ved kobling = trykkbryter blokkerer.\n\nLavtrykksvakt: kutter signal ved lite gass.\nHøytrykksvakt: kutter ved for høyt trykk.\n\nTest: kortslutt bryteren kort — hvis kompressoren kobler inn, bytt den bryteren.", parts: [{icon:"🎛️",name:"Lavtrykksvakt",sub:""},{icon:"🎛️",name:"Høytrykksvakt",sub:""}] },
        en: { title: "Pressure Switch Blocking Signal", body: "No voltage at clutch = pressure switch blocking.\n\nLow pressure switch: cuts signal when refrigerant low.\nHigh pressure switch: cuts when pressure too high.\n\nTest: briefly jump the switch — if compressor engages, replace that switch.", parts: [{icon:"🎛️",name:"Low Pressure Switch",sub:""},{icon:"🎛️",name:"High Pressure Switch",sub:""}] }
      }
    }
  },

  // Direct solutions (no step tree)
  pressure_switch: {
    no: { name: "Trykkvakt bryter ut" },
    en: { name: "Pressure switch cutting out" },
    steps: [],
    directSolution: {
      no: { title: "Trykkvaktdiagnose", body: "LAVTRYKKSVAKT (slår av når trykket er for lavt):\n• Utløses når lavside synker under ~1,8 bar\n• Vanligste årsak: lavt kuldemedium\n• Sjekk hviletrykk først (~5 bar begge sider)\n• Hvis gassnivå OK = bryteren selv er defekt\n\nHØYTRYKKSVAKT (slår av når trykket er for høyt):\n• Utløses når høyside overstiger ~28 bar\n• Kondensatorviftefeil, blokkert kondensator, overfylling, luft i systemet\n• Sjekk kondensatorviften først\n\nTEST: Kortslutt bryteren kort — hvis systemet fungerer, bytt den.", parts: [{icon:"🎛️",name:"Lavtrykksvakt",sub:""},{icon:"🎛️",name:"Høytrykksvakt",sub:""},{icon:"⛽",name:"Kuldemedium",sub:"Sjekk gassnivå"}] },
      en: { title: "Pressure Switch Diagnosis", body: "LOW PRESSURE SWITCH (cuts out when pressure too low):\n• Triggers when low side drops below ~1.8 bar\n• Most common cause: low refrigerant\n• Check resting pressure first (~5 bar both sides)\n• If gas level OK = switch itself is faulty\n\nHIGH PRESSURE SWITCH (cuts out when pressure too high):\n• Triggers when high side exceeds ~28 bar\n• Condenser fan failure, blocked condenser, overcharge, air in system\n• Check condenser fan first\n\nTEST: Briefly jump the switch — if system works, replace that switch.", parts: [{icon:"🎛️",name:"Low Pressure Switch",sub:""},{icon:"🎛️",name:"High Pressure Switch",sub:""},{icon:"⛽",name:"Refrigerant",sub:"Check gas level"}] }
    }
  },

  condenser_fan: {
    no: { name: "Kondensatorviften fungerer ikke" },
    en: { name: "Condenser fan not working" },
    steps: [
      {
        txt_no: { q: "Er det spenning (12V) ved viftemotorkoblingen med AC på?", body: "12V til stede men vifte spinner ikke → viftemotoren er defekt.\nIngen spenning → sikring, relé eller styresignalproblem.", tip: "Viftemotor motstand skal være 1-3Ω." },
        txt_en: { q: "Is there voltage (12V) at the fan motor connector with AC on?", body: "12V present but fan not spinning → fan motor is dead.\nNo voltage → fuse, relay, or control signal problem.", tip: "Fan motor resistance should be 1-3Ω." },
        ansYes: 'sol_fan_motor', ansNo: 'sol_fan_elec'
      }
    ],
    solutions: {
      sol_fan_motor: {
        no: { title: "Kondensatorviftemotor defekt", body: "Spenning til stede men motor går ikke = motor defekt. Sjekk motstand (1-3Ω). Bytt viftemotor.", parts: [{icon:"🌀",name:"Kondensatorviftemotor",sub:"Sjekk motstand 1-3Ω"}] },
        en: { title: "Condenser Fan Motor Dead", body: "Voltage present but motor not running = motor failed. Check resistance (1-3Ω). Replace fan motor.", parts: [{icon:"🌀",name:"Condenser Fan Motor",sub:"Check resistance 1-3Ω"}] }
      },
      sol_fan_elec: {
        no: { title: "Ingen spenning til vifte — Elektrisk feil", body: "1. Sjekk kondensatorviftesikring\n2. Sjekk vifterelé (bytt med identisk)\n3. Sjekk viftestyremodul hvis relé er OK", parts: [{icon:"🔌",name:"Kondensatorvifte Sikring + Relé",sub:""}] },
        en: { title: "No Voltage to Fan — Electrical Fault", body: "1. Check condenser fan fuse\n2. Check fan relay (swap with identical)\n3. Check fan control module if relay is OK", parts: [{icon:"🔌",name:"Condenser Fan Fuse + Relay",sub:""}] }
      }
    }
  },

  thermistor: {
    no: { name: "Temperaturføler / termistorfeil" },
    en: { name: "Thermistor / sensor fault" },
    steps: [],
    directSolution: {
      no: { title: "Termistor / Temperatursenorfeil", body: "Fordampertermistoren måler fordampertemperatur og forteller systemet når kompressoren skal sykles av og på.\n\nSYMPTOMER:\n• Kompressoren slår aldri av → fordamperen islegger seg\n• Kompressoren slår aldri på → ingen kjøling\n• AC kjøler til feil temperatur\n• Uregelmessig kompressorsynkling\n\nDIAGNOSE: Skann med OBD/CAN — temperatursensorverdier utenfor rekkevidde.\n\nLØSNING: Bytt fordampertermostat/temperaturføler. Rimelig del, vanligvis tilgjengelig uten dashborddemontasje.", parts: [{icon:"🌡️",name:"Fordampertermostat / Termistor",sub:""},{icon:"🔍",name:"Diagnostisk skanner OBD/CAN",sub:""}] },
      en: { title: "Thermistor / Temperature Sensor Fault", body: "The evaporator thermistor measures evaporator temperature and tells the system when to cycle the compressor.\n\nSYMPTOMS:\n• Compressor never turns off → evaporator ices up\n• Compressor never turns on → no cooling\n• AC cools to wrong temperature\n• Erratic compressor cycling\n\nDIAGNOSIS: Scan with OBD/CAN — temperature sensor values out of range.\n\nSOLUTION: Replace evaporator thermistor/temperature sensor. Inexpensive, usually accessible without dashboard removal.", parts: [{icon:"🌡️",name:"Evaporator Thermostat / Thermistor",sub:""},{icon:"🔍",name:"OBD/CAN Diagnostic Scanner",sub:""}] }
    }
  },

  mould_smell: {
    no: { name: "Muggen / mugglukt fra ventiler" },
    en: { name: "Musty / mould smell from vents" },
    steps: [
      {
        txt_no: { q: "Når ble kupeluftefilteret sist byttet?", body: "Et blokkert eller gammelt kupefilter fanger fuktighet og blir et arnested for mugg. Lukten er sterkest når AC først slår seg på.", tip: "Bytt kupefilter hvert 15 000-20 000 km. I Norge: minst en gang i året." },
        txt_en: { q: "When was the cabin air filter last replaced?", body: "A blocked or old cabin filter traps moisture and becomes a breeding ground for mould. Smell is strongest when AC first turns on.", tip: "Replace cabin filter every 15,000-20,000 km. In Norway: at least annually." },
        ansYes: 'sol_evap_mould', ansNo: 'sol_cabin_filter'
      }
    ],
    solutions: {
      sol_cabin_filter: {
        no: { title: "Bytt kupefilter + fordamperrengjøring", body: "Bytt kupeluftefilteret — dette løser ofte lukten alene. For vedvarende muglukt: rengjør fordamperkjernen med antibakteriell skumrenser gjennom luftinntaket.", parts: [{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt først"},{icon:"🧴",name:"AC Fordamperrenser Spray",sub:"Antibakteriell skum"}] },
        en: { title: "Replace Cabin Filter + Evaporator Clean", body: "Replace the cabin air filter — this alone often solves the smell. For persistent mould smell: clean evaporator core with antibacterial foam cleaner through the air intake.", parts: [{icon:"🔍",name:"Cabin Air Filter",sub:"Replace first"},{icon:"🧴",name:"AC Evaporator Cleaner Spray",sub:"Antibacterial foam"}] }
      },
      sol_evap_mould: {
        no: { title: "Fordamperkjernmugg — Dyp rengjøring", body: "Fordamperkjernen er muggen. Bruk profesjonell fordamperrenser. Forebygg gjentakelse: kjør viften på varme de siste minuttene av hver kjøretur.", parts: [{icon:"🧴",name:"Profesjonell AC Fordamperrenser",sub:""},{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt samtidig"}] },
        en: { title: "Evaporator Core Mould — Deep Clean", body: "Evaporator core is mouldy. Use professional evaporator cleaner. Prevent recurrence: run fan on heat for last few minutes of each journey.", parts: [{icon:"🧴",name:"Professional AC Evaporator Cleaner",sub:""},{icon:"🔍",name:"Cabin Air Filter",sub:"Replace at same time"}] }
      }
    }
  },

  burn_smell: {
    no: { name: "Brennende lukt fra AC" },
    en: { name: "Burning smell from AC" },
    steps: [
      {
        txt_no: { q: "Er lukten sterkest ved oppstart og avtar etter noen minutter?", body: "Brennende lukt som avtar = støv eller rusk som brenner av (vanlig om våren etter vinteren).\n\nVedvarende brennende lukt = elektrisk feil. Slutt å bruke systemet umiddelbart.", warn: "En vedvarende brennende lukt er en brannrisiko. Slutt å bruke systemet." },
        txt_en: { q: "Is the smell strongest at startup and fades after a few minutes?", body: "Burning smell that fades = dust or debris burning off (common in spring after winter).\n\nPersistent burning smell = electrical fault. Stop using the system immediately.", warn: "A persistent burning smell is a fire risk. Stop using the system." },
        ansYes: 'sol_burn_dust', ansNo: 'sol_burn_elec'
      }
    ],
    solutions: {
      sol_burn_dust: {
        no: { title: "Støv som brenner av — Normalt etter inaktivitet", body: "Vanlig om våren. Støv samler seg på varmeapparatkjernen og fordamperen om vinteren. Ufarlig og løser seg innen minutter.", parts: [{icon:"🔍",name:"Kupeluftfilter",sub:"Bytt — bidrar til støvoppbygging"}] },
        en: { title: "Dust Burning Off — Normal After Inactivity", body: "Common in spring. Dust accumulates on heater core and evaporator during winter. Usually harmless and resolves within minutes.", parts: [{icon:"🔍",name:"Cabin Air Filter",sub:"Replace — contributes to dust buildup"}] }
      },
      sol_burn_elec: {
        no: { title: "Vedvarende brennende lukt — Elektrisk feil", body: "Mulige årsaker: blåsermotor trekker for mye strøm (slitte leier), blåsermotormotstand overopphetes, ledninger som gnisser.\n\nSlutt å bruke systemet. Inspiser blåsermotor og motstandspakke.", parts: [{icon:"💨",name:"Blåsermotor",sub:"Slitte leier"},{icon:"💨",name:"Blåsermotormotstandspakke",sub:"Overoppheting"}] },
        en: { title: "Persistent Burning Smell — Electrical Fault", body: "Possible causes: blower motor drawing too much current (worn bearings), blower resistor overheating, wiring chafing.\n\nStop using the system. Inspect blower motor and resistor pack.", parts: [{icon:"💨",name:"Blower Motor",sub:"Worn bearings"},{icon:"💨",name:"Blower Motor Resistor Pack",sub:"Overheating"}] }
      }
    }
  },

  chemical_smell: {
    no: { name: "Kjemisk / søt lukt" },
    en: { name: "Chemical / sweet smell" },
    steps: [
      {
        txt_no: { q: "Er den søte kjemiske lukten spesifikt til stede når AC er i gang?", body: "Søt kjemisk lukt fra ventilene:\n\n1. KULDEMEDIUM som lekker inn via fordamperrevne\n2. KJØLEVÆSKE fra varmeradiator (søt lukt + vått teppe + kjølevæsketap)", warn: "Kuldemedium i kupeen er et helseproblem — ventiler kjøretøyet og få det reparert." },
        txt_en: { q: "Is the sweet chemical smell present specifically when AC is running?", body: "Sweet chemical smell from vents:\n\n1. REFRIGERANT leaking in via evaporator crack\n2. COOLANT from heater matrix (sweet smell + wet carpet + coolant loss)", warn: "Refrigerant in the cabin is a health concern — ventilate and get it repaired." },
        ansYes: 'sol_ref_cabin', ansNo: 'sol_coolant'
      }
    ],
    solutions: {
      sol_ref_cabin: {
        no: { title: "Kuldemedium lekker inn i kupeen", body: "Fordamperkjernen har en sprekk. Sjekk systemtrykk — hvis lavt, bekrefter lekkasje.\n\nFordamperutskifting er en større jobb (krever dashborddemontasje på de fleste biler). Bytt alltid tørkefilter og alle O-ringer samtidig.", parts: [{icon:"❄️",name:"Fordamperkjerne",sub:"Større jobb"},{icon:"🫙",name:"Tørkefilter",sub:""},{icon:"⭕",name:"O-Ring Sett",sub:""}] },
        en: { title: "Refrigerant Leaking Into Cabin", body: "Evaporator core has a crack. Check system pressure — if low, confirms leak.\n\nEvaporator replacement is a major job (requires dashboard removal on most vehicles). Always replace receiver-drier and all O-rings at same time.", parts: [{icon:"❄️",name:"Evaporator Core",sub:"Major job"},{icon:"🫙",name:"Receiver-Drier",sub:""},{icon:"⭕",name:"O-Ring Kit",sub:""}] }
      },
      sol_coolant: {
        no: { title: "Varmeradiator / Kjølevæskelekkasje", body: "Søt lukt uten AC = varmeradiatorlekkasje. Tegn: vått teppe, tåkete frontrute innenfra, kjølevæskenivå synker.", parts: [{icon:"🔧",name:"Varmeradiator",sub:"Krever dashborddemontasje"}] },
        en: { title: "Heater Matrix / Coolant Leak", body: "Sweet smell without AC = heater matrix leak. Signs: wet carpet, fogging windscreen from inside, coolant level dropping.", parts: [{icon:"🔧",name:"Heater Matrix",sub:"Requires dashboard removal"}] }
      }
    }
  },

  no_heat: {
    no: { name: "Ingen varme i kupeen" },
    en: { name: "No heat in cabin" },
    steps: [
      {
        txt_no: { q: "Er motoren fullt oppvarmet? (temperaturmåler på normalt nivå)", body: "Ingen varme er bare relevant når motoren er varm.\n\nMotor varmer aldri opp → termostat sitter fast åpen\nMotor varm men ingen varme → varmeradiator eller blandeventilproblem", tip: "Sjekk at temperaturmåleren når normal posisjon." },
        txt_en: { q: "Is the engine fully warmed up? (temperature gauge at normal level)", body: "No heat is only relevant once engine is at normal operating temperature.\n\nEngine never warms up → thermostat stuck open\nEngine warm but no heat → heater matrix or blend door problem", tip: "Check that temperature gauge reaches normal position." },
        ansYes: 'nh_2', ansNo: 'sol_thermostat'
      },
      {
        id: 'nh_2',
        txt_no: { q: "Er varmeradiatorslangen som går inn i brannmuren varm å ta på?", body: "Med varm motor: kjenn på varmeradiatorslangen. Den skal være svært varm. Kald/lunken = kjølevæske når ikke matrixen.\n\nÅrsaker: blokkert varmeradiatormatrix, lukket varmeventil, luftlomme.", tip: "Begge varmeradiatorslangene skal være varme." },
        txt_en: { q: "Is the heater hose going into the heater matrix hot to the touch?", body: "With engine hot: feel the heater hose into the firewall. Should be very hot. Cold/lukewarm = hot coolant not reaching the matrix.\n\nCauses: blocked heater matrix, closed heater valve, air lock.", tip: "Both heater hoses should be hot if coolant is flowing correctly." },
        ansYes: 'sol_blend_heat', ansNo: 'sol_heater_flow'
      }
    ],
    solutions: {
      sol_thermostat: {
        no: { title: "Motortermostat sitter fast åpen", body: "Motor når ikke driftstemperatur. Kjølevæske sirkulerer kontinuerlig og blir aldri varm nok. Bytt termostaten.", parts: [{icon:"🌡️",name:"Kjølethermostat",sub:""}] },
        en: { title: "Engine Thermostat Stuck Open", body: "Engine not reaching operating temperature. Coolant continuously circulates and never gets hot enough. Replace the thermostat.", parts: [{icon:"🌡️",name:"Engine Thermostat",sub:""}] }
      },
      sol_blend_heat: {
        no: { title: "Blandeventil / Temperaturaktuatorfeil", body: "Varm kjølevæske når matrixen (slangene er varme) men varme kommer ikke inn. Blandeventilen sitter fast på den kalde siden.\n\nVanlig symptom: klikkelyd bak dashbordet.", parts: [{icon:"🚪",name:"Blandeventilaktuatormotor",sub:"Modellspesifikk"}] },
        en: { title: "Blend Door / Temperature Actuator Fault", body: "Hot coolant reaching matrix (hoses are hot) but heat not coming in. Blend door stuck on cold side.\n\nCommon symptom: clicking noise behind dashboard.", parts: [{icon:"🚪",name:"Blend Door Actuator Motor",sub:"Model specific"}] }
      },
      sol_heater_flow: {
        no: { title: "Ingen varm kjølevæskestrøm til varmeradiatormatrix", body: "Varmeradiatorslange er kald. Mulige årsaker:\n1. Varmeradiatormatrix blokkert (skyll eller bytt)\n2. Varmeventil lukket eller defekt\n3. Luftlomme i kjølesystem\n4. Lavt kjølevæskenivå", parts: [{icon:"🔧",name:"Varmeradiator",sub:"Skyll eller bytt"}] },
        en: { title: "No Hot Coolant Flow to Heater Matrix", body: "Heater hose is cold. Possible causes:\n1. Heater matrix blocked (flush or replace)\n2. Heater control valve closed or faulty\n3. Air lock in cooling system\n4. Low coolant level", parts: [{icon:"🔧",name:"Heater Matrix",sub:"Flush or replace"}] }
      }
    }
  },

  mixed_temp: {
    no: { name: "Blandet / feil temperatur" },
    en: { name: "Mixed / wrong temperature output" },
    steps: [],
    directSolution: {
      no: { title: "Temperaturkontroll fungerer ikke riktig", body: "Kan ikke få riktig temperatur — AC og varme konkurrerer, eller temperaturen forblir den samme.\n\nVanligste årsaker:\n1. BLANDEVENTILAKTUATOR — Motoren som styrer temperaturblandingsdøren. Lytt etter klikking bak dashbordet.\n2. TEMPERATURFØLER — Feil avlesninger → klimakontrollen overkorrekterer.\n3. KLIMAKONTROLLENHET — Skann med OBD for feilkoder.\n4. RESIRKULERINGSKLAPP — Vanskelig temperaturkontroll i fuktige forhold.", parts: [{icon:"🚪",name:"Blandeventilaktuatormotor",sub:"Vanligste årsak"},{icon:"🌡️",name:"Kupé temperaturføler",sub:""},{icon:"🔍",name:"OBD/CAN Scanner",sub:""}] },
      en: { title: "Temperature Control Not Working Correctly", body: "Cannot get the right temperature — AC and heat seem to fight, or temperature stays the same.\n\nMost common causes:\n1. BLEND DOOR ACTUATOR — Motor controlling temperature mixing door. Listen for clicking behind dashboard.\n2. TEMPERATURE SENSOR — Wrong readings → climate control overcorrects.\n3. CLIMATE CONTROL UNIT — Scan with OBD for fault codes.\n4. RECIRCULATION FLAP — Hard to control temperature in humid conditions.", parts: [{icon:"🚪",name:"Blend Door Actuator Motor",sub:"Most common cause"},{icon:"🌡️",name:"Cabin Temperature Sensor",sub:""},{icon:"🔍",name:"OBD/CAN Scanner",sub:""}] }
    }
  },

  blend_door: {
    no: { name: "Blandeventil beveger seg ikke" },
    en: { name: "Blend door not moving" },
    steps: [],
    directSolution: {
      no: { title: "Blandeventilaktuator — Diagnose og bytte", body: "Blandeventilaktuatoren er en liten elektrisk motor bak dashbordet.\n\nSYMPTOMER:\n• Klikke- eller slepende lyd fra bak dashbordet\n• Temperatur fast (alltid varm eller alltid kald)\n• Temperatur endres sakte eller ikke\n\nDIAGNOSE:\n1. Lytt etter klikking ved temperaturendring\n2. Skann med OBD — aktuatorposisjonfeil er ofte lagret\n3. Noen biler: aktuatorkalibreringsprosedyre tilgjengelig\n\nUTSKIFTING: Vanligvis tilgjengelig fra under dashbordet uten full demontering.", parts: [{icon:"🚪",name:"Blandeventilaktuatormotor",sub:"Modellspesifikk"}] },
      en: { title: "Blend Door Actuator — Diagnosis and Replacement", body: "Blend door actuator is a small electric motor behind the dashboard.\n\nSYMPTOMS:\n• Clicking or grinding noise from behind dashboard\n• Temperature stuck (always hot or always cold)\n• Temperature changes slowly or not at all\n\nDIAGNOSIS:\n1. Listen for clicking when changing temperature\n2. Scan with OBD — actuator position errors often stored\n3. Some vehicles: actuator recalibration procedure available\n\nREPLACEMENT: Usually accessible from under dashboard without full removal.", parts: [{icon:"🚪",name:"Blend Door Actuator Motor",sub:"Model specific"}] }
    }
  },

  how_recharge: {
    no: { name: "Hvordan fylle på systemet riktig" },
    en: { name: "How to recharge correctly" },
    steps: [
      {
        txt_no: { q: "Har lekkasjen blitt funnet og reparert?", body: "Kritisk spørsmål. Hvis du fyller på et system med en lekkasje, vil kjølemiddelet slippe ut igjen innen dager, uker eller måneder.", warn: "ALDRI hopp over lekkasjesjekken." },
        txt_en: { q: "Has the leak been found and repaired?", body: "Critical question. If you recharge a system with a leak, refrigerant will escape again within days, weeks or months.", warn: "NEVER skip the leak check." },
        ansYes: 'sol_recharge_proc', ansNo: 'sol_find_first'
      }
    ],
    solutions: {
      sol_recharge_proc: {
        no: { title: "Korrekt påfyllingsprosedyre — Steg for steg", body: "1. IDENTIFISER kjølemiddeltype fra etikett under panseret (R134a eller R1234yf)\n2. GJENVINNE gjenværende kjølemiddel (ulovlig å slippe til atmosfæren)\n3. BYTT tørkefilter (obligatorisk)\n4. BYTT alle O-ringer ved forstyrrede koblinger\n5. VAKUUM — trekk til 500 mikron eller bedre, hold 30 min minimum (45-60 anbefalt)\n6. FYLL PÅ — til vekten på etiketten under panseret. Gjett ikke.\n7. VERIFISER — kjør AC 10 min og sjekk trykk (Lav: 1,5-3 bar, Høy: 12-18 bar)", parts: [{icon:"🫙",name:"Tørkefilter",sub:"Obligatorisk"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Kjølemiddel",sub:"R134a eller R1234yf"}] },
        en: { title: "Correct Recharge Procedure — Step by Step", body: "1. IDENTIFY refrigerant type from underhood label (R134a or R1234yf)\n2. RECOVER any remaining refrigerant (illegal to vent to atmosphere)\n3. REPLACE receiver-drier (mandatory)\n4. REPLACE all O-rings at any disturbed fitting\n5. VACUUM — to 500 microns or better, hold 30 min minimum (45-60 recommended)\n6. RECHARGE — to weight specified on underhood label. Do not guess.\n7. VERIFY — run AC 10 min and check pressures (Low: 1.5-3 bar, High: 12-18 bar)", parts: [{icon:"🫙",name:"Receiver-Drier",sub:"Mandatory"},{icon:"⭕",name:"O-Ring Kit",sub:""},{icon:"⛽",name:"Refrigerant",sub:"R134a or R1234yf"}] }
      },
      sol_find_first: {
        no: { title: "Finn og reparer lekkasjen FØR påfylling", body: "Ikke fortsett med påfylling. Bruk UV-lampe, elektronisk detektor eller nitrogentrykktest for å lokalisere lekkasjen. Reparer, fyll deretter på etter full prosedyre.", parts: [{icon:"🔍",name:"UV Lekkasjedeteksjonssett",sub:""},{icon:"📡",name:"Elektronisk Lekkasjedetektor",sub:""}] },
        en: { title: "Find and Fix the Leak BEFORE Recharging", body: "Do not proceed with recharging. Use UV lamp, electronic detector or nitrogen pressure test to locate leak. Fix it, then follow full recharge procedure.", parts: [{icon:"🔍",name:"UV Leak Detection Kit",sub:""},{icon:"📡",name:"Electronic Leak Detector",sub:""}] }
      }
    }
  },

  which_gas: {
    no: { name: "Hvilket kjølemiddel bruker bilen?" },
    en: { name: "Which refrigerant does this car use?" },
    steps: [],
    directSolution: {
      no: { title: "R134a vs R1234yf — Hvordan identifisere", body: "REGEL 1: Sjekk alltid etiketten under panseret. Nær AC-servicepunktene er en klistrelapp med nøyaktig type og mengde i gram.\n\nREGEL 2: Forskjellige servicepunktstørrelser. R134a og R1234yf har inkompatible koblinger — manometersettet kan ikke kobles til feil type.\n\nGENERELL GUIDE:\n• Biler før 2015: R134a\n• 2015-2016: overgangsperiode — sjekk etikett\n• 2017+: R1234yf (obligatorisk i EU)\n\nNorge: VW Group byttet fra ca. 2013-2014. Toyota/Volvo ca. 2015-2017.", parts: [{icon:"⛽",name:"R134a Kjølemiddel",sub:"Biler før 2015"},{icon:"⛽",name:"R1234yf Kjølemiddel",sub:"Biler 2017+"}] },
      en: { title: "R134a vs R1234yf — How to Identify", body: "RULE 1: Always check the underhood label. Near the AC service ports is a sticker with exact type and quantity in grams.\n\nRULE 2: Different service port sizes. R134a and R1234yf have incompatible fittings — your gauge set cannot connect to the wrong type.\n\nGENERAL GUIDE:\n• Pre-2015 vehicles: R134a\n• 2015-2016: transition period — check label\n• 2017+: R1234yf (mandatory in EU)\n\nNorway: VW Group switched from ~2013-2014. Toyota/Volvo ~2015-2017.", parts: [{icon:"⛽",name:"R134a Refrigerant",sub:"Pre-2015 vehicles"},{icon:"⛽",name:"R1234yf Refrigerant",sub:"2017+ vehicles"}] }
    }
  },

  service_interval: {
    no: { name: "Serviceintervaller & byttetidspunkt" },
    en: { name: "Service intervals & when to replace" },
    steps: [],
    directSolution: {
      no: { title: "AC Serviceintervaller — Komplett veiledning", body: "KUPELUFTFILTER: Hver 15 000-20 000 km eller årlig. Oftere i Norge (støvete grusveger, høstløv).\n\nFULL AC-GASSING: Hvert 2-3 år. Systemer mister ca. 10-15% per år naturlig.\n\nTØRKEFILTER: Hver gang systemet åpnes. Ikke forhandlingsbart. Tørkemiddelet mettes ved lufteksponering. Fuktighet = syre = ødelagt kompressor.\n\nO-RINGER: Hver gang en kobling åpnes. Gjenbruk = vanligste årsak til lekkasjer etter service.\n\nKOMPRESSOROLJE: Fyll på ved tørkefilterbytte eller kompressordemontasje.", parts: [{icon:"🔍",name:"Kupeluftfilter",sub:"Anbefalt årlig bytte"},{icon:"🫙",name:"Tørkefilter",sub:"Hver gang systemet åpnes"},{icon:"⭕",name:"O-Ring Kit",sub:"Hver gang kobling åpnes"},{icon:"⛽",name:"Kjølemiddel",sub:"Full gassing hvert 2-3 år"}] },
      en: { title: "AC Service Intervals — Complete Guide", body: "CABIN AIR FILTER: Every 15,000-20,000 km or annually. More often in Norway (dusty roads, autumn leaves).\n\nFULL AC REGAS: Every 2-3 years. Systems lose ~10-15% charge per year naturally.\n\nRECEIVER-DRIER: Every time system is opened. Non-negotiable. Desiccant saturates when exposed to air. Moisture = acid = destroyed compressor.\n\nO-RINGS: Every time any fitting is opened. Reusing = most common cause of post-service leaks.\n\nCOMPRESSOR OIL: Top up when receiver-drier is replaced or compressor is removed.", parts: [{icon:"🔍",name:"Cabin Air Filter",sub:"Annual replacement"},{icon:"🫙",name:"Receiver-Drier",sub:"Every time system is opened"},{icon:"⭕",name:"O-Ring Kit",sub:"Every time fitting is opened"},{icon:"⛽",name:"Refrigerant",sub:"Full regas every 2-3 years"}] }
    }
  }

};
