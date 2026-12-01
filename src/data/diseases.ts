import type { MedicalCondition } from "@/types/schema";

export const diseases: MedicalCondition[] = [
  {
    id: "d-prolapso-de-organos-pelvicos",
    slug: "prolapso-de-organos-pelvicos",
    name: "Prolapso de Órganos Pélvicos",
    technicalName: "Prolapso de Órganos Pélvicos (POP)",
    colloquialNames: ["caída de la matriz", "matriz caída", "vejiga caída"],
    description:
      "El prolapso de órganos pélvicos ocurre cuando los músculos y ligamentos del piso pélvico se debilitan, permitiendo que la vejiga, el útero o el recto desciendan hacia la vagina o sobresalgan de ella. Además de la sensación de peso o bulto vaginal, en algunos casos puede acompañarse de dificultad para vaciar por completo la vejiga o de debilidad del esfínter con incontinencia fecal o anal asociada.",
    symptoms: [
      "Sensación de presión o peso en la pelvis",
      "Sensación de un bulto o abultamiento vaginal",
      "Molestia que empeora al estar de pie mucho tiempo",
      "Dificultad para vaciar completamente la vejiga o el recto",
      "En casos con debilidad esfinteriana asociada, escape de gases o heces (incontinencia anal)",
    ],
    causes: [
      "Debilidad del piso pélvico tras partos vaginales previos",
      "Disminución de estrógeno en la menopausia",
      "Esfuerzo físico crónico (tos crónica, estreñimiento, cargar peso)",
      "Cirugías pélvicas previas",
    ],
    riskFactors: [
      "Antecedente de partos vaginales",
      "Menopausia y edad avanzada",
      "Obesidad",
      "Estreñimiento crónico",
    ],
    complications: [
      "Dificultad para el vaciamiento vesical o intestinal",
      "Infecciones urinarias de repetición",
      "Impacto significativo en la vida sexual y la actividad diaria",
    ],
    treatments: [
      "Rehabilitación especializada del piso pélvico",
      "Colocación de pesarios vaginales como manejo conservador sin cirugía",
      "Cirugía vaginal reconstructiva cuando el prolapso es sintomático o avanzado",
    ],
    faqs: [
      {
        question: "¿El prolapso de órganos pélvicos solo ocurre en mujeres mayores?",
        answer:
          "Es más frecuente después de la menopausia, pero también puede presentarse en mujeres más jóvenes con debilidad del piso pélvico o esfuerzo físico crónico.",
      },
      {
        question: "¿Siempre se necesita cirugía para corregir el prolapso?",
        answer:
          "No. Los prolapsos leves a moderados suelen manejarse con rehabilitación de piso pélvico o con la colocación de un pesario vaginal; la cirugía vaginal se reserva para casos sintomáticos o avanzados.",
      },
      {
        question: "¿El prolapso puede relacionarse con incontinencia fecal o anal?",
        answer:
          "Sí, porque ambos comparten el soporte muscular y nervioso del piso pélvico; la valoración uroginecológica evalúa de forma integral el compartimento anterior, medio y posterior.",
      },
    ],
    relatedServices: [
      "s-tratamiento-para-prolapso-de-organos-pelvicos",
      "s-colocacion-de-pesarios",
      "s-cirugia-vaginal",
    ],
    relatedSymptoms: ["sy-presion-pelvica", "sy-disfuncion-del-vaciamiento"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/prolapso-de-organos-pelvicos.jpg",
    seo: {
      title: "Prolapso de Órganos Pélvicos | Uroginecología CDMX",
      description:
        "Diagnóstico y tratamiento del prolapso de órganos pélvicos (pesarios y cirugía vaginal) con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "prolapso de órganos pélvicos",
        "matriz caída tratamiento",
        "uroginecología CDMX",
      ],
    },
  },
  {
    id: "d-incontinencia-urinaria",
    slug: "incontinencia-urinaria",
    name: "Incontinencia Urinaria",
    technicalName: "Incontinencia Urinaria de Esfuerzo, de Urgencia y Mixta",
    colloquialNames: ["escape de orina", "pérdidas de orina"],
    description:
      "La incontinencia urinaria es la pérdida involuntaria de orina, ya sea al toser, reír o hacer esfuerzo físico (incontinencia de esfuerzo) o precedida de un deseo repentino e impostergable de orinar (incontinencia de urgencia). Es uno de los principales motivos de consulta en uroginecología y cuenta con tratamientos conservadores y quirúrgicos altamente efectivos.",
    symptoms: [
      "Escape de orina al toser, estornudar o reír",
      "Escape de orina al realizar ejercicio o cargar objetos",
      "Necesidad urgente de orinar que no alcanza a contenerse",
      "Uso frecuente de protectores por pérdidas de orina",
    ],
    causes: [
      "Debilidad de los músculos y ligamentos de soporte uretral",
      "Hiperactividad del músculo detrusor de la vejiga",
      "Disminución de estrógeno en la menopausia",
      "Alteraciones funcionales del piso pélvico",
    ],
    riskFactors: [
      "Debilidad del piso pélvico",
      "Menopausia",
      "Sobrepeso u obesidad",
      "Tos crónica o estreñimiento crónico",
    ],
    complications: [
      "Limitación de la actividad física, social y laboral",
      "Irritación cutánea vulvar o infecciones urinarias asociadas",
      "Afectación emocional y en la vida íntima",
    ],
    treatments: [
      "Rehabilitación dirigida del piso pélvico y reeducación vesical",
      "Manejo médico específico según el tipo de incontinencia",
      "Procedimientos quirúrgicos mínimamente invasivos cuando el manejo conservador no basta",
    ],
    faqs: [
      {
        question: "¿Es normal tener escapes de orina con la edad?",
        answer:
          "Es frecuente, pero no es algo que deba normalizarse ni resignarse a vivir con ello: un diagnóstico uroginecológico permite elegir un tratamiento específico.",
      },
      {
        question: "¿Toda incontinencia urinaria se opera?",
        answer:
          "No. La incontinencia de urgencia y muchos casos leves a moderados de esfuerzo mejoran sin cirugía; el estudio en consulta define quién sí se beneficia de un procedimiento.",
      },
      {
        question: "¿Qué diferencia hay entre incontinencia de esfuerzo y de urgencia?",
        answer:
          "La de esfuerzo ocurre al toser, reír o hacer ejercicio por falta de soporte uretral; la de urgencia ocurre tras un deseo súbito de orinar por contracciones involuntarias de la vejiga.",
      },
    ],
    relatedServices: [
      "s-tratamiento-para-incontinencia-urinaria",
      "s-colocacion-de-pesarios",
      "s-cirugia-vaginal",
    ],
    relatedSymptoms: ["sy-necesidad-de-orinar-con-frecuencia"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/incontinencia-urinaria.jpg",
    seo: {
      title: "Incontinencia Urinaria en la Mujer | Uroginecología CDMX",
      description:
        "Diagnóstico y tratamiento especializado de la incontinencia urinaria femenina con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "incontinencia urinaria mujer CDMX",
        "escape de orina tratamiento",
        "uroginecóloga CDMX",
      ],
    },
  },
  {
    id: "d-infecciones-urinarias-recurrentes",
    slug: "infecciones-urinarias-recurrentes",
    name: "Infección Urinaria de Repetición",
    technicalName: "Infección de Vías Urinarias Recurrente",
    colloquialNames: ["infecciones de orina repetidas", "cistitis recurrente"],
    description:
      "Se habla de infección urinaria de repetición cuando se presentan tres o más episodios confirmados en un año, o dos en seis meses. En uroginecología, el objetivo no es solo tratar cada episodio agudo, sino identificar y corregir el factor que favorece que las bacterias vuelvan a colonizar la vejiga, como un vaciamiento vesical incompleto o la sequedad y atrofia urogenital de la menopausia.",
    symptoms: [
      "Ardor o dolor al orinar en episodios repetidos",
      "Necesidad frecuente y urgente de orinar en pequeñas cantidades",
      "Orina turbia o de olor fuerte",
      "Molestia o presión suprapúbica durante el episodio",
    ],
    causes: [
      "Anatomía uretral femenina que facilita el ascenso bacteriano",
      "Disfunción del vaciamiento vesical con orina residual",
      "Disminución de estrógeno local en la menopausia",
      "Infecciones asociadas a la actividad sexual",
    ],
    riskFactors: [
      "Menopausia y sequedad urogenital",
      "Prolapso de órganos pélvicos que dificulta vaciar la vejiga",
      "Diabetes",
      "Uso repetido de antibióticos que alteran la flora protectora",
    ],
    complications: [
      "Infección renal (pielonefritis) si no se trata oportunamente",
      "Resistencia bacteriana por esquemas antibióticos repetidos sin estudio de fondo",
      "Deterioro de la calidad de vida por recaídas constantes",
    ],
    treatments: [
      "Estudio uroginecológico para descartar orina residual o prolapso",
      "Restauración del trofismo urogenital en la menopausia cuando está indicado",
      "Estrategias de prevención no antibiótica y profilaxis dirigida",
    ],
    faqs: [
      {
        question: "¿Cuándo se considera que una infección urinaria es de repetición?",
        answer:
          "Cuando se documentan tres o más episodios en un año o dos en los últimos seis meses; a partir de ahí debe estudiarse la causa de fondo.",
      },
      {
        question: "¿Por qué aumentan las infecciones urinarias en la menopausia?",
        answer:
          "La baja de estrógenos modifica el pH y adelgaza la mucosa vaginal y uretral, disminuyendo las defensas locales frente a las bacterias.",
      },
      {
        question: "¿Por qué no basta con repetir el mismo antibiótico?",
        answer:
          "Porque repetir antibióticos sin corregir la causa que favorece la infección promueve resistencia bacteriana y hace que los episodios regresen.",
      },
    ],
    relatedServices: ["s-tratamiento-para-menopausia", "s-ecografia"],
    relatedSymptoms: [
      "sy-dolor-al-orinar",
      "sy-necesidad-de-orinar-con-frecuencia",
      "sy-disfuncion-del-vaciamiento",
      "sy-sequedad-vaginal",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/infecciones-urinarias-recurrentes.jpg",
    seo: {
      title: "Infección Urinaria de Repetición | Uroginecología CDMX",
      description:
        "Estudio y prevención de infecciones urinarias recurrentes en la mujer con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "infección urinaria de repetición",
        "infecciones urinarias recurrentes mujer",
        "uroginecología CDMX",
      ],
    },
  },
  {
    id: "d-vejiga-hiperactiva",
    slug: "vejiga-hiperactiva",
    name: "Vejiga Hiperactiva",
    technicalName: "Síndrome de Vejiga Hiperactiva",
    colloquialNames: ["urgencia urinaria", "vejiga nerviosa"],
    description:
      "La vejiga hiperactiva se caracteriza por un deseo repentino e intenso de orinar (urgencia miccional) difícil de posponer, acompañado de un aumento en la frecuencia de las micciones durante el día y despertares nocturnos para orinar (nocturia), con o sin escapes de orina, en ausencia de una infección urinaria activa.",
    symptoms: [
      "Urgencia repentina e intensa para orinar",
      "Necesidad de ir al baño muchas veces durante el día",
      "Despertar dos o más veces en la noche para orinar",
      "Escape involuntario de orina precedido por urgencia",
    ],
    causes: [
      "Contracciones involuntarias del músculo detrusor de la vejiga",
      "Hipersensibilidad de la pared vesical",
      "Cambios hormonales y urogenitales de la menopausia",
    ],
    riskFactors: [
      "Menopausia y edad",
      "Consumo elevado de irritantes vesicales (cafeína, bebidas carbonatadas)",
      "Sobrepeso",
    ],
    complications: [
      "Fragmentación del sueño y fatiga por despertares nocturnos",
      "Limitación para salir o viajar por temor a no encontrar baño",
      "Incontinencia urinaria de urgencia persistente",
    ],
    treatments: [
      "Reeducación vesical y ajuste de hábitos de ingesta de líquidos",
      "Rehabilitación del piso pélvico para inhibir el reflejo de urgencia",
      "Tratamiento médico específico para modular las contracciones vesicales",
    ],
    faqs: [
      {
        question: "¿La vejiga hiperactiva es una infección de orina?",
        answer:
          "No. Es un trastorno funcional del llenado vesical en el que los estudios de orina descartan infección, por lo que no mejora con antibióticos.",
      },
      {
        question: "¿Dejar de tomar agua soluciona la vejiga hiperactiva?",
        answer:
          "No; concentrar demasiado la orina irrita aún más la mucosa vesical. El manejo incluye distribuir adecuadamente los líquidos y entrenar la vejiga.",
      },
      {
        question: "¿Tiene tratamiento la vejiga hiperactiva?",
        answer:
          "Sí. La combinación de reeducación vesical, fisioterapia de piso pélvico y tratamiento médico logra controlar la urgencia en la gran mayoría de las pacientes.",
      },
    ],
    relatedServices: ["s-tratamiento-para-incontinencia-urinaria"],
    relatedSymptoms: ["sy-necesidad-de-orinar-con-frecuencia"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/vejiga-hiperactiva.jpg",
    seo: {
      title: "Vejiga Hiperactiva | Uroginecología en CDMX",
      description:
        "Diagnóstico y tratamiento de urgencia y frecuencia urinaria por vejiga hiperactiva con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "vejiga hiperactiva tratamiento",
        "urgencia urinaria mujer",
        "uroginecología CDMX",
      ],
    },
  },
  {
    id: "d-disfuncion-de-piso-pelvico-y-vaginismo",
    slug: "disfuncion-de-piso-pelvico-y-vaginismo",
    name: "Hipertonía de Piso Pélvico y Vaginismo",
    technicalName: "Disfunción Muscular Hipertónica del Piso Pélvico y Vaginismo",
    colloquialNames: ["contractura de piso pélvico", "vaginismo", "dolor a la penetración"],
    description:
      "No todos los trastornos del piso pélvico se deben a debilidad: en la hipertonía de piso pélvico y el vaginismo, los músculos se mantienen excesivamente contraídos o presentan espasmos involuntarios. Esto provoca dolor durante las relaciones sexuales (dispareunia), imposibilidad o dolor en la penetración o en la exploración ginecológica, dolor pélvico crónico y dificultad para relajar el esfínter al orinar (disfunción del vaciamiento).",
    symptoms: [
      "Dolor o ardor durante las relaciones sexuales (dispareunia)",
      "Espasmo o cierre involuntario que dificulta o impide la penetración (vaginismo)",
      "Chorro urinario lento o sensación de no vaciar por completo la vejiga",
      "Sensación constante de tensión o dolor profundo en la pelvis",
    ],
    causes: [
      "Hipertonía o puntos gatillo miofasciales en la musculatura del piso pélvico",
      "Respuesta refleja protectora ante dolor previo (infecciones, sequedad o cicatrices)",
      "Tensión muscular crónica asociada a dolor pélvico como endometriosis",
    ],
    riskFactors: [
      "Antecedente de dolor pélvico crónico o infecciones vulvovaginales repetidas",
      "Sequedad vaginal no tratada",
      "Cicatrices perineales o cirugía pélvica previa",
    ],
    complications: [
      "Evitación de la vida sexual e impacto en la relación de pareja",
      "Imposibilidad para realizar revisiones ginecológicas como el Papanicolau",
      "Disfunción del vaciamiento vesical e infecciones urinarias asociadas",
    ],
    treatments: [
      "Rehabilitación de piso pélvico enfocada en relajación y liberación miofascial (no ejercicios de Kegel de fortalecimiento)",
      "Terapia gradual con dilatadores vaginales bajo guía médica",
      "Tratamiento de factores locales desencadenantes como sequedad o inflamación vulvar",
    ],
    faqs: [
      {
        question: "¿Si tengo hipertonía de piso pélvico debo hacer ejercicios de Kegel?",
        answer:
          "No. En un piso pélvico hipertónico apretar más empeora el dolor; el tratamiento consiste precisamente en aprender a relajar y liberar la musculatura contraída.",
      },
      {
        question: "¿El vaginismo y la dispareunia tienen solución médica?",
        answer:
          "Sí. Con un abordaje uroginecológico respetuoso, rehabilitación de relajación pélvica y manejo progresivo, la mayoría de las pacientes recupera una función sin dolor.",
      },
      {
        question: "¿Por qué la hipertonía del piso pélvico afecta la forma de orinar?",
        answer:
          "Porque para vaciar la vejiga el piso pélvico debe relajarse; si está contraído de forma permanente, el chorro se vuelve lento o intermitente y queda orina residual.",
      },
    ],
    relatedServices: ["s-check-up-ginecologico", "s-rejuvenecimiento-vaginal"],
    relatedSymptoms: [
      "sy-dispareunia",
      "sy-disfuncion-del-vaciamiento",
      "sy-presion-pelvica",
      "sy-deseo-sexual-disminuido",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/disfuncion-de-piso-pelvico-y-vaginismo.jpg",
    seo: {
      title: "Hipertonía de Piso Pélvico y Vaginismo | CDMX",
      description:
        "Diagnóstico y tratamiento de hipertonía de piso pélvico, vaginismo y dispareunia con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "hipertonía de piso pélvico",
        "vaginismo tratamiento CDMX",
        "dispareunia uroginecología",
      ],
    },
  },
  {
    id: "d-menopausia",
    slug: "menopausia",
    name: "Menopausia",
    technicalName: "Climaterio, Menopausia y Síndrome Genitourinario",
    colloquialNames: ["climaterio", "cambio de vida"],
    description:
      "La menopausia es la etapa que inicia tras 12 meses consecutivos sin menstruación por la disminución natural de estrógenos. Además de bochornos y cambios en el sueño o el ánimo, la baja hormonal impacta directamente el área uroginecológica: produce sequedad vaginal, dolor en las relaciones sexuales, deseo sexual disminuido y mayor propensión a urgencia e infecciones urinarias.",
    symptoms: [
      "Bochornos y sudoración nocturna",
      "Sequedad vaginal y molestia en las relaciones sexuales",
      "Deseo sexual disminuido",
      "Urgencia urinaria o infecciones urinarias más frecuentes",
      "Alteraciones del sueño, fatiga y cambios en el estado de ánimo",
    ],
    causes: [
      "Disminución fisiológica de la producción de estrógenos y progesterona",
      "Menopausia quirúrgica tras la extirpación de ambos ovarios",
    ],
    riskFactors: [
      "Edad entre 45 y 55 años",
      "Antecedente familiar de menopausia temprana",
      "Tabaquismo",
    ],
    complications: [
      "Atrofia urogenital progresiva con sequedad y dispareunia",
      "Pérdida acelerada de densidad mineral ósea",
      "Aumento del riesgo cardiovascular posmenopáusico",
    ],
    treatments: [
      "Terapia hormonal sistémica o local individualizada cuando está indicada",
      "Opciones no hormonales y rejuvenecimiento vaginal para sequedad y atrofia",
      "Abordaje integral del deseo sexual disminuido y la salud ósea",
    ],
    faqs: [
      {
        question: "¿La sequedad vaginal y la baja de deseo sexual son parte de la menopausia?",
        answer:
          "Sí, forman parte del síndrome genitourinario de la menopausia y de los cambios hormonales de esta etapa, y cuentan con tratamientos locales y funcionales efectivos.",
      },
      {
        question: "¿Todas las mujeres pueden usar terapia hormonal?",
        answer:
          "La indicación se personaliza según la edad, el tiempo desde la última menstruación y los antecedentes médicos; para quienes no son candidatas existen alternativas no hormonales.",
      },
      {
        question: "¿Cuándo conviene acudir a consulta por menopausia?",
        answer:
          "Desde que inician las irregularidades del ciclo, los bochornos o la sequedad vaginal (perimenopausia), sin necesidad de esperar a cumplir un año sin menstruación.",
      },
    ],
    relatedServices: [
      "s-tratamiento-para-menopausia",
      "s-rejuvenecimiento-vaginal",
      "s-check-up-ginecologico",
    ],
    relatedSymptoms: [
      "sy-bochornos",
      "sy-sequedad-vaginal",
      "sy-deseo-sexual-disminuido",
      "sy-dispareunia",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/menopausia.jpg",
    seo: {
      title: "Menopausia y Síndrome Genitourinario | Ginecóloga CDMX",
      description:
        "Tratamiento integral de la menopausia, bochornos, sequedad vaginal y deseo sexual disminuido con la Dra. Miroslava Castro en CDMX.",
      keywords: ["menopausia tratamiento CDMX", "sequedad vaginal menopausia", "ginecóloga menopausia"],
    },
  },
  {
    id: "d-miomatosis-uterina",
    slug: "miomatosis-uterina",
    name: "Miomatosis Uterina",
    technicalName: "Leiomiomatosis Uterina",
    colloquialNames: ["miomas", "fibromas uterinos"],
    description:
      "La miomatosis uterina es la presencia de tumores benignos formados por tejido muscular en la pared del útero. Es una de las causas más frecuentes de sangrado uterino anormal, periodos abundantes con coágulos y sensación de presión pélvica o sobre la vejiga.",
    symptoms: [
      "Sangrado uterino anormal con periodos muy abundantes o prolongados",
      "Sangrado o manchado entre periodos",
      "Sensación de presión o peso en la pelvis",
      "Aumento de la frecuencia urinaria por compresión sobre la vejiga",
    ],
    causes: [
      "Crecimiento benigno del músculo uterino estimulado por estrógenos y progesterona",
      "Predisposición genética",
    ],
    riskFactors: [
      "Edad reproductiva (especialmente entre los 30 y 50 años)",
      "Antecedente familiar de miomas uterinos",
      "Sobrepeso u obesidad",
    ],
    complications: [
      "Anemia por pérdidas menstruales abundantes y sostenidas",
      "Dolor pélvico y síntomas compresivos urinarios o rectales",
    ],
    treatments: [
      "Vigilancia por ecografía ginecológica en miomas pequeños y asintomáticos",
      "Manejo médico para controlar el sangrado uterino anormal",
      "Cirugía conservadora (miomectomía) o histerectomía abierta o laparoscópica según el caso",
    ],
    faqs: [
      {
        question: "¿Los miomas uterinos son cáncer?",
        answer:
          "No. Los miomas son tumores benignos del músculo uterino; la valoración con ecografía ginecológica permite caracterizar su tamaño y localización.",
      },
      {
        question: "¿Cuándo se recomienda operar los miomas?",
        answer:
          "Cuando provocan sangrado uterino anormal que no cede con manejo médico, anemia, dolor pélvico o compresión sobre órganos vecinos como la vejiga.",
      },
      {
        question: "¿Se puede operar por laparoscopia?",
        answer:
          "En muchos casos sí; la vía quirúrgica (laparoscópica, abierta o vaginal) se define según el tamaño, número y ubicación de los miomas.",
      },
    ],
    relatedServices: ["s-histerectomia", "s-ecografia", "s-biopsia-de-endometrio"],
    relatedSymptoms: [
      "sy-sangrado-uterino-anormal",
      "sy-presion-pelvica",
      "sy-calambres-menstruales",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/miomatosis-uterina.jpg",
    seo: {
      title: "Miomatosis Uterina | Ginecóloga en CDMX",
      description:
        "Diagnóstico y tratamiento médico o quirúrgico de miomas uterinos y sangrado abundante con la Dra. Miroslava Castro en CDMX.",
      keywords: ["miomatosis uterina", "miomas tratamiento CDMX", "ginecóloga miomas"],
    },
  },
  {
    id: "d-adenomiosis-y-polipos-uterinos",
    slug: "adenomiosis-y-polipos-uterinos",
    name: "Adenomiosis y Pólipos Uterinos",
    technicalName: "Adenomiosis Uterina y Pólipos Endometriales",
    colloquialNames: ["pólipos en el útero", "útero engrosado"],
    description:
      "La adenomiosis y los pólipos uterinos son dos causas estructurales muy frecuentes de sangrado uterino anormal y cólicos intensos. En la adenomiosis, el tejido endometrial se infiltra dentro de la pared muscular del útero causando dolor y sangrado abundante; los pólipos uterinos son crecimientos focales del endometrio que suelen provocar manchado intermenstrual o periodos prolongados.",
    symptoms: [
      "Sangrado menstrual muy abundante o con coágulos",
      "Manchado o sangrado entre periodos menstruales",
      "Calambres menstruales intensos y progresivos (especialmente en adenomiosis)",
      "Sensación de inflamación o pesadez en el bajo vientre",
    ],
    causes: [
      "Infiltración de glándulas endometriales en el miometrio (adenomiosis)",
      "Proliferación focal del tejido endometrial sensible a estrógenos (pólipos)",
    ],
    riskFactors: [
      "Mujeres entre los 35 y 50 años",
      "Cirugías uterinas previas",
      "Desequilibrios hormonales con predominio estrogénico",
    ],
    complications: [
      "Anemia secundaria al sangrado uterino anormal crónico",
      "Dolor pélvico cíclico incapacitante",
      "Necesidad de descartar hiperplasia endometrial mediante estudio histológico",
    ],
    treatments: [
      "Diagnóstico preciso mediante ecografía ginecológica y biopsia de endometrio cuando se indica",
      "Resección de pólipos uterinos o manejo médico hormonal de la adenomiosis",
      "Histerectomía abierta o laparoscópica en adenomiosis severa refractaria a tratamiento",
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre miomas, pólipos y adenomiosis?",
        answer:
          "Los miomas son nódulos de músculo uterino; los pólipos son crecimientos blandos del revestimiento interno (endometrio); y en la adenomiosis el endometrio invade difusamente el músculo del útero.",
      },
      {
        question: "¿Los pólipos uterinos siempre deben estudiarse?",
        answer:
          "Sí, especialmente cuando causan sangrado uterino anormal o aparecen cerca o después de la menopausia, para confirmar su naturaleza benigna.",
      },
      {
        question: "¿Cómo se detectan la adenomiosis y los pólipos?",
        answer:
          "La ecografía ginecológica transvaginal de alta resolución es el estudio de primera línea para identificar tanto pólipos endometriales como signos de adenomiosis.",
      },
    ],
    relatedServices: ["s-ecografia", "s-biopsia-de-endometrio", "s-histerectomia"],
    relatedSymptoms: [
      "sy-sangrado-uterino-anormal",
      "sy-calambres-menstruales",
      "sy-presion-pelvica",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/adenomiosis-y-polipos-uterinos.jpg",
    seo: {
      title: "Adenomiosis y Pólipos Uterinos | Ginecóloga CDMX",
      description:
        "Diagnóstico y tratamiento de adenomiosis, pólipos uterinos y sangrado uterino anormal con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "adenomiosis tratamiento CDMX",
        "pólipos uterinos síntomas",
        "sangrado uterino anormal ginecóloga",
      ],
    },
  },
  {
    id: "d-endometriosis",
    slug: "endometriosis",
    name: "Endometriosis",
    technicalName: "Endometriosis Pélvica",
    colloquialNames: [],
    description:
      "La endometriosis es una condición crónica en la que tejido similar al endometrio crece fuera del útero —como en los ovarios, ligamentos uterosacros o peritoneo pélvico—, provocando una reacción inflamatoria que causa cólicos menstruales severos, dolor pélvico crónico y dolor profundo durante las relaciones sexuales (dispareunia).",
    symptoms: [
      "Dolor menstrual intenso que no cede con analgésicos habituales",
      "Dolor pélvico crónico fuera de los días de menstruación",
      "Dolor profundo durante las relaciones sexuales (dispareunia)",
      "Sangrado menstrual abundante o irregular",
    ],
    causes: [
      "Flujo menstrual retrógrado con implantación de células endometriales",
      "Factores inflamatorios, inmunológicos y genéticos",
    ],
    riskFactors: [
      "Antecedente familiar de endometriosis",
      "Inicio temprano de la menstruación",
      "Ciclos menstruales cortos o flujo prolongado",
    ],
    complications: [
      "Dolor pélvico crónico e hipertonía secundaria del piso pélvico",
      "Formación de quistes endometriósicos en los ovarios (endometriomas)",
      "Adherencias pélvicas",
    ],
    treatments: [
      "Tratamiento médico hormonal para frenar la actividad de los focos endometriósicos",
      "Manejo integral del dolor pélvico y de la contractura asociada del piso pélvico",
      "Abordaje quirúrgico laparoscópico en casos seleccionados",
    ],
    faqs: [
      {
        question: "¿Por qué la endometriosis causa dolor en las relaciones sexuales?",
        answer:
          "Porque los implantes inflamatorios suelen ubicarse detrás del útero y en los ligamentos pélvicos profundos, además de generar contractura refleja del piso pélvico.",
      },
      {
        question: "¿La endometriosis se puede controlar sin cirugía?",
        answer:
          "En muchas pacientes el tratamiento hormonal continuo controla eficazmente el dolor y evita la progresión de las lesiones; la cirugía se indica cuando no hay respuesta o existen quistes complejos.",
      },
      {
        question: "¿Es normal que el cólico menstrual sea incapacitante?",
        answer:
          "Nunca es normal que el dolor menstrual impida trabajar o realizar tus actividades; ese es el síntoma cardinal para descartar endometriosis.",
      },
    ],
    relatedServices: ["s-ecografia", "s-check-up-ginecologico"],
    relatedSymptoms: ["sy-calambres-menstruales", "sy-dispareunia", "sy-presion-pelvica"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/endometriosis.jpg",
    seo: {
      title: "Endometriosis | Diagnóstico y Tratamiento en CDMX",
      description:
        "Manejo especializado de endometriosis, dolor menstrual severo y dispareunia con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["endometriosis síntomas", "dolor pélvico crónico CDMX", "ginecóloga endometriosis"],
    },
  },
  {
    id: "d-quistes-ovaricos",
    slug: "quistes-ovaricos",
    name: "Quistes de Ovario",
    technicalName: "Quistes Ováricos Funcionales y Complejos",
    colloquialNames: ["quistes en los ovarios"],
    description:
      "Los quistes de ovario son sacos llenos de líquido que se forman en el interior o la superficie ovárica. Muchos son funcionales y se resuelven espontáneamente, pero otros —como los cistoadenomas, teratomas o endometriomas— persisten o crecen, causando dolor pélvico lateralizado, presión o irregularidades en el ciclo.",
    symptoms: [
      "Dolor o punzada pélvica predominante de un lado",
      "Sensación de presión o distensión en el abdomen bajo",
      "Dolor durante las relaciones sexuales o el ejercicio",
      "Alteraciones o retrasos en el ciclo menstrual en algunos tipos de quiste",
    ],
    causes: [
      "Falta de ruptura del folículo durante el ciclo ovulatorio (quistes funcionales)",
      "Endometriosis ovárica (endometriomas)",
      "Crecimientos benignos de células ováricas (cistoadenomas o dermoides)",
    ],
    riskFactors: [
      "Edad reproductiva",
      "Antecedente de endometriosis o desequilibrios hormonales",
      "Quistes ováricos previos",
    ],
    complications: [
      "Torsión de ovario con dolor agudo (urgencia ginecológica)",
      "Ruptura del quiste con dolor pélvico súbito",
      "Compresión pélvica por crecimiento progresivo",
    ],
    treatments: [
      "Seguimiento por ecografía ginecológica en quistes simples pequeños",
      "Manejo hormonal para regular la ovulación y prevenir nuevos quistes funcionales",
      "Resección quirúrgica conservando el tejido ovárico sano cuando el quiste persiste o es complejo",
    ],
    faqs: [
      {
        question: "¿Todos los quistes de ovario se operan?",
        answer:
          "No. La mayoría de los quistes simples pequeños desaparece por sí sola en pocas semanas; el ultrasonido de seguimiento define cuáles requieren tratamiento quirúrgico.",
      },
      {
        question: "¿Qué señal de alarma puede dar un quiste de ovario?",
        answer:
          "Un dolor abdominal o pélvico repentino y muy intenso, a veces con náusea o mareo, puede indicar torsión o ruptura del quiste y requiere acudir a urgencias.",
      },
      {
        question: "¿Cómo se diferencia un quiste benigno de uno que requiere más estudio?",
        answer:
          "Mediante las características observadas en la ecografía ginecológica (tamaño, paredes, contenido líquido o sólido) y, cuando se indica, marcadores complementarios.",
      },
    ],
    relatedServices: ["s-ecografia", "s-check-up-ginecologico"],
    relatedSymptoms: ["sy-presion-pelvica", "sy-calambres-menstruales"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/quistes-ovaricos.jpg",
    seo: {
      title: "Quistes de Ovario | Diagnóstico y Tratamiento CDMX",
      description:
        "Valoración por ecografía y tratamiento de quistes de ovario con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["quistes de ovario CDMX", "quistes ováricos tratamiento", "ginecóloga quistes"],
    },
  },
  {
    id: "d-vph-cervical-y-verrugas-vulvares",
    slug: "vph-cervical-y-verrugas-vulvares",
    name: "VPH Cervical y Verrugas Vulvares",
    technicalName: "Infección por Virus del Papiloma Humano y Condilomatosis Vulvar",
    colloquialNames: ["virus del papiloma humano", "VPH", "condilomas", "verrugas genitales"],
    description:
      "La infección por el Virus del Papiloma Humano (VPH) puede manifestarse de dos formas principales en la consulta ginecológica: como lesiones microscópicas en el cuello del útero detectadas en el check-up (Papanicolau y colposcopia) o como verrugas vulvares visibles (condilomas). Su diagnóstico oportuno permite tratar las lesiones y prevenir la progresión a lesiones premalignas cervicales.",
    symptoms: [
      "Las lesiones por VPH cervical suelen ser asintomáticas y solo se detectan en el check-up",
      "Aparición de pequeñas prominencias o verrugas en la vulva o región perianal",
      "Comezón, roce o ardor local cuando existen verrugas vulvares",
      "Sangrado leve tras las relaciones sexuales en lesiones cervicales",
    ],
    causes: [
      "Transmisión por contacto íntimo piel con piel o mucosas con genotipos de VPH de bajo o alto riesgo",
    ],
    riskFactors: [
      "Inicio de vida sexual sin esquema completo de vacunación contra VPH",
      "Falta de tamizaje periódico con Papanicolau o colposcopia",
      "Tabaquismo o estados de inmunosupresión que dificultan eliminar el virus",
    ],
    complications: [
      "Progresión de lesiones cervicales de alto grado no vigiladas",
      "Crecimiento o multiplicación de las verrugas vulvares",
      "Ansiedad o impacto en la vida íntima por falta de información clara",
    ],
    treatments: [
      "Evaluación dirigida con colposcopia y biopsia de cérvix cuando hay hallazgos cervicales",
      "Tratamiento ablativo o escisional de lesiones cervicales según su grado",
      "Eliminación médica o instrumental de verrugas vulvares y orientación preventiva",
    ],
    faqs: [
      {
        question: "¿Tener VPH significa que tengo cáncer?",
        answer:
          "No. La mayoría de las infecciones por VPH son transitorias o producen lesiones benignas o tratables; precisamente el control con colposcopia evita que evolucionen.",
      },
      {
        question: "¿Los tipos de VPH que causan verrugas vulvares son los mismos que causan lesiones en el cérvix?",
        answer:
          "Habitualmente las verrugas vulvares son causadas por genotipos de bajo riesgo, pero siempre se recomienda revisar también el cuello uterino mediante Papanicolau y colposcopia.",
      },
      {
        question: "¿Puedo vacunarme contra el VPH si ya tuve una lesión o verrugas?",
        answer:
          "Sí. La vacuna sigue ofreciendo protección frente a otros genotipos del virus a los que aún no has estado expuesta.",
      },
    ],
    relatedServices: ["s-colposcopia", "s-biopsia-de-cervix", "s-check-up-ginecologico"],
    relatedSymptoms: ["sy-irritacion-vaginal", "sy-sangrado-uterino-anormal"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/vph-cervical-y-verrugas-vulvares.jpg",
    seo: {
      title: "VPH Cervical y Verrugas Vulvares | Ginecóloga CDMX",
      description:
        "Diagnóstico por colposcopia y tratamiento de VPH cervical y verrugas vulvares con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "VPH cervical tratamiento CDMX",
        "verrugas vulvares ginecóloga",
        "colposcopia VPH CDMX",
      ],
    },
  },
  {
    id: "d-bartolinitis-e-infecciones-vaginales",
    slug: "bartolinitis-e-infecciones-vaginales",
    name: "Bartolinitis e Infecciones Vulvovaginales",
    technicalName: "Bartolinitis, Quiste de Bartolino y Vulvovaginitis",
    colloquialNames: ["quiste de Bartolino", "inflamación de glándula de Bartolino", "infección vaginal"],
    description:
      "La bartolinitis es la obstrucción e inflamación —a menudo infecciosa— de una de las glándulas de Bartolino situadas a cada lado de la entrada vaginal, formando un bulto doloroso que dificulta caminar o sentarse. Junto con las infecciones vulvovaginales recurrentes, requiere una valoración ginecológica precisa para aliviar la inflamación, drenar o marsupializar la glándula cuando es necesario y erradicar el agente causal.",
    symptoms: [
      "Bulto o inflamación dolorosa en uno de los labios cerca de la entrada vaginal (bartolinitis)",
      "Dolor vulvar que aumenta al sentarse, caminar o tener relaciones sexuales",
      "Ardor, comezón o enrojecimiento vulvovaginal",
      "Cambios en la cantidad, color u olor del flujo vaginal",
    ],
    causes: [
      "Obstrucción del conducto de la glándula de Bartolino con sobreinfección bacteriana",
      "Desequilibrio de la microbiota vaginal por hongos (candidiasis) o bacterias (vaginosis)",
    ],
    riskFactors: [
      "Antecedente previo de quiste de Bartolino",
      "Infecciones vulvovaginales no tratadas o automedicadas",
      "Uso de duchas vaginales o productos irritantes",
      "Diabetes no controlada",
    ],
    complications: [
      "Formación de un absceso de Bartolino muy doloroso",
      "Recurrencia del quiste si no se realiza el drenaje o manejo quirúrgico adecuado",
      "Vulvovaginitis crónica por tratamientos empíricos repetidos",
    ],
    treatments: [
      "Manejo médico antiinflamatorio y antimicrobiano específico",
      "Drenaje o cirugía menor (marsupialización) en quistes o abscesos de Bartolino",
      "Restauración del equilibrio de la flora vaginal y medidas de cuidado vulvar",
    ],
    faqs: [
      {
        question: "¿Qué diferencia hay entre un quiste de Bartolino y una bartolinitis aguda?",
        answer:
          "El quiste es la acumulación de líquido por obstrucción del conducto y a veces duele poco; cuando se infecta se vuelve una bartolinitis o absceso, con dolor intenso, calor y aumento rápido de volumen.",
      },
      {
        question: "¿Se debe exprimir un quiste o absceso de Bartolino en casa?",
        answer:
          "Nunca. Manipularlo en casa puede extender la infección a los tejidos profundos de la vulva; debe ser valorado y, si lo amerita, drenado en condiciones estériles.",
      },
      {
        question: "¿Por qué regresan las infecciones vaginales cuando me automedico?",
        answer:
          "Porque los óvulos o cremas de venta libre suelen cubrir solo un tipo de microorganismo y, si el causante es otro, la molestia persiste o regresa a los pocos días.",
      },
    ],
    relatedServices: ["s-cirugia-vaginal", "s-check-up-ginecologico"],
    relatedSymptoms: ["sy-irritacion-vaginal", "sy-dispareunia", "sy-dolor-al-orinar"],
    lastReviewed: "2026-11-30",
    image: "/images/diseases/infecciones-vaginales.jpg",
    seo: {
      title: "Bartolinitis e Infecciones Vaginales | Ginecóloga CDMX",
      description:
        "Tratamiento médico y quirúrgico de bartolinitis (quiste de Bartolino) e infecciones vulvovaginales con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "bartolinitis tratamiento CDMX",
        "quiste de Bartolino ginecóloga",
        "infecciones vaginales CDMX",
      ],
    },
  },
];
