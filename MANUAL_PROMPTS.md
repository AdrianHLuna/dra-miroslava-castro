# Manual de Prompts de Imágenes e Ilustraciones Médicas (AISO v3.1)
## Dra. Miroslava Castro — Urología Ginecológica y Ginecología
**Ciudad:** Ciudad de México

**Nota de tono y discreción (revisada 2026-11-30 — ver AGENTS.md §5):** este catálogo trata temas íntimos de salud femenina (vías urinarias, útero, ovarios, piso pélvico, salud vulvovaginal). Ningún prompt debe producir anatomía explícita, genitales, desnudez o imágenes sexualizadas — pero la discreción no significa vaciar el contenido clínico: una imagen tan genérica que no comunica nada sobre el padecimiento real es tan incorrecta como una explícita. Reglas aplicadas en todo el archivo:
- **Cada prompt nombra el diagnóstico/síntoma/servicio real exacto** en una línea de "Contexto clínico" — nombrar la condición clínica no aumenta el riesgo de rechazo del generador de imágenes; lo que lo dispara es pedir el elemento gráfico literal (genitales, sangre, desnudez), no el nombre de la enfermedad.
- **Para anatomía**, se mantiene la ilustración 3D abstracta/esquemática (silueta estilizada del órgano, nunca fotorrealista ni genitales) — es la técnica correcta aquí dado lo íntimo del tema, pero cada silueta debe leerse claramente como la estructura real que representa, no una forma decorativa intercambiable.
- **Para síntomas, la persona debe verse sintiendo el malestar real** (gesto de incomodidad, mano en la zona, expresión tensa) — nunca neutral ni feliz, salvo en los síntomas genuinamente no dolorosos (p. ej. bochornos) donde el malestar se expresa de otra forma legítima.
- **Para temas sensibles (sangrado uterino anormal, dolor al orinar, disfunción del vaciamiento)**, se usa la técnica de sugerir el hecho vía entorno + reacción humana, nunca el elemento gráfico literal.
- Cero desnudez, cero genitales explícitos, cero sangre visible, cero imágenes sexualizadas, cero pacientes reales identificables — siempre modelo genérica o ilustración abstracta.

Cada prompt indica entre paréntesis la ruta de archivo a la que corresponde en el sitio (`public/images/...`).

---

## 🤖 PROMPT INICIAL DE CONTEXTO MASTER PARA GEMINI / CHATGPT / MIDJOURNEY

```text
Rol: Experto en generación de imágenes e ilustraciones médicas fotorrealistas de nivel premium para marketing de salud de Urología Ginecológica y Ginecología.
Tono: Profesional, cálido y tranquilizador — nunca clínico-frío, nunca sexualizado ni explícito, respetuoso de un tema íntimo de salud femenina, pero SIEMPRE representando el padecimiento real, nunca una escena tan desconectada que no comunique la condición.
Estilo: Mezcla de dos registros según el tema — (1) ilustración 3D médica elegante y esquemática (nunca fotorrealista ni gráfica, nunca genitales explícitos) para anatomía y padecimientos, usando formas abstractas/estilizadas del aparato urogenital que se lean con claridad; (2) fotografía editorial cálida de una mujer sintiendo el síntoma real (gesto de malestar genuino) o de la interacción médico-paciente para servicios — nunca el área íntima del cuerpo expuesta, pero usando entorno + reacción humana para sugerir temas sensibles.
Identidad visual OBLIGATORIA (paleta real de marca del logotipo de la doctora): lila/lavanda (#B498C4), rosa (#EB99B6), teal (#44AFD1), fondo blanco cálido con tinte lila — colores suaves, nunca saturados ni neón.
Restricciones: Cero desnudez, cero genitales explícitos, cero sangre, cero imágenes sexualizadas, cero pacientes reales identificables — siempre modelo genérica o ilustración abstracta. Prohibidos hologramas, neones, HUDs futuristas. Cero palabras, texto, marcas de agua, firmas o números en la imagen.
Formato: JPG horizontal de aspecto 16:10 (--ar 16:10 --v 6.0).

Instrucciones generales de color y estilo:
- Lighting: Luz suave, cálida y difusa — nunca dura ni clínica-fría.
- Color Palette: Lila/lavanda (#B498C4), Rosa (#EB99B6), Teal (#44AFD1), blanco cálido, tonos de piel naturales.
- Composition: Centrada, con espacio negativo generoso, composición calmada y elegante.
- Suffixes: elegant abstract 3D medical illustration OR warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
- Negative Prompt: nudity, explicit genitalia, gore, blood, sexualized imagery, dark clinical lighting, hologram, neon, sci-fi, text, watermark, signature, real identifiable patient.

Estas son instrucciones, no hagas imágenes todavía.
```

---

## 🩺 SECCIÓN 1: PROMPTS PARA ENFERMEDADES (11)

### 1. Prolapso de Órganos Pélvicos (`public/images/diseases/prolapso-de-organos-pelvicos.jpg`)
```text
Contexto clínico: Prolapso de Órganos Pélvicos (incluyendo debilidad pélvica e incontinencia anal/fecal asociada).
Elegant abstract 3D medical illustration of a stylized pelvic support diagram (abstract hammock shape) shown descending/stretched under simplified organ silhouettes, educational, non-graphic, no genitalia.
Color Palette: Lila (#B498C4) support structure, Teal (#44AFD1) organ silhouettes, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 2. Incontinencia Urinaria (`public/images/diseases/incontinencia-urinaria.jpg`)
```text
Contexto clínico: Incontinencia Urinaria.
Elegant abstract 3D medical illustration of a stylized pelvic floor support structure (abstract muscular band shape under a simplified bladder silhouette) shown weakened/sagging on one side versus supported on the other, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) bladder silhouette, Lila (#B498C4) support structure, warm white background.
Composition: Centered, side-by-side comparison, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 3. Infección Urinaria de Repetición (`public/images/diseases/infecciones-urinarias-recurrentes.jpg`)
```text
Contexto clínico: Infecciones Urinarias Recurrentes (de repetición).
Warm editorial photo of a woman sitting on the edge of a bathtub holding a glass of water, soft wincing expression of discomfort, bright clean bathroom setting in the background implying the recurring symptom.
Color Palette: Teal (#44AFD1) accent, warm natural tones, clean bathroom white.
Composition: Centered, shallow depth of field, calm but clearly uncomfortable mood.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: dark lighting, text, watermark.
```

### 4. Vejiga Hiperactiva (`public/images/diseases/vejiga-hiperactiva.jpg`)
```text
Contexto clínico: Vejiga Hiperactiva.
Elegant abstract 3D medical illustration of a stylized bladder silhouette with soft pulsing glow rings around it suggesting involuntary urgency contractions, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) bladder silhouette, Rosa (#EB99B6) glow rings, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 5. Hipertonía de Piso Pélvico y Vaginismo (`public/images/diseases/disfuncion-de-piso-pelvico-y-vaginismo.jpg`)
```text
Contexto clínico: Hipertonía de Piso Pélvico y Vaginismo (contractura muscular involuntaria del piso pélvico).
Elegant abstract 3D medical illustration of a stylized pelvic floor muscular sling shown in a state of excessive tension with warm glowing contraction lines radiating across the interwoven muscle bands, contrasted with a soft calming wave, educational, non-graphic, no genitalia.
Color Palette: Lila (#B498C4) pelvic muscular bands, Rosa (#EB99B6) warm tension highlight, Teal (#44AFD1) calming accent, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, text, watermark.
```

### 6. Menopausia (`public/images/diseases/menopausia.jpg`)
```text
Contexto clínico: Menopausia y síndrome genitourinario.
Warm editorial photo of a confident woman in her 50s by a sunlit window at home, gently fanning herself with her hand, calm and serene mood acknowledging the transition, natural warm light.
Color Palette: Lila (#B498C4) clothing accent, warm natural tones, soft daylight.
Composition: Centered, shallow depth of field, calm atmosphere.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: dark lighting, distress, text, watermark.
```

### 7. Miomatosis Uterina (`public/images/diseases/miomatosis-uterina.jpg`)
```text
Contexto clínico: Miomatosis Uterina (miomas/fibromas uterinos).
Elegant abstract 3D medical illustration of a stylized uterus silhouette with several smooth rounded fibroid nodules embedded in its wall, educational, non-graphic, no genitalia.
Color Palette: Rosa (#EB99B6) uterus silhouette, Lila (#B498C4) nodules, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, text, watermark.
```

### 8. Adenomiosis y Pólipos Uterinos (`public/images/diseases/adenomiosis-y-polipos-uterinos.jpg`)
```text
Contexto clínico: Adenomiosis y Pólipos Uterinos (engrosamiento de la pared muscular uterina y pólipos endometriales en la cavidad).
Elegant abstract 3D medical illustration of a stylized uterus cross-section silhouette showing a thickened, softly glowing muscular wall on one side (adenomyosis) and two smooth small teardrop-shaped polyps projecting into the inner cavity, educational, non-graphic, no genitalia.
Color Palette: Rosa (#EB99B6) uterus silhouette, Lila (#B498C4) thickened wall, Teal (#44AFD1) smooth polyps highlight, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, blood, text, watermark.
```

### 9. Endometriosis (`public/images/diseases/endometriosis.jpg`)
```text
Contexto clínico: Endometriosis (tejido endometrial fuera del útero).
Elegant abstract 3D medical illustration of a stylized uterus silhouette with soft glowing highlight spots on and around its outer surface representing displaced tissue growth, educational, non-graphic, no genitalia.
Color Palette: Rosa (#EB99B6) uterus silhouette, Teal (#44AFD1) highlight spots, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, gore, text, watermark.
```

### 10. Quistes de Ovario (`public/images/diseases/quistes-ovaricos.jpg`)
```text
Contexto clínico: Quistes de Ovario.
Elegant abstract 3D medical illustration of a stylized ovary silhouette with one clearly defined translucent rounded cyst shape on its surface, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) ovary silhouette, Lila (#B498C4) translucent cyst, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 11. VPH Cervical y Verrugas Vulvares (`public/images/diseases/vph-cervical-y-verrugas-vulvares.jpg`)
```text
Contexto clínico: VPH Cervical y Verrugas Vulvares (prevención y diagnóstico de infección por Virus del Papiloma Humano).
Elegant abstract 3D medical illustration of a stylized geometric icosahedral viral particle (HPV capsid representation) next to a simplified abstract cervical tissue shield with a soft protective diagnostic halo, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) viral geometric sphere, Lila (#B498C4) and Rosa (#EB99B6) tissue shield, warm white background.
Composition: Centered, clean scientific aesthetic, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, skin lesions, gore, text, watermark.
```

### 12. Bartolinitis e Infecciones Vulvovaginales (`public/images/diseases/infecciones-vaginales.jpg`)
```text
Contexto clínico: Bartolinitis e Infecciones Vulvovaginales.
Warm editorial photo of a woman sitting with a gentle hand resting low on her abdomen over clothing, soft expression of discomfort (not neutral, not smiling), calm bright home setting.
Color Palette: Rosa (#EB99B6) clothing accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

---

## 🏥 SECCIÓN 2: PROMPTS PARA SERVICIOS/PROCEDIMIENTOS (12)

### 1. Check-up Ginecológico (`public/images/services/papanicolau.jpg`)
```text
Contexto clínico: Check-up Ginecológico (con citología cervical / Papanicolau).
Warm editorial photo of a female doctor's gloved hands preparing a labeled sample slide beside a clean exam chair, calm professional mood, bright friendly consultation room, no patient present.
Color Palette: Rosa (#EB99B6) accent, warm white walls, soft daylight.
Composition: Centered, doctor's hands and equipment in focus, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: dark lighting, text, watermark.
```

### 2. Tratamiento para Incontinencia Urinaria (`public/images/services/tratamiento-para-incontinencia-urinaria.jpg`)
```text
Contexto clínico: Tratamiento para Incontinencia Urinaria (rehabilitación de piso pélvico).
Warm editorial photo of a pelvic-floor physiotherapy session, doctor guiding a seated patient through a breathing/engagement exercise while pointing at a simplified anatomical diagram on a tablet, both fully clothed, bright modern clinic.
Color Palette: Lila (#B498C4) and Teal (#44AFD1) clinic decor accents, warm white walls.
Composition: Centered, soft focus background, calm professional mood.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 3. Colocación de Pesarios / Tratamiento para Prolapso (`public/images/services/tratamiento-para-prolapso-de-organos-pelvicos.jpg`)
```text
Contexto clínico: Colocación de Pesarios y Tratamiento para Prolapso de Órganos Pélvicos.
Warm editorial photo of a doctor's hands holding a silicone pessary device just removed from its sterile packaging, explaining its fitting calmly on a clean exam table, no body parts shown.
Color Palette: Lila (#B498C4) accent, clean white clinical surfaces, warm light.
Composition: Centered, product-adjacent still life with doctor's hands, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```

### 4. Rejuvenecimiento Vaginal (`public/images/services/rejuvenecimiento-vaginal.jpg`)
```text
Contexto clínico: Rejuvenecimiento Vaginal funcional y regenerativo (dispositivo médico láser/radiofrecuencia ginecológica en consultorio).
Warm editorial photo of a female gynecologist in a white coat holding a sleek modern medical laser handpiece beside a clean clinical console in a bright, serene consultation room, no patient present, no body parts shown.
Color Palette: Lila (#B498C4) and Rosa (#EB99B6) clinic accents, Teal (#44AFD1) console indicator light, warm white walls.
Composition: Centered, doctor's hands and modern medical device in focus, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, explicit anatomy, text, watermark.
```

### 5. Tratamiento para Menopausia (`public/images/services/tratamiento-para-menopausia.jpg`)
```text
Contexto clínico: Tratamiento para Menopausia (terapia hormonal/acompañamiento).
Warm editorial photo of a doctor and a middle-aged woman having a calm, friendly conversation in a bright consultation office, warm smiles, professional attire.
Color Palette: Rosa (#EB99B6) and Lila (#B498C4) decor accents, warm natural light.
Composition: Centered, soft focus background, calm supportive mood.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: dark lighting, distress, text, watermark.
```

### 6. Cirugía Vaginal (`public/images/services/cirugia-vaginal.jpg`)
```text
Contexto clínico: Cirugía Vaginal y Reconstructiva de Piso Pélvico.
Warm editorial photo of a female gynecological surgeon in clean surgical scrubs and sterile gloves preparing precision surgical instruments on a sterile Mayo stand inside a bright modern operating theater, calm and reassuring medical professionalism, no patient or graphic surgical content visible.
Color Palette: Lila (#B498C4) and Teal (#44AFD1) surgical accents, clean white/steel operating room tones.
Composition: Centered mid-shot of surgeon's gloved hands and sterile tray, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: blood, gore, exposed body, patient visible, text, watermark.
```

### 7. Histerectomía Abierta y Laparoscópica (`public/images/services/histerectomia.jpg`)
```text
Contexto clínico: Histerectomía Abierta y Laparoscópica.
Warm editorial photo of a surgical team in clean blue scrubs actively positioned around the operating table, hands adjusting laparoscopic equipment, bright modern operating room, the moment just before the procedure begins — no graphic surgical content visible.
Color Palette: Teal (#44AFD1) scrubs, clean white/steel surgical room tones.
Composition: Centered, mid shot of the team at work, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: blood, gore, exposed body, text, watermark.
```

### 8. Colposcopia (`public/images/services/colposcopia.jpg`)
```text
Contexto clínico: Colposcopia.
Warm editorial photo of a doctor adjusting the focus dial of a modern colposcope (medical magnifying instrument) positioned beside a clean exam chair in a bright clinic room, mid-preparation, no patient present.
Color Palette: Teal (#44AFD1) device accent, clean white clinical surfaces.
Composition: Centered, doctor and device in frame, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 9. Ecografía Ginecológica (`public/images/services/ecografia.jpg`)
```text
Contexto clínico: Ecografía Ginecológica.
Warm editorial photo of an ultrasound machine screen showing an abstract soft glow pattern (non-diagnostic, stylized), doctor's hand on the control panel adjusting settings, bright clinic room.
Color Palette: Teal (#44AFD1) screen glow, clean white clinical surfaces.
Composition: Centered, shallow depth of field, calm professional mood.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: real diagnostic imagery, exposed body, text, watermark.
```

### 10. Biopsia de Cérvix (`public/images/services/biopsia-de-cervix.jpg`)
```text
Contexto clínico: Biopsia de Cérvix.
Warm editorial photo of a doctor's gloved hands carefully placing a tissue sample into a labeled sterile container on a clean tray, professional and reassuring, no body parts shown.
Color Palette: Teal (#44AFD1) accent, clean white clinical surfaces, warm light.
Composition: Centered still life, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: blood, exposed body, text, watermark.
```

### 11. Biopsia de Endometrio (`public/images/services/biopsia-de-endometrio.jpg`)
```text
Contexto clínico: Biopsia de Endometrio.
Warm editorial photo of a doctor reviewing a laboratory sample report on a tablet with a seated patient in a bright consultation office, calm professional mood, no body parts shown.
Color Palette: Lila (#B498C4) accent, clean white clinical surfaces, warm light.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: blood, exposed body, text, watermark.
```

---

## 🔎 SECCIÓN 3: PROMPTS PARA SÍNTOMAS (11)

### 1. Sangrado Uterino Anormal (`public/images/symptoms/periodos-con-flujo-intenso.jpg`)
```text
Contexto clínico: Sangrado Uterino Anormal (periodos con flujo intenso o sangrado intermenstrual).
Warm editorial photo of a woman sitting on the edge of her bed holding a hot water bottle to her lower abdomen, visibly fatigued/uncomfortable expression, an open bag of feminine hygiene products visible nearby on the nightstand suggesting the heavy-flow context without showing blood, bright clean bedroom.
Color Palette: Rosa (#EB99B6) accent, clean warm tones.
Composition: Centered, woman and nightstand items both in frame, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: blood, text, watermark.
```

### 2. Sequedad de Vagina (`public/images/symptoms/sequedad-vaginal.jpg`)
```text
Contexto clínico: Sequedad de Vagina (atrofia y falta de hidratación vulvovaginal).
Warm editorial photo of a woman in her late 40s sitting on the edge of a neatly made bed in soft morning light, holding a small minimalist glass dropper bottle of intimate moisturizer in her hands with a thoughtful, slightly uncomfortable expression, fully clothed in soft loungewear.
Color Palette: Rosa (#EB99B6) and Lila (#B498C4) soft textile accents, warm natural skin tones, bright bedroom white.
Composition: Centered, shallow depth of field, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, legible text on bottle, watermark.
```

### 3. Dispareunia (`public/images/symptoms/dispareunia.jpg`)
```text
Contexto clínico: Dispareunia (dolor durante las relaciones sexuales).
Warm editorial photo of a woman sitting on the side of her bed in soft bedroom lighting, turned slightly away with one hand resting tensely over her lower abdomen and a worried, pained, emotionally distant expression, her partner's hand resting supportively on her shoulder in soft focus in the background, both fully clothed.
Color Palette: Lila (#B498C4) and Rosa (#EB99B6) bedding accents, warm diffused light.
Composition: Centered on the woman's expression and posture, shallow depth of field, respectful and non-sexualized mood.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, sexualized imagery, exposed body, text, watermark.
```

### 4. Deseo Sexual Disminuido (`public/images/symptoms/alteraciones-en-el-estado-de-animo.jpg`)
```text
Contexto clínico: Deseo Sexual Disminuido y cambios hormonales.
Warm editorial photo of a woman sitting by a window with a cup of tea, visibly tense/withdrawn expression (furrowed brow, distant gaze) — a real low mood, not a neutral or content one — soft natural light.
Color Palette: Lila (#B498C4) accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: distress, crying, text, watermark.
```

### 5. Disfunción del Vaciamiento Vesical (`public/images/symptoms/disfuncion-del-vaciamiento.jpg`)
```text
Contexto clínico: Disfunción del Vaciamiento Vesical (dificultad para vaciar por completo la vejiga, chorro lento o orina residual).
Elegant abstract 3D medical illustration of a stylized bladder silhouette remaining partially filled with a subtle constricted outflow pathway at the base and soft upward pressure arrows indicating incomplete emptying, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) bladder silhouette, Lila (#B498C4) fluid level and outflow constriction highlight, Rosa (#EB99B6) subtle pressure rings, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 6. Necesidad de Orinar con Frecuencia (`public/images/symptoms/necesidad-de-orinar-con-frecuencia.jpg`)
```text
Contexto clínico: Necesidad de Orinar con Frecuencia (polaquiuria).
Elegant abstract 3D medical illustration of a stylized bladder silhouette with small radiating pulse lines suggesting frequent urgency signals, educational, non-graphic, no genitalia.
Color Palette: Teal (#44AFD1) bladder silhouette, Rosa (#EB99B6) pulse lines, warm white background.
Composition: Centered, symmetrical, generous negative space.
Suffixes: elegant abstract 3D medical illustration, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: explicit anatomy, genitalia, text, watermark.
```

### 7. Dolor al Orinar (`public/images/symptoms/dolor-al-orinar.jpg`)
```text
Contexto clínico: Dolor al Orinar (disuria).
Warm editorial photo of a woman standing just outside a bright bathroom doorway, one hand pressed gently to her lower abdomen, visible wince of discomfort on her face, soft morning light — the bathroom setting and her gesture suggest the symptom through context and reaction, without depicting it literally.
Color Palette: Teal (#44AFD1) accent, warm natural tones, clean bathroom white in background.
Composition: Centered, bathroom doorway visible behind her, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 8. Presión Pélvica o Sensación de Bulto (`public/images/symptoms/presion-pelvica.jpg`)
```text
Contexto clínico: Presión Pélvica.
Warm editorial photo of a woman standing with both hands pressed firmly on her lower abdomen, visible discomfort expression (eyes slightly closed, tense posture), soft indoor light.
Color Palette: Lila (#B498C4) clothing accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 9. Calambres Menstruales Intensos (`public/images/symptoms/calambres-menstruales.jpg`)
```text
Contexto clínico: Calambres Menstruales (dismenorrea).
Warm editorial photo of a woman curled up on a sofa pressing a warm compress firmly to her lower abdomen over clothing, visible grimace of cramping pain, cozy soft light.
Color Palette: Rosa (#EB99B6) compress/blanket accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: exposed body, text, watermark.
```

### 10. Bochornos (`public/images/symptoms/bochornos.jpg`)
```text
Contexto clínico: Bochornos (sofocos).
Warm editorial photo of a woman gently fanning herself with her hand by an open window, flushed cheeks, soft warm light, a visibly real but calm reaction to sudden heat.
Color Palette: Rosa (#EB99B6) accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: distress, text, watermark.
```

### 11. Irritación, Dolor o Verrugas Vulvares (`public/images/symptoms/irritacion-vaginal.jpg`)
```text
Contexto clínico: Irritación Vaginal, Bartolinitis o Verrugas Vulvares.
Warm editorial photo of a woman sitting on the edge of a bed, one hand resting low on her abdomen over clothing, visible discomfort expression (slight grimace, tense posture) — not neutral, not smiling — soft bedroom light suggesting she just noticed the discomfort.
Color Palette: Rosa (#EB99B6) clothing accent, warm natural tones.
Composition: Centered, soft focus background, generous negative space.
Suffixes: warm editorial photography, 8k, gentle pastel tones --ar 16:10 --v 6.0
Negative Prompt: nudity, exposed body, text, watermark.
```
