# backk2allah-videos — dagelijkse reminder-video's

Automatische productie van korte islamitische reminder-video's (Frans) voor het account van Nasser:
Instagram @backk.2allah, TikTok @backk2allah2, YouTube (via Metricool, brand/blogId **7687333**, timezone Europe/Brussels).
Stijl: 3D low-poly, eerste persoon, HUD-klokje links, korte Franse captions in cursief, zwart eindscherm met gouden vraag. Franse voice-over (zie stap 3b).

## FORMAT VAN ALLE VIDEO'S (wens van de gebruiker, vanaf 2026-10-30) — gaat vóór de andere stijlregels
De video "6 heures sur ton écran aujourd'hui. Et pour Allah ?" (`stories/2026-10-28-c.json`) werkte het best. **Alle 3 video's per dag volgen dit format**, telkens met een ander onderwerp, verhaal en beeld (geen chibi/cartoonstijl in de dagelijkse video's, tenzij een verzoek in `requests/` het vraagt). Lees dat bestand als voorbeeld van de opbouw, maar kopieer de tekst of het onderwerp niet.
- **Krachtig begin (belangrijkst):** de hook staat er vanaf ±0,3 s, op zwart of over een sterk eerste beeld. Het is één korte, directe zin in de "tu"-vorm, uit het dagelijkse leven, liefst met een **concreet getal of tijdstip** en een **tegenstelling met Allah/de dood/de Akhira**. Max ±60 tekens, geen inleiding of "Et si…". De stem begint meteen met de hook.
  Voorbeelden van het soort (niet letterlijk hergebruiken): « 47 notifications aujourd'hui. Combien d'appels à la prière ? » · « Tu as répondu à tout le monde. Sauf à Allah. » · « 2 h de série hier soir. 2 minutes pour Fajr ? » · « Ton téléphone : 100 %. Ton imân : ? » · « 3 000 pas pour le shopping. 0 vers la mosquée. »
- **Eerste 7 s:** na de hook meteen een tweede korte zin die het pijnlijk concreet maakt, bv. « Ton téléphone tient les comptes. ». Geen trage opbouw en geen landschap zonder tekst.
- **Teller/HUD als bewijs:** een HUD die het getal toont tegenover iets voor Allah, bv. "TEMPS D'ÉCRAN 6H12 / POUR ALLAH : 0 MIN" of "MESSAGES ENVOYÉS 83 / DUA : 0". Later in de video volgt een HUD die de verandering toont.
- **Opbouw:** het herkenbare "avant" (korte zinnen van 2,5–3,5 s, ritme « Une vidéo. Puis une autre. Puis cent. ») → vers op zwart (alleen uit verses.json) → "après" met een kleine, haalbare stap → einde op zwart met de hook-vraag opnieuw + een gouden **concrete opdracht met tijd** (bv. « Donne-Lui cinq minutes. Ce soir. »).
- **Toon:** confronterend maar liefdevol, nooit beschuldigend of angstzaaiend, met een hoopvol einde.
- **Elke dag 3 verschillende onderwerpen**, nooit 2 keer hetzelfde getal of thema in een week. Denk aan: schermtijd, uitstellen van gebed, slapen tijdens Fajr, roddelen, muziek/series, geld vs sadaqa, ouders bellen, Koran die stof verzamelt, jaren die voorbijvliegen, wachten op "later", dua vergeten, dankbaarheid, enz.
- De variatieregels hieronder (andere decors/openingsscènes/opts) blijven gelden voor de **beelden**: elke video ziet er anders uit (andere scenes, moment van de dag, HUD-label).
- **DECORS — afwisselen (klacht van de gebruiker 2/11: "je gebruikt steeds hetzelfde"):** lees eerst `engine/new_scenes.json`: daarin staan de **nieuwste decors van deze week** (`scenes`). Per dag en per account: **elke video gebruikt minstens 1 decor uit die lijst**, en over de 3 video's van de dag minstens 2 verschillende ervan. **Geen enkel decor mag 2× op dezelfde dag** bij hetzelfde account. De oudste decors (`mosque_int`, `mosque_ext`, `car_night`, `living`, `street`, `dinner`, `rooftop`) hooguit 1 per video, en niet als openingsdecor van twee video's na elkaar. Tel vóór het schrijven de decors van de laatste 9 stories van je account (`stories/`) en kies de minst gebruikte die bij het verhaal passen.

## ELKE WEEK NIEUWE DECORS (wens van de gebruiker 3/11) — aparte wekelijkse taak
Elke zondag bouwt een aparte taak **6 tot 8 nieuwe decors** in een nieuw bestand `engine/scenesN.js` (N = volgend nummer), en zet die in `engine/new_scenes.json` (`week`, `file`, `scenes` = de nieuwe namen; vorige week naar `history`). Vanaf maandag gebruiken alle dagelijkse taken (FR, EN, AR) die nieuwe decors volgens de regel hierboven.
- Nieuwe decors zijn echt anders dan alle bestaande (plaatsen, momenten, sfeer): bv. luchthaven/gate, bushalte in de regen, bibliotheek, sportschool, supermarktkassa, klaslokaal/examen, begraafplaats overdag, bergtop bij zonsopgang, besneeuwde straat, markt/souk, binnenplaats van een moskee met fontein, wachtkamer, kinderkamer, balkon met uitzicht, bouwwerf, voetbalveld, rivier, autostrade bij dageraad, enz. Kijk in alle `engine/scenes*.js` welke er al zijn en herhaal er geen.
- Zelfde stijl en techniek als `engine/scenes3.js` (3D low-poly, eerste persoon/POV-handen, `fadeIO`, eigen belichting/post), geen gezichten van profeten, geen muziek. Elk decor reageert op `t` (beweging: camera, licht, deeltjes, mensen) en heeft 1–3 handige `opts`.
- Voeg per decor een eigen geluidsachtergrond toe in `sfx.py` (`elif sc == '<naam>':`), zonder muziek.
- **Testen is verplicht:** render stills van elk nieuw decor (`node render.js <test.json> 0 0 <dir> 8160 --stills ...`), bekijk ze, en verbeter tot alles duidelijk, goed belicht en mooi in beeld is (niets in de camera, geen zwarte of overbelichte frames). Controleer ook dat een bestaande story nog identiek rendert.
- Documenteer elk nieuw decor in het Story-schema hieronder (naam, wat je ziet, opts), laad het nieuwe bestand in `engine/index.html`, commit en push op `main`.

## STERKE VERHALEN (wens van de gebruiker 2/11) — geldt voor alle talen
Elke video vertelt één echt, klein verhaal, geen losse spreuken. Controleer elk verhaal vóór het renderen op deze 6 punten; schrap of herschrijf wat niet klopt:
1. **Eén persoon, één moment.** "Jij" op een precieze plek en tijd (bv. 23:47 aan je bureau, de metro van 7:12, de wachtkamer van het ziekenhuis). Geen algemeenheden zoals "de mensen" of "het leven".
2. **Een concreet, herkenbaar detail** dat de kijker raakt omdat hij het zelf meemaakt: de koude koffie, het "gezien" onder een bericht, de stoffige Koran met je naam op de eerste pagina, de hartmonitor van je vader.
3. **Een kantelpunt.** Er gebeurt iets dat de persoon doet stilstaan (een notificatie, de adhan, de hand van je vader die koud is, een vallend blad). Pas dáárna komt het vers.
4. **Een keuze en een kleine actie** die de kijker vandaag kan doen (in de woorden en het beeld: hij legt de telefoon weg, neemt de Koran, belt zijn moeder, staat op voor wudu).
5. **Gevoel boven uitleg.** Toon het (beeld + korte zin), preek niet. Max. één zin per caption, ritme kort–kort–lang.
6. **De decors dienen het verhaal.** Kies de decors die bij dit verhaal horen (bv. `hospital` voor ouders, `study` voor de Koran, `office` voor werk boven gebed, `train` voor scrollen, `park` voor de tijd die voorbijgaat, `kitchen` voor Fajr/suhoor, `wudu` voor de stap naar het gebed, `desert` voor bezinning) en laat elke scène één stap van het verhaal tonen.
Test: als je de hook en de laatste gouden zin wegneemt, moet het verhaal nog steeds een begin, een kantelpunt en een einde hebben.

## Dagelijkse routine (3 video's per dag: 10:00, 18:00 en 20:00)

0. **Verzoeken van de gebruiker:** kijk of `requests/<datum van vandaag>.md` bestaat. Zo ja: volg dat verzoek voor de video die erin staat (onderwerp, tijd, stem) — dat gaat vóór de gewone variatieregels. De andere video's van die dag blijven vrij.
1. **Lees de geschiedenis**: `ls stories/` en lees de hooks/thema's van de laatste ~14 stories — herhaal geen hook, vers of verhaal.
2. **Schrijf 3 nieuwe verhalen** als `stories/YYYY-MM-DD-a.json`, `-b.json` en `-c.json` (alle drie verschillend van elkaar en van de vorige dagen) (schema hieronder; voorbeelden: `stories/example-dernier-jour.json`, `stories/2026-10-27-a.json`, `-b.json`).
   - Taal: Frans, correct gespeld, smalle niet-afbrekende spatie (U+202F) vóór `?` `!` `:` waar passend, guillemets « … ».
   - **Koranverzen: ALLEEN letterlijk uit `verses.json`** (tekst + ref exact overnemen). Nooit zelf verzen of hadith verzinnen of parafraseren als citaat.
   - Geen afbeeldingen van profeten, geen gezichten van "Allah", geen spot of angstzaaierij; toon: oprecht, hoopvol einde.
   - **Variatie (belangrijk, wens van de gebruiker):** elk verhaal speelt in een andere context en situatie. Gebruik per video minstens 2 verschillende decors en kies decors die je in de vorige 4 video's niet als hoofddecor gebruikte. Wissel thema's af (bv. gemis van een ouder aan tafel, nachtelijk piekeren op het dak, naar Fajr in de moskee wandelen, onderweg in de auto, dankbaarheid aan zee, berouw, geduld, dua, dunya/telefoon, dood en tweede kans). Niet elke video een graf of slaapkamer.
   - **Elke video ziet er anders uit en heeft een ander verhaal (expliciete wens van de gebruiker):**
     - **Opening variëren:** NIET standaard beginnen met wakker worden / gsm in bed. Kies per video een andere eerste scène en kijk naar de openingsscène van de vorige 6 video's — gebruik die niet opnieuw. Voorbeelden van openingen: rijden in de regen om 23u, op het dak naar de sterren kijken, aan zee bij zonsondergang, binnenstappen in de moskee, een stille familietafel met een lege stoel, door de drukke stad lopen, de minaret bij dageraad, een zwart scherm met één zin.
     - **Structuur variëren:** niet altijd hook → 3 scènes → vers op zwart → ochtend → einde. Wissel af: vers aan het begin of het einde, een vraag/antwoord-opbouw, een tijdsprong (gisteren/vandaag), een brief aan jezelf, een tegenstelling (twee levens naast elkaar), een aftelling, een verhaal over een ander persoon (vader, vriend, buur). Niet altijd een HUD-klok; gebruik soms een ander HUD-label (bv. "JOUR 1 / 30", "DERNIÈRE PRIÈRE", "TEMPS D'ÉCRAN 6H12") of geen HUD.
     - **Moment van de dag en opts variëren** (dawn/night, rain, walk/zit, family-samenstelling, wel/geen telefoon). Gebruik `bed_dawn`/`bed_morning`/`grave` hooguit in 1 op 4 video's.
     - Hook en eindvraag elke keer anders geformuleerd (geen "Et si…" twee keer na elkaar).
   - Duur 45–60 s. Hook bovenaan in de eerste ~4 s, einde = zwart scherm met de hook-vraag + gouden antwoord.
3. **Render** elk verhaal (± 25–35 min per video, CPU):
   `./make_video.sh stories/<id>.json out/<id>.mp4`
   Controleer daarna een paar frames: `ffmpeg -i out/<id>.mp4 -vf "fps=1/4,scale=180:-1,tile=8x2" /tmp/check.png` en bekijk ze.
3b. **Voice-over (Frans, verplicht)** per video:
   - `python3 vo_mix.py script stories/<id>.json` geeft de vertelling (regels gescheiden door `... ...`). Schrijf tijden uit in woorden ("02:14" → "Deux heures quatorze").
   - Stemkeuze van de gebruiker: video **a → stem "Charon"** (diep, warm), video **b → stem "Puck"** (jonger, zacht), video **c → stem "Charon"**. Gebruik "..." op een eigen regel tussen de zinnen.
   - Speko `audio_synthesize` met `{"model":"gemini-3.8-flash-tts","voice":"Charon"|"Puck","intent":{"language":"fr-FR","optimizeFor":"accuracy"},"constraints":{"allowedProviders":{"tts":["google-tts:gemini-3.8-flash-tts"]}}, "instructions": <Charon: "Lis en français avec une voix masculine grave et chaleureuse, calme, intime et sincère, comme un narrateur de rappels spirituels qui parle à une seule personne. Rythme lent, longue pause à chaque ligne vide, aucune emphase théâtrale. 'Allah' doucement et avec respect. Le verset avec révérence." | Puck: "Lis en français avec une voix d'homme jeune mais posée, douce et naturelle, comme un ami qui parle doucement, calme et sincère. Rythme lent, longue pause à chaque ligne vide, sans emphase théâtrale. Noms des prières naturellement. Le verset avec révérence. Fin encourageante.">, "text": ...}`.
   - Stem moet goed verstaanbaar boven de geluiden liggen (vo_mix.py regelt dit: stem luid, achtergrond gedempt).
     Het resultaat is groot en wordt in een tool-results-bestand gezet: `jq -r .audio_base64 <bestand> | base64 -d > out/vo/<id>.wav`; `jq -r .url <bestand>` geeft een link (15 min geldig).
   - **BELANGRIJK:** bij een lange tekst valt Speko soms terug op een andere stem (provider "elevenlabs"). Controleer altijd `jq -r .provider` = `google-tts`. Werkwijze die altijd werkt: **elke vertelregel apart** synthetiseren (één `audio_synthesize` per regel, dezelfde voice + instructions, zonder "..."), en dan
     `python3 vo_join.py out/vo/<id>.wav out/vo/<id>.segs.json <result-bestand regel 1> <regel 2> ...` (in volgorde). Dat maakt de wav + segs; transcriberen is dan niet nodig. vo_join.py weigert clips die niet van google-tts komen → die regel opnieuw maken.
   - (Alternatief voor één lange opname: Speko `audio_transcribe` met word_timestamps → per vertelregel [start_s, eind_s] naar `out/vo/<id>.segs.json`.)
   - Een vers duurt in de stem ± 9–11 s: geef het `black`-segment van het vers minstens 10–11 s.
   - `python3 vo_mix.py mix stories/<id>.json out/vo/<id>.wav out/<id>.mp4 out/<id>-vo.mp4 out/vo/<id>.segs.json`
3c. **Afsluiter (verplicht, wens van de gebruiker):** elke video eindigt met het logo (maansikkel), de naam **Back2Allah**, @backk.2allah en de stem "Abonne-toi pour plus de rappels islamiques. Back to Allah." in dezelfde stem als de video:
   `./add_outro.sh out/<id>-vo.mp4 charon|puck out/<id>-final.mp4` (video a → charon, video b → puck, video c → charon). **Post altijd `<id>-final.mp4`.**
   (De afsluiter is vooraf gemaakt: engine/outro.mp4 + engine/outro_charon.wav / outro_puck.wav; opnieuw maken: `node render.js stories/_outro.json 0 108 engine/outro.mp4 8170`.)
   - Later mag ElevenLabs (connector) i.p.v. Speko als de gebruiker een abonnement heeft — zelfde stijl: diepe warme Franse mannenstem.
4. **Commit** de story-JSON's op `main` en push. Zet de video's op een orphan branch `media-YYYY-MM-DD` (map `v/`), push die branch.
   Publieke URL: `https://raw.githubusercontent.com/nasserseptember-glitch/backk2allah-videos/media-YYYY-MM-DD/v/<id>-final.mp4`
   Verwijder media-branches ouder dan 3 dagen (`git push origin --delete media-...`).
5. **Plan in via Metricool** (`createScheduledPost`, blogId 7687333), per video één post met providers instagram + tiktok + youtube:
   - **Vaste tijden (keuze van de gebruiker): video a → 10:00, video b → 18:00, video c → 20:00** (Europe/Brussels), elke dag. Is een tijd al voorbij of minder dan 20 min weg wanneer de video klaar is, plan die video dan op het eerstvolgende vrije uur (bv. 11:00) en meld dat.
   - `autoPublish: true`, `media: [raw URL]`, `text`: post.caption + "\n\n" + post.hashtags.
   - `instagramData: {type: "REEL", showReelOnFeed: true, isAiGenerated: true}`
   - `tiktokData: {title: <hook, max 90 tekens>, privacyOption: "PUBLIC_TO_EVERYONE", isAigc: true}`
   - `youtubeData: {title: post.youtube_title (max 100), type: "short", privacy: "public", madeForKids: false, category: "PEOPLE_BLOGS", isAiGeneratedContent: false}`
6. Rapporteer kort: 3 titels, tijden, plannerUrl's.

Tip voor snelheid: render de 3 video's na elkaar (make_video.sh gebruikt al 2 CPU-kernen); maak tijdens het renderen al de stemclips via Speko.

## Algemene tips (alle talen)
- **Maak eerst de stemclips, dan pas de captiontijden + render.** Elke caption moet minstens (stemduur / 1,12) + 0,2 s lang zijn, anders loopt de stem achter op de tekst. Pas de tijden aan vóór `make_video.sh` (de tekst wordt mee gerenderd).
- Gebruik nooit `pkill -f`/`pgrep -f` met een patroon uit je eigen commando (dat kill't je eigen shell). Wacht op achtergrondtaken via de melding.
- `git pull --rebase` vóór elke push naar `main`: de Franse en de Engelse taak draaien tegelijk.

## ENGELS ACCOUNT (aparte dagelijkse taak, vanaf 2026-10-30)
Brand **Back2AllahENG, blogId 7737230** (Instagram @backk2allah.en, TikTok @back2Allah, YouTube Back2AllahEN), timezone Europe/Brussels.
- Zelfde FORMAT als hierboven (krachtige hook met getal, HUD-teller, avant → vers → après, gouden opdracht), zelfde engine en variatieregels voor de beelden. **Eigen verhalen en onderwerpen**: geen vertaling van de Franse video's; kies onderwerpen/hooks die verschillen van de Franse video's van dezelfde dag en van alle `stories/*-en-*.json` van de laatste 7 dagen.
- Bestanden: `stories/YYYY-MM-DD-en-a.json`, `-en-b.json`, `-en-c.json`, met `"lang": "en"` (zet Engelse afsluiter-tekst + @backk2allah.en en Engelse vers-uitspraak in vo_mix).
- Engels: natuurlijk, kort, "you"-vorm, geen Franse typografie; aanhalingstekens “ … ”. Voorbeeld: `stories/2026-10-29-en-c.json`.
- **Verzen ALLEEN letterlijk uit `verses_en.json`** (Sahih International, tekst + ref exact). Nooit zelf vertalen of hadith citeren.
- Tijden (vanaf 2026-10-30, gekozen op basis van Metricool best-time-to-post voor IG/TikTok/YouTube): **en-a → 10:00 (Charon), en-b → 16:00 (Puck), en-c → 18:00 (Charon)** (Europe/Brussels). 22:00 scoorde het slechtst (±0,28 t.o.v. 0,96 om 10:00). Zelfde regel bij te laat: eerstvolgend vrij uur, en melden. Schrijf de eindopdracht passend bij het uur (bv. « tonight » mag, de post komt 's avonds-vroeg online). Herbekijk de uren zodra het account eigen publieksdata (landen) heeft.
- Stem (Speko, per regel, `intent.language: "en-US"`, zelfde model/provider-constraint als hierboven). Getallen en tijden voluit in woorden ("4 hours" → "Four hours"; vers: "Surah Ar-Ra'd, verse twenty-eight").
  - Charon: "Read in English with a deep, warm, calm male voice, intimate and sincere, like a narrator of spiritual reminders speaking to one person. Slow pace, no theatrical emphasis. Say 'Allah' gently and with respect. Read Quran verses with reverence."
  - Puck: "Read in English with a young but composed male voice, soft and natural, like a friend speaking gently, calm and sincere. Slow pace, no theatrical emphasis. Say 'Allah' gently and with respect. Read Quran verses with reverence. Encouraging ending."
- Afsluiter: `./add_outro.sh out/<id>-vo.mp4 charon|puck out/<id>-final.mp4 en` (engine/outro_en.mp4 + outro_en_charon.wav / outro_en_puck.wav).
- Media: orphan branch **`media-en-YYYY-MM-DD`** (map `v/`), URL `https://raw.githubusercontent.com/nasserseptember-glitch/backk2allah-videos/media-en-YYYY-MM-DD/v/<id>-final.mp4`. Verwijder `media-en-*` ouder dan 3 dagen (raak `media-YYYY-...` van de Franse taak niet aan).
- Metricool: blogId **7737230**, zelfde providers/instellingen als stap 5 (REEL + isAiGenerated, TikTok title + isAigc, YouTube short PEOPLE_BLOGS). Engelse hashtags (#islamicreminder #islam #muslim #quran #deen + onderwerp).

## ARABISCH ACCOUNT (lang = "ar", aparte dagelijkse taak vanaf 2026-10-31)
Brand **Back2Allah ARB, blogId 7763307** (Instagram @back2allah_arb, TikTok @Back2Allah.arb, YouTube). Voorbeeld: `stories/ar-test.json` (gepost 30/10 om 20:00).
- **Dagelijks 3 video's: ar-a → 13:00, ar-b → 19:00, ar-c → 21:00** (Europe/Brussels; = avond in de Golf en Noord-Afrika). Bestanden `stories/YYYY-MM-DD-ar-a.json`, `-ar-b`, `-ar-c` met `"lang": "ar"`. Alle drie stem Charon. Eigen onderwerpen: verschillend van elkaar, van de Franse/Engelse video's van dezelfde dag en van alle `stories/*-ar-*.json` van de laatste 7 dagen; elke video andere decors/opening (variatieregels hierboven).
- Media: orphan branch **`media-ar-YYYY-MM-DD`** (map `v/`), URL `https://raw.githubusercontent.com/nasserseptember-glitch/backk2allah-videos/media-ar-YYYY-MM-DD/v/<id>-final.mp4`. Verwijder `media-ar-*` ouder dan 3 dagen (alleen die van het Arabische account). Metricool blogId **7763307**, zelfde instellingen als stap 5 (REEL + isAiGenerated, TikTok title = hook + isAigc, YouTube short PEOPLE_BLOGS, Arabische titel).
- Zelfde FORMAT (hook met getal, HUD, avant → vers → après, gouden opdracht). Taal: Modern Standaard-Arabisch (fusha), kort en eenvoudig, "أنت"-vorm. In de HUD: Arabisch label, cijfers apart in `time` (bv. label "وقت الشاشة اليوم", time "6:12"), niet cijfers in de label-tekst mengen.
- **Verzen ALLEEN uit `verses_ar.json`** (tekst exact, met ﴿ ﴾; `ref` en `audio` overnemen in de story: `{"t0","t1","text","ref","audio"}`).
- **De TTS-stem reciteert NOOIT de Koran.** De verteller zegt alleen "قال الله تعالى" (vo_mix doet dit automatisch), daarna plaatst vo_mix de echte recitatie van Alafasy (`engine/recit/<audio>`). Het `black`-segment van het vers moet ≥ 1,6 + duur van de recitatie (zie `cut_recit.py`-output / verses_ar.json) + 1,5 s zijn; zet het vers-`t0` op ±0,3 s na het begin van dat segment.
- Stem (Speko, per regel, `intent.language: "ar"`, voice Charon, zelfde model/provider-constraint), met tashkeel in de gesproken tekst waar uitspraak twijfelachtig is. Instructie: "اقرأ باللغة العربية الفصحى بصوت رجل عميق ودافئ، هادئ وصادق، كراوٍ لتذكيرات إيمانية يتحدث إلى شخص واحد. إيقاع بطيء، بدون مبالغة مسرحية. انطق اسم الله بخشوع واحترام."
- **Controleer de stem:** push de samengevoegde narratie als mp3 naar een media-branch en laat Speko `audio_transcribe` (language "ar") hem terugschrijven; elk woord moet kloppen, anders die regel opnieuw met meer tashkeel.
- Afsluiter: `./add_outro.sh out/<id>-vo.mp4 charon out/<id>-final.mp4 ar`. Caption: hook + vers met [سورة: nummer] + opdracht + "التلاوة: الشيخ مشاري العفاسي" + Arabische hashtags.
- Nieuwe recitaties toevoegen: mp3 per vers (everyayah-naam SSSAAA.mp3) in een map, entry met `cut` (start/eind-venster op pauzes van de qari) in verses_ar.json, `python3 cut_recit.py <map>`, daarna elk fragment transcriberen ter controle. (2:152 en 40:60 ontbreken nog.)

## Story-schema (JSON)
- `segments`: lijst van `{scene, dur, opts}`; scenes:
  - `bed_dawn` — in bed, vóór zonsopgang. opts: `phone: "alarm"|"feed"|"none"`, `clock`, `sub` (tekst op alarmscherm), `snoozeAt` (s, duim drukt "Répéter"), `lowerPhone` (telefoon zakt op het einde)
  - `street` — wandelen door de stad met telefoon. opts: `dayFrom`/`dayTo` (0 = middag, 1 = zonsondergang), `clock` (op telefoonscherm), `phone: false`
  - `living` — woonkamer 's avonds, moeder in zetel, tv, kaars. opts: `collapseAt` (s; camera valt om, zwart — alleen voor "dood"-verhalen), `lookMother: true` (camera kijkt naar de moeder in de zetel i.p.v. de tv)
  - `grave` — donker graf, liggend naar boven. opts: `pulses` (s, lichtpulsen bij grote tekst), `flashEnd`
  - `bed_morning` — wakker worden in ochtendzon, gebedskleed in zonnestraal. opts: `clock`, `sub`, `flashIn`, `wake: false` (geen wazig-openen)
  - `mosque_ext` — naar de moskee wandelen, minaretten, verlichte deur. opts: `time: "night"|"dawn"`, `speed`
  - `mosque_int` — gebedszaal, rijen gelovigen, mihrab, kroonluchter. opts: `ruku: [[start,eind],...]` (rijen buigen), `povBow` (camera buigt mee), `night`, `rows`
  - `rooftop` — 's nachts op een dak, stad met lichtjes, sterren, maan. opts: `phone` (telefoon in handen), `legs`
  - `car_night` — autorijden 's nachts in de regen, stuur, achterlichten, straatlampen. opts: `rain: false`, `clock`
  - `seaside` — strand bij zonsondergang, golven, glinsterende zee. opts: `walk: false` (zittend)
  - `dinner` — familie-avondmaal aan tafel, kaars, hanglamp. opts: `family: ["father","mother","sibling"]` (laat iemand weg = lege stoel, bv. voor gemis/rouw), `sad`
  - `office` — 's avonds laat aan het bureau, laptop met code/mail, stadslichten door het raam, koffie met damp, POV-handen typen. opts: `screen: "code"|"mail"`, `typing: false`
  - `train` — metro/trein binnenin, iedereen op zijn telefoon, lichtjes van de tunnel, POV met telefoon. opts: `phone: false`
  - `kitchen` — keuken bij dageraad (suhoor/Fajr), waterkoker met stoom, dadels, moeder bij het aanrecht. opts: `time: "dawn"|"night"`, `mother: false`
  - `park` — herfstpark, vallende bladeren, bankje met oude man, wandelaars. opts: `time: "golden"` (zonsondergang), `walk: false`
  - `hospital` — ziekenhuiskamer, ouder in bed, hartmonitor, infuus, POV-hand die naar de hand van de ouder reikt. opts: `patient: "father"|"mother"`
  - `wudu` — wastafel, stromend water, POV-handen (wudu). opts: `time: "dawn"|"day"`, `water: false`
  - `desert` — woestijn 's nachts, kampvuur, sterren en maan, vriend bij het vuur; camera kijkt op het einde omhoog naar de sterren. opts: `friend: false`
  - `study` — kamer met boekenkast; de Koran ligt stoffig bovenaan, de POV-hand neemt hem (40–75 % van het segment). Ideaal voor "Koran die stof verzamelt". opts: `reach` (fractie van het segment waarop de hand begint te reiken, standaard 0.25; nemen volgt 0.15 later, tot max. 95 %).
  - *Decors week 2026-11-09 (`engine/scenes4.js`):*
  - `airport` — gate in de luchthaven, groot raam met taxiënd vliegtuig, vertrekbord, wachtende reizigers met koffer, POV-hand met instapkaart (B12 06:40). opts: `time: "dawn"|"night"`, `plane: false|"still"`, `pass: false`
  - `bus_stop` — wachten in een bushokje 's avonds in de regen, natte straat, passerende auto's, lantaarns; bus komt aan. opts: `bus` (s binnen het segment waarop de bus stopt, ±6 s aanrijden), `phone: true` (POV met telefoon), `rain: false`
  - `library` — lange bibliotheek met hoge boekenkasten, groene leeslampen, lezers, raam aan het eind met stofdeeltjes; POV-handen bij een open boek, bladzijden draaien elke 5 s. opts: `time: "evening"`, `turn: false`
  - `gym` — sportschool, rijen loopbanden voor een raam met zonsondergang, lopers, POV-handen aan de stang + display "32:14 / 5.2". opts: `time: "night"`, `run: false`, `hands: false`
  - `checkout` — supermarktkassa, rollende band met boodschappen, kassierster (of `cashier: "man"`), klant voor je, kassascherm "47,90"; POV-hand reikt met bankkaart naar de terminal. opts: `pay` (fractie van het segment, standaard 0.6), `queue: false`, `cashier`
  - `classroom` — examenlokaal overdag, leerlingen over hun blad gebogen, bord, wandklok met lopende wijzers; POV schrijft op het examenblad en kijkt dan op naar de klok. opts: `clock: "10:52"`, `fast: true` (klok loopt snel), `lookUp` (fractie, standaard 0.6), `write: false`
  - `snow_street` — besneeuwde straat 's nachts, vallende sneeuw, warme lantaarns, adem-wolkjes, voetsporen van iemand die al voorging naar de moskee aan het eind (groene minaret). opts: `walk: false`, `mosque: false`
  - `souk` — smalle marktstraat met luifels, kruidenbergjes, tapijten, koperen lampen, zwaaiende lantaarns en wandelende mensen. opts: `time: "dusk"|"day"`, `walk: false`
  - *Decors week 2026-11-16 (`engine/scenes5.js`):*
  - `courtyard` — binnenplaats van een moskee: marmeren tegels, fontein met springend water en kraantjes (man doet wudu), arcades met bogen en lantaarns, groene koepel + minaret, duiven op de grond en in de lucht, mensen lopen naar de verlichte deur; camera wandelt langzaam. opts: `time: "dawn"|"day"|"night"`, `walk: false`
  - `mountain` — bergtop bij zonsopgang boven een zee van wolken, besneeuwde toppen, zon komt op, steenmannetje, gebedskleed gericht naar de zon; camera wandelt naar de rand en kijkt op. opts: `walk: false`, `mat: false`
  - `cemetery` — begraafplaats overdag: rijen eenvoudige graven met grafsteentjes, cipressen en olijfbomen, vers graf vóór je, vallende blaadjes, verre bezoekster; POV-handen gaan omhoog in dua. opts: `time: "golden"`, `dua` (fractie, standaard 0.4; `false` = geen handen)
  - `waiting_room` — wachtzaal (ziekenhuis/administratie): rijen stoelen, rood LED-nummerbord, tv, klok, onthaal; POV-handen met ticket. Op `call` springt het bord naar jouw nummer (flits + gong). opts: `ticket: "A052"`, `now: "A047"`, `call` (fractie, standaard 0.7)
  - `kids_room` — kinderkamer 's nachts: kind slaapt (ademt), sterrenprojector tovert sterren op plafond en muren, maan door het raam, knuffelbeer, speelgoed; POV-hand stopt het dekentje in. Ideaal voor ouders/kinderen/opvoeding. opts: `stars: false`, `tuck` (fractie, standaard 0.4), `hand: false`
  - `football` — voetbalveld onder schijnwerpers: spelers rond een bal, tribune met publiek, scorebord "2 78' 1", camera op de bank langs de lijn. opts: `time: "day"` (zonsondergang), `play: false` (leeg veld)
  - `river` — rivier bij mistige dageraad: stromend water met glinstering, riet, wilgen, roeibootje met oude man, stenen brug in de verte; wandelen langs de oever. opts: `time: "day"`, `walk: false` (zittend aan de oever), `boat: false`
  - `construction` — bouwwerf bij zonsondergang: betonskelet met steigers, draaiende torenkraan met slingerende last, arbeiders met helm, betonmolen, minaret aan de horizon; POV-handen in werkhandschoenen. opts: `time: "day"`, `crane: false`, `gloves: false`, `minaret: false`
  - *Decors week 2026-11-23 (`engine/scenes6.js`):*
  - `bakery` — bakkerij vóór Fajr: houtoven met vlammen en gloed, bakker schuift brood in de oven met een lange schep, rekken vol brood, meelzakken, raam met dageraad + minaret, meelstof in het licht; POV-handen kneden deeg op een tafel vol meel. Ideaal voor rizq, hard werken, vroeg opstaan. opts: `time: "day"`, `knead: false` (geen handen)
  - `cafe` — terras 's avonds onder lichtsnoeren: ronde tafel met theeglazen (damp) en theepot, vrienden die praten en gebaren, andere tafels, verlichte gevels aan de overkant, scooter die voorbijrijdt; POV-hand heft het theeglas. Ideaal voor roddelen, verspilde avonden, vriendschap. opts: `time: "dusk"`, `friends: 0–3`, `phone: true` (telefoon i.p.v. glas)
  - `ferry` — dek van een veerboot: houten dek, wit hekwerk, zee met glinstering en kielzog, meeuwen die meevliegen, kust met stadje en minaretten, passagiers aan de reling, wapperende vlag; camera deint mee. Ideaal voor reizen/safar, het leven als overtocht. opts: `time: "sunset"|"day"|"night"`, `gulls: false`
  - `orchard` — olijfgaard bij gouden ochtendlicht: rijen olijfbomen met netten, man schudt takken met een stok (olijven vallen), vrouw op een ladder, kisten met olijven, kind loopt vooruit; POV-handen vol olijven, camera wandelt. Ideaal voor dankbaarheid, rizq, zaaien en oogsten (daden). opts: `time: "day"`, `walk: false`, `hands: false`
  - `laundromat` — wasserette 's nachts: rij wasmachines met draaiende trommels (kleren tuimelen, display "0:23"), drogers erboven, tl-licht dat soms flikkert, neonbord, glazen pui met regen en nachtstraat, vrouw die kleren vouwt, drankautomaat; camera zit te wachten. Ideaal voor wachten, tijd, zuivering/tawba ("je hart wassen"). opts: `phone: true`, `spin: false`
  - `mina` — tentenstad van Mina bij dageraad: eindeloze rijen witte tenten, rotsbergen rondom, pelgrims in witte ihram lopen mee op de weg, lantaarns doven, groen wegwijsbord, zon komt op; camera wandelt. Ideaal voor Hajj/Dhul-Hijja, gelijkheid, de Dag van de Verzameling, intenties. opts: `time: "day"`, `walk: false`
  - `balcony` — balkon bij Maghrib: smeedijzeren reling met bloempotten, tafeltje met theepot, uitzicht over platte daken met schotels, watertanks en wapperende was, moskee met groene koepel en minaret (ring licht op), zwaluwen, zon zakt, ramen gaan aan; POV-hand heft het theeglas. Ideaal voor bezinning bij Maghrib, ouders/familie, einde van de dag. opts: `time: "night"`, `tea: false`
  - *Decors week 2026-11-30 (`engine/scenes7.js`):*
  - `gaming` — slaapkamer met gaming-setup 's nachts: groot scherm met scrollend spel + HUD ("LVL 47"), RGB-ledstrips die van kleur wisselen, regenboog-toetsenbord, energiedrankjes, koptelefoon, rode wekker "03:12", raam met slapende stad; POV-handen met controller, scherm flitst bij explosies. Ideaal voor schermtijd, games tot Fajr, verspilde nachten. opts: `clock` (tekst op de wekker), `controller: false`, `rgb: false` (vaste paarse kleur)
  - `highway` — autosnelweg bij dageraad, POV achter het stuur (handen aan het stuur): vrachtwagen voor je, auto's die inhalen, tegenliggers, blauwe portaalborden "E40 / 12 km", lantaarns die uitgaan, zon komt op aan de horizon. Ideaal voor haast, carrière, reizen, "onderweg naar...". opts: `time: "dawn"|"day"`, `traffic: false`
  - `attic` — zolder met schuin dak en balken, lichtbundel uit het dakraam met stofdeeltjes, dozen, koffer, met lakens bedekte meubels; POV opent een oude kist (gevouwen gebedskleed, brieven, tasbih) en neemt een oude sepiafoto op. Ideaal voor herinneringen, overleden ouders/grootouders, tijd die voorbijgaat. opts: `open` (fractie waarop het deksel opengaat, standaard 0.3; de foto volgt 0.2 later), `time: "evening"`, `hands: false`
  - `garden` — moestuin in de ochtendzon: bedden met sla, tomaten, bonen aan stokken, kolen, zonnebloemen langs een wit hek, tuinhuisje, gieter, grootvader met strohoed die schoffelt, vlinders en bijen, verre minaret; POV knielt en plant een zaailing. Ideaal voor sadaqa jariya, geduld, zaaien en oogsten, dankbaarheid. opts: `plant` (fractie, standaard 0.3), `time: "evening"`, `hands: false`
  - `farm` — schapenweide bij mistige dageraad: kudde grazende schapen, herder met staf, hond die rondrent, rode schuur, hooibalen, opkomende zon; POV-hand duwt het houten hek open en de camera loopt de wei in. Ideaal voor Eid al-Adha, tawakkul, eenvoud, rizq. opts: `time: "dawn"|"day"`, `gate` (fractie, standaard 0.35; `false` = hek dicht, geen hand, geen wandeling)
  - `moving` — lege flat op verhuisdag: kale muren met lichte plekken waar kaders hingen, stapels verhuisdozen, opgerold tapijt, matras tegen de muur, peertje dat zacht slingert, zon door een raam zonder gordijn (stad met minaret), vriend die dozen naar buiten draagt; POV plakt een doos dicht met tape. Ideaal voor dunya is tijdelijk, "je neemt niets mee", nieuwe start, afscheid. opts: `keys: true` (hand met sleutelbos i.p.v. tape), `time: "evening"`, `mover: false`, `tape: false`
  - `gas_station` — tankstation 's nachts: luifel met tl-panelen, pomp met display dat euro's en liters optelt, je auto met tankpistool in de POV-hand, tweede auto met chauffeur, winkel met verlichte rekken, prijspaal "1,89", regen buiten de luifel, auto's op de weg, motten rond de lampen. Ideaal voor "je tankt je auto vol, en je ziel?", onderhoud van het imân, geld. opts: `rain: false`, `fill: false` (geen hand, teller op 0), `stopAt` (bedrag in € waarop de teller stopt, bv. 10)
  - *Decors week 2026-12-07 (`engine/scenes8.js`):*
  - `cinema` — donkere bioscoopzaal: groot scherm met een rustig berglandschap (wisselende tint per "shot"), rode stoelrijen met silhouetten, projectorbundel met stofdeeltjes, groen exit-bordje; POV vanuit de laatste rij met popcornbak. Ideaal voor "2 uur film, en voor Allah?", het einde komt, verspilde tijd. opts: `phone: true` (telefoon met melding in de hand, `clock`), `lights` (fractie waarop de zaallichten aangaan en de aftiteling begint), `popcorn: false`
  - `barbershop` — kapperszaak: zwart-wit geblokte vloer, spiegels met toonbank en flesjes, rode kappersstoelen met klanten onder een cape en kappers die knippen (vallende haartjes), draaiende kapperspaal, etalage met straat + minaret, wachtbank met andere klant, tv; POV zit te wachten. Ideaal voor wachten, uiterlijk vs. hart, kleine momenten voor dhikr. opts: `time: "evening"`, `hold: "phone"|"tasbih"` (hand met telefoon of tasbih die doortelt), `busy: false` (lege stoelen)
  - `elevator` — glazen lift aan de buitenkant van een toren die opstijgt boven de stad: POV-hand drukt op de knop (display telt verdiepingen), daarna kijkt de camera naar buiten over torens, verlichte straten, rijdende autolichtjes en een moskee met groene minaret; geleiderails met lampjes schuiven voorbij. Ideaal voor carrière/ambitie, "hoger en hoger", status, de Akhira als echte top. opts: `time: "night"` (standaard schemering), `floors: [18, 52]`, `down: true` (dalen)
  - `scooter` — maaltijdbezorger op een scooter 's nachts in de regen: POV stuur, telefoon in houder met kaart ("14 / 20", "4 min"), natte straat met reflecties, winkels met neonborden, lantaarns, auto's voor en tegemoet, geparkeerde auto's, verre verlichte minaret. Ideaal voor rizq, haast, werken tot laat, gebed onderweg. opts: `rain: false`
  - `waterfall` — waterval in het bos: rotswand met twee watervallen, schuim en nevel, groene poel met glinstering, varens, stapstenen, zonnestralen door de bomen, zwevend stuifmeel; camera wandelt naar de poel, knielt en de POV-handen scheppen water (wudu in de natuur). Ideaal voor dankbaarheid, schepping, zuivering. opts: `time: "golden"`, `walk: false`, `hands` (fractie waarop je knielt, standaard 0.6; `false` = geen handen)
  - `harbor` — vissershaven bij dageraad: kade met kratten vis, netten, bolders en lantaarns die uitgaan, kleurrijke vissersboten die deinen aan touwen, visser die een krat draagt, oude man die netten herstelt, meeuwen, vuurtoren met draaiende lichtbundel, wit stadje op de heuvel met minaret, zon komt op; camera wandelt langs de kade. Ideaal voor tawakkul, rizq, vroeg opstaan, geduld. opts: `time: "day"`, `walk: false`
  - `wedding` — trouwzaal: kroonluchters, lichtsnoeren, ronde tafels met witte kleden en bloemen, gasten (mannen en vrouwen met hoofddoek), obers met dienbladen, rode loper naar een podium met bloemenboog, lichtgordijn en het bruidspaar op versierde stoelen. Ideaal voor nikah, familie, "een jaar sparen voor één avond", dankbaarheid. opts: `phone: true` (POV filmt met telefoon, REC), `couple: false` (lege stoelen)
  - `black` — zwart scherm (voor vers of einde)
- Tijden hieronder zijn **absolute seconden** vanaf het begin van de video.
- `hook`: `{t0, t1, text, gold: [woorden in goud]}` (bovenaan)
  - `hookBox: true` (story-niveau) zet een halfdonker vlak achter de hook; `box: true` per HUD-item doet hetzelfde voor de HUD. Gebruik bij heldere decors (seaside/zon, street overdag) samen met `capBox: true`.
- `hud`: lijst `{t0, t1, label, time | clock: ["13:07","19:58"], sub, glitch, alpha}`
- `captions`: `[[t0, t1, "tekst"], ...]` (max ~60 tekens, 2.5–4.5 s elk, nooit overlappend)
- `big`: `[[t0, t1, "tekst"]]` grote gouden tekst in het midden
- `verses`: `[{t0, t1, text, ref}]` (op een `black`-segment)
- `end`: `{t0, t1, text, goldT0, gold}`
- `goldWords`: woorden die in captions goud kleuren
- `post`: `{caption, hashtags, youtube_title}`
- `lang`: `"en"` (Engels) of `"ar"` (Arabisch); anders Frans

Tests: `node render.js stories/<id>.json 0 0 /tmp/st 8160 --stills 3,15,30` maakt stills.
