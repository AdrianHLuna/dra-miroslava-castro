import type { Symptom } from "@/types/schema";

export const symptoms: Symptom[] = [
  {
    id: "sy-sangrado-uterino-anormal",
    slug: "sangrado-uterino-anormal",
    name: "Sangrado Uterino Anormal",
    colloquialNames: ["regla muy abundante", "sangrado entre periodos", "hemorragia uterina"],
    description:
      "El sangrado uterino anormal engloba cualquier alteración en el volumen, la duración o la frecuencia de la menstruación: periodos con flujo muy abundante o coágulos, sangrado que dura más de una semana, manchado entre periodos o cualquier sangrado que ocurra después de la menopausia.",
    causes: [
      "Miomatosis uterina",
      "Adenomiosis uterina",
      "Pólipos endometriales o cervicales",
      "Desequilibrios hormonales o lesiones cervicales",
    ],
    alarmSigns: [
      "Necesidad de cambiar toalla o copa cada hora durante varias horas seguidas",
      "Mareo, palidez marcada, falta de aire o fatiga intensa asociada al sangrado",
      "Cualquier sangrado vaginal después de confirmada la menopausia",
    ],
    whyConsult:
      "El sangrado uterino anormal tiene causas estructurales y hormonales bien identificables mediante ecografía ginecológica y estudio endometrial, y atenderlo a tiempo previene la anemia crónica.",
    faqs: [
      {
        question: "¿Qué estudios se hacen en consulta por sangrado uterino anormal?",
        answer:
          "Habitualmente se inicia con historia clínica, exploración, ecografía ginecológica y, cuando está indicado, estudios hormonales o biopsia de endometrio.",
      },
      {
        question: "¿Un manchado después de la menopausia también cuenta como sangrado uterino anormal?",
        answer:
          "Sí, y siempre debe revisarse en consulta ginecológica aunque haya sido escaso o de un solo día.",
      },
    ],
    relatedConditions: [
      "d-miomatosis-uterina",
      "d-adenomiosis-y-polipos-uterinos",
      "d-vph-cervical-y-verrugas-vulvares",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/periodos-con-flujo-intenso.jpg",
    seo: {
      title: "Sangrado Uterino Anormal | Ginecóloga en CDMX",
      description:
        "Diagnóstico de sangrado uterino anormal, periodos abundantes, miomas, pólipos y adenomiosis con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "sangrado uterino anormal CDMX",
        "sangrado menstrual abundante",
        "ginecóloga sangrado uterino",
      ],
    },
  },
  {
    id: "sy-sequedad-vaginal",
    slug: "sequedad-vaginal",
    name: "Sequedad de Vagina",
    colloquialNames: ["resequedad vaginal", "falta de lubricación", "atrofia vaginal"],
    description:
      "La sequedad de vagina es la pérdida de hidratación, grosor y elasticidad natural de la mucosa vulvovaginal. Es muy frecuente en la menopausia y perimenopausia por la disminución de estrógenos, aunque también puede presentarse en otras etapas, provocando ardor diario, roce incómodo y dolor durante las relaciones sexuales.",
    causes: [
      "Síndrome genitourinario de la menopausia (baja de estrógenos)",
      "Tratamientos hormonales o medicamentos que disminuyen la lubricación",
      "Uso de jabones irritantes o duchas vaginales que alteran la mucosa",
    ],
    alarmSigns: [
      "Sequedad acompañada de fisuras o sangrado al roce",
      "Dolor intenso que impide las relaciones sexuales o la revisión ginecológica",
      "Ardor urinario o infecciones urinarias repetidas asociadas",
    ],
    whyConsult:
      "A diferencia de los bochornos, la sequedad vaginal no suele quitarse sola con el tiempo; hoy existen hidratantes especializados, terapias locales y rejuvenecimiento vaginal funcional que devuelven el confort a la mucosa.",
    faqs: [
      {
        question: "¿Basta con usar un lubricante comercial para la sequedad vaginal?",
        answer:
          "El lubricante solo ayuda de forma momentánea durante la relación sexual, pero no restaura el grosor ni la hidratación diaria del tejido; en consulta se indica tratamiento regenerativo o trófico de fondo.",
      },
      {
        question: "¿La sequedad vaginal tiene relación con las infecciones urinarias?",
        answer:
          "Sí. Cuando la mucosa vaginal y uretral se adelgaza por falta de estrógenos, pierde su flora protectora y se vuelve mucho más propensa a infecciones urinarias de repetición.",
      },
    ],
    relatedConditions: ["d-menopausia", "d-infecciones-urinarias-recurrentes"],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/sequedad-vaginal.jpg",
    seo: {
      title: "Sequedad de Vagina | Tratamiento Uroginecológico CDMX",
      description:
        "Tratamiento médico y regenerativo para la sequedad vaginal en la menopausia y edad reproductiva con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "sequedad de vagina tratamiento",
        "resequedad vaginal menopausia CDMX",
        "uroginecóloga sequedad vaginal",
      ],
    },
  },
  {
    id: "sy-dispareunia",
    slug: "dispareunia",
    name: "Dispareunia (Dolor en Relaciones Sexuales)",
    colloquialNames: ["dolor al tener relaciones sexuales", "coito doloroso"],
    description:
      "La dispareunia es el dolor persistente o recurrente antes, durante o después de las relaciones sexuales. Puede sentirse a la entrada de la vagina (superficial) —frecuente en sequedad vaginal, hipertonía de piso pélvico, vaginismo o bartolinitis— o en el fondo de la pelvis (profunda), característica de padecimientos como endometriosis o adenomiosis.",
    causes: [
      "Hipertonía de piso pélvico y vaginismo",
      "Sequedad y atrofia vaginal (menopausia)",
      "Endometriosis o adenomiosis (dolor profundo)",
      "Infecciones vulvovaginales o inflamación de la glándula de Bartolino",
    ],
    alarmSigns: [
      "Dolor acompañado de sangrado vaginal después de la relación sexual",
      "Espasmo muscular que impide por completo la penetración",
      "Dolor pélvico agudo o fiebre asociada",
    ],
    whyConsult:
      "Tener dolor durante las relaciones sexuales nunca es normal. Identificar si el origen es muscular (piso pélvico), mucoso (sequedad) o pélvico profundo (endometriosis) permite indicar el tratamiento específico.",
    faqs: [
      {
        question: "¿Por qué es importante distinguir si el dolor es a la entrada o profundo?",
        answer:
          "Porque orienta directamente al diagnóstico: el dolor superficial suele deberse a sequedad, infecciones o contractura del piso pélvico, mientras que el dolor profundo apunta a útero, ovarios o endometriosis.",
      },
      {
        question: "¿La dispareunia empeora con el tiempo si no se atiende?",
        answer:
          "Con frecuencia sí, porque la anticipación del dolor genera mayor contracción refleja del piso pélvico (hipertonía secundaria), cerrando un círculo vicioso que conviene romper con tratamiento.",
      },
    ],
    relatedConditions: [
      "d-disfuncion-de-piso-pelvico-y-vaginismo",
      "d-menopausia",
      "d-endometriosis",
      "d-bartolinitis-e-infecciones-vaginales",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/dispareunia.jpg",
    seo: {
      title: "Dispareunia: Dolor en Relaciones Sexuales | CDMX",
      description:
        "Valoración uroginecológica y ginecológica de la dispareunia y el vaginismo con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "dispareunia tratamiento CDMX",
        "dolor en relaciones sexuales ginecóloga",
        "vaginismo y dispareunia",
      ],
    },
  },
  {
    id: "sy-deseo-sexual-disminuido",
    slug: "deseo-sexual-disminuido",
    name: "Deseo Sexual Disminuido",
    colloquialNames: ["baja de libido", "falta de apetito sexual"],
    description:
      "El deseo sexual disminuido que genera malestar personal o en la vida de pareja tiene con frecuencia factores biológicos y ginecológicos tratables: desde los cambios hormonales de la perimenopausia y menopausia, hasta la presencia de dolor o sequedad vaginal que hace que el cuerpo evite la intimidad.",
    causes: [
      "Transición menopáusica y disminución de estrógenos y andrógenos",
      "Presencia de dolor (dispareunia) o sequedad vaginal no tratada",
      "Fatiga crónica y alteraciones del sueño por bochornos nocturnos",
      "Efecto secundario de algunos medicamentos",
    ],
    alarmSigns: [
      "Disminución del deseo acompañada de dolor o ardor en cada intento de relación sexual",
      "Asociación con tristeza persistente, fatiga severa o síntomas de menopausia no controlada",
    ],
    whyConsult:
      "En la consulta ginecológica y uroginecológica se abordan sin tabúes las causas físicas y hormonales del deseo sexual disminuido —incluyendo resolver primero cualquier dolor o sequedad— para ofrecer opciones médicas reales.",
    faqs: [
      {
        question: "¿El dolor o la sequedad vaginal pueden apagar el deseo sexual?",
        answer:
          "Totalmente. Cuando las relaciones sexuales causan molestia o ardor, es una respuesta natural que el deseo disminuya; al resolver el dolor y restaurar el tejido, la respuesta sexual suele mejorar.",
      },
      {
        question: "¿Se puede tratar médicamente la baja de deseo en la menopausia?",
        answer:
          "Sí. Tras una valoración integral, se pueden ajustar terapias hormonales, tratamientos locales y medidas integrales seguras para cada paciente.",
      },
    ],
    relatedConditions: ["d-menopausia", "d-disfuncion-de-piso-pelvico-y-vaginismo"],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/alteraciones-en-el-estado-de-animo.jpg",
    seo: {
      title: "Deseo Sexual Disminuido en la Mujer | Ginecóloga CDMX",
      description:
        "Valoración médica y hormonal del deseo sexual disminuido, menopausia y salud íntima con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "deseo sexual disminuido mujer",
        "baja libido menopausia CDMX",
        "ginecóloga salud sexual",
      ],
    },
  },
  {
    id: "sy-disfuncion-del-vaciamiento",
    slug: "disfuncion-del-vaciamiento",
    name: "Disfunción del Vaciamiento Vesical",
    colloquialNames: ["sensación de no vaciar la vejiga", "chorro de orina débil o cortado"],
    description:
      "La disfunción del vaciamiento vesical es la dificultad para vaciar la vejiga de manera fluida y completa. Se manifiesta como un chorro urinario lento, intermitente, necesidad de pujar para orinar o la sensación de que queda orina adentro apenas unos minutos después de salir del baño.",
    causes: [
      "Prolapso de órganos pélvicos que acoda o comprime la uretra",
      "Hipertonía o falta de relajación del piso pélvico al momento de orinar",
      "Disminución de la fuerza contráctil del músculo de la vejiga",
    ],
    alarmSigns: [
      "Incapacidad total para orinar acompañada de dolor en el bajo vientre (retención aguda)",
      "Infecciones urinarias de repetición por orina residual acumulada",
      "Necesidad de presionar el bulto vaginal con los dedos para lograr vaciar la vejiga",
    ],
    whyConsult:
      "Cuando la vejiga no se vacía bien, la orina residual favorece infecciones urinarias repetidas y sobrecarga vesical; en consulta uroginecológica se mide el vaciamiento y se corrige la causa mecánica o muscular.",
    faqs: [
      {
        question: "¿Por qué un prolapso dificulta vaciar la vejiga?",
        answer:
          "Porque al descender la vejiga o el útero se puede doblar el conducto uretral como una manguera plegada, impidiendo que la orina salga por completo.",
      },
      {
        question: "¿Es bueno hacer fuerza con el abdomen para terminar de orinar?",
        answer:
          "No se recomienda pujar de forma crónica, ya que aumenta la presión sobre el piso pélvico; lo indicado es identificar y tratar la causa del vaciamiento incompleto.",
      },
    ],
    relatedConditions: [
      "d-prolapso-de-organos-pelvicos",
      "d-disfuncion-de-piso-pelvico-y-vaginismo",
      "d-infecciones-urinarias-recurrentes",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/disfuncion-del-vaciamiento.jpg",
    seo: {
      title: "Disfunción del Vaciamiento Vesical | Uroginecología CDMX",
      description:
        "Evaluación y tratamiento del vaciamiento vesical incompleto, chorro débil y orina residual con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "disfunción del vaciamiento vesical",
        "sensación de no vaciar la vejiga",
        "uroginecología CDMX",
      ],
    },
  },
  {
    id: "sy-necesidad-de-orinar-con-frecuencia",
    slug: "necesidad-de-orinar-con-frecuencia",
    name: "Necesidad de Orinar con Frecuencia",
    colloquialNames: ["ir muy seguido al baño", "urgencia urinaria"],
    description:
      "La necesidad de orinar con mucha frecuencia durante el día o levantarse varias veces en la noche para hacerlo es uno de los síntomas cardinales en uroginecología, frecuentemente ligado a vejiga hiperactiva, incontinencia urinaria de urgencia o infecciones urinarias de repetición.",
    causes: [
      "Vejiga hiperactiva",
      "Incontinencia urinaria de urgencia",
      "Infección urinaria de repetición",
      "Vaciamiento incompleto que hace que la vejiga vuelva a llenarse rápido",
    ],
    alarmSigns: [
      "Frecuencia urinaria acompañada de fiebre o dolor en la espalda baja",
      "Presencia de sangre visible en la orina",
      "Ardor intenso al orinar",
    ],
    whyConsult:
      "Identificar si el aumento en la frecuencia se debe a una infección, a contracciones involuntarias de la vejiga o a un vaciamiento incompleto permite dar un tratamiento que devuelva el descanso y la tranquilidad.",
    faqs: [
      {
        question: "¿Orinar muy seguido siempre es infección?",
        answer:
          "No. Si los cultivos de orina son negativos y la urgencia persiste, suele tratarse de vejiga hiperactiva u otra condición funcional uroginecológica.",
      },
      {
        question: "¿Cuántas veces es normal levantarse a orinar en la noche?",
        answer:
          "Lo habitual es no levantarse o hacerlo a lo sumo una vez; despertar dos o más veces por noche de forma constante amerita valoración uroginecológica.",
      },
    ],
    relatedConditions: [
      "d-vejiga-hiperactiva",
      "d-incontinencia-urinaria",
      "d-infecciones-urinarias-recurrentes",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/necesidad-de-orinar-con-frecuencia.jpg",
    seo: {
      title: "Necesidad de Orinar con Frecuencia | Uroginecología CDMX",
      description:
        "Diagnóstico de frecuencia y urgencia urinaria en la mujer con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["orinar con frecuencia mujer", "urgencia urinaria CDMX", "uroginecología"],
    },
  },
  {
    id: "sy-dolor-al-orinar",
    slug: "dolor-al-orinar",
    name: "Dolor al Orinar",
    colloquialNames: ["ardor al orinar", "disuria"],
    description:
      "El dolor o ardor al orinar (disuria) es el síntoma más representativo de las infecciones de vías urinarias, pero cuando se presenta de manera repetida requiere estudiar factores uroginecológicos predisponentes o inflamación vulvovaginal y uretral asociada.",
    causes: [
      "Infección urinaria aguda o de repetición",
      "Atrofia y sequedad urogenital de la menopausia",
      "Vulvovaginitis que irrita el meato uretral al paso de la orina",
    ],
    alarmSigns: [
      "Dolor al orinar con fiebre, escalofríos o dolor lumbar",
      "Sangre visible en la orina",
      "Retención o imposibilidad para orinar",
    ],
    whyConsult:
      "Valorar el dolor al orinar permite tratar el episodio de forma dirigida y, si se trata de infecciones de repetición, implementar un protocolo preventivo para evitar nuevas recaídas.",
    faqs: [
      {
        question: "¿Por qué a veces siento ardor al orinar si el cultivo sale negativo?",
        answer:
          "Puede ocurrir cuando existe irritación vulvar, infección vaginal o sequedad severa de la mucosa en la menopausia, que arde al contacto con la orina.",
      },
      {
        question: "¿Qué debo hacer si el ardor al orinar regresa cada mes?",
        answer:
          "Acudir a valoración uroginecológica antes de iniciar otro antibiótico por cuenta propia, para identificar por qué se están repitiendo los episodios.",
      },
    ],
    relatedConditions: [
      "d-infecciones-urinarias-recurrentes",
      "d-bartolinitis-e-infecciones-vaginales",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/dolor-al-orinar.jpg",
    seo: {
      title: "Dolor al Orinar en la Mujer | Uroginecología CDMX",
      description:
        "Diagnóstico y tratamiento del ardor al orinar e infecciones urinarias de repetición con la Dra. Miroslava Castro en CDMX.",
      keywords: ["dolor al orinar mujer", "ardor al orinar CDMX", "uroginecología"],
    },
  },
  {
    id: "sy-presion-pelvica",
    slug: "presion-pelvica",
    name: "Presión Pélvica o Sensación de Bulto",
    colloquialNames: ["pesadez pélvica", "sensación de bulto vaginal", "peso en el bajo vientre"],
    description:
      "La sensación de presión, pesadez o bulto en la zona pélvica o vaginal es un síntoma muy frecuente tanto en el prolapso de órganos pélvicos (donde suele acentuarse al final del día o al estar de pie) como en el crecimiento de miomas uterinos o quistes de ovario.",
    causes: [
      "Prolapso de órganos pélvicos",
      "Miomatosis uterina o adenomiosis",
      "Quistes de ovario",
      "Hipertonía del piso pélvico o endometriosis",
    ],
    alarmSigns: [
      "Dolor o presión pélvica de inicio súbito y muy intenso",
      "Bulto vaginal que sobresale e impide orinar con normalidad",
      "Presión acompañada de fiebre o sangrado abundante",
    ],
    whyConsult:
      "Mediante la exploración uroginecológica y la ecografía en consultorio se distingue en minutos si la sensación de peso proviene de un prolapso del piso pélvico o del útero y los ovarios.",
    faqs: [
      {
        question: "¿Por qué siento más peso o un bulto por la tarde que por la mañana?",
        answer:
          "Es el comportamiento clásico del prolapso de órganos pélvicos: tras varias horas de pie, la gravedad acentúa el descenso y la sensación disminuye al acostarse.",
      },
      {
        question: "¿Un mioma o un quiste también pueden dar sensación de presión?",
        answer:
          "Sí, cuando aumentan de volumen ocupan espacio en la pelvis y generan sensación de plenitud o compresión sobre la vejiga.",
      },
    ],
    relatedConditions: [
      "d-prolapso-de-organos-pelvicos",
      "d-miomatosis-uterina",
      "d-adenomiosis-y-polipos-uterinos",
      "d-quistes-ovaricos",
      "d-endometriosis",
      "d-disfuncion-de-piso-pelvico-y-vaginismo",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/presion-pelvica.jpg",
    seo: {
      title: "Presión Pélvica y Sensación de Bulto | CDMX",
      description:
        "Evaluación de presión pélvica, prolapso, miomas y quistes de ovario con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["presión pélvica causas", "sensación de bulto vaginal", "uroginecóloga CDMX"],
    },
  },
  {
    id: "sy-calambres-menstruales",
    slug: "calambres-menstruales",
    name: "Calambres Menstruales Intensos",
    colloquialNames: ["cólicos menstruales fuertes", "dismenorrea"],
    description:
      "Los calambres o cólicos menstruales intensos que obligan a suspender actividades o que van empeorando con los años no deben considerarse normales: suelen ser la manifestación principal de endometriosis, adenomiosis o miomatosis uterina.",
    causes: [
      "Endometriosis pélvica",
      "Adenomiosis uterina",
      "Miomatosis uterina",
    ],
    alarmSigns: [
      "Dolor menstrual incapacitante que no responde a analgésicos",
      "Dolor pélvico que persiste incluso cuando ya terminó la menstruación",
      "Cólicos intensos acompañados de sangrado muy abundante con coágulos",
    ],
    whyConsult:
      "Detectar la causa del dolor menstrual severo permite iniciar tratamientos específicos que controlan tanto el dolor como el sangrado y evitan que el cuadro progrese.",
    faqs: [
      {
        question: "¿Cuándo un cólico menstrual deja de ser normal?",
        answer:
          "Cuando te impide hacer tu vida cotidiana, requiere dosis crecientes de analgésicos o se acompaña de dolor en las relaciones sexuales o sangrado abundante.",
      },
      {
        question: "¿Qué diferencia hay entre el dolor por endometriosis y por adenomiosis?",
        answer:
          "Ambas causan cólicos intensos; la adenomiosis suele acompañarse además de sangrado menstrual muy abundante y un útero globalmente engrosado en la ecografía.",
      },
    ],
    relatedConditions: [
      "d-endometriosis",
      "d-adenomiosis-y-polipos-uterinos",
      "d-miomatosis-uterina",
      "d-quistes-ovaricos",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/calambres-menstruales.jpg",
    seo: {
      title: "Calambres Menstruales Intensos | Ginecóloga CDMX",
      description:
        "Diagnóstico de cólicos menstruales severos por endometriosis, adenomiosis o miomas con la Dra. Miroslava Castro en CDMX.",
      keywords: ["calambres menstruales intensos", "cólicos fuertes endometriosis", "ginecóloga CDMX"],
    },
  },
  {
    id: "sy-bochornos",
    slug: "bochornos",
    name: "Bochornos",
    colloquialNames: ["sofocos", "calores de la menopausia"],
    description:
      "Los bochornos son oleadas repentinas de calor en rostro, cuello y pecho, a menudo seguidas de sudoración y despertares nocturnos. Son el síntoma vasomotor más frecuente de la transición menopáusica y suelen coexistir con cambios urogenitales como la sequedad vaginal.",
    causes: [
      "Descenso y fluctuación de estrógenos en el climaterio y la menopausia",
      "Menopausia quirúrgica",
    ],
    alarmSigns: [
      "Sudoración nocturna que impide dormir de forma reparadora",
      "Bochornos acompañados de palpitaciones intensas o malestar general marcado",
    ],
    whyConsult:
      "Existen tratamientos hormonales y no hormonales seguros que reducen drásticamente los bochornos y mejoran la calidad del sueño y el bienestar diario.",
    faqs: [
      {
        question: "¿Se pueden tratar los bochornos si no quiero o no puedo usar hormonas?",
        answer:
          "Sí, hoy contamos con opciones no hormonales eficaces para disminuir la frecuencia e intensidad de los bochornos.",
      },
      {
        question: "¿Los bochornos aparecen antes de que se retire por completo la regla?",
        answer:
          "Sí, es muy común que inicien desde la perimenopausia, cuando los ciclos apenas comienzan a volverse irregulares.",
      },
    ],
    relatedConditions: ["d-menopausia"],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/bochornos.jpg",
    seo: {
      title: "Bochornos y Menopausia | Ginecóloga en CDMX",
      description:
        "Tratamiento de bochornos y síntomas de la menopausia con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["bochornos menopausia", "sofocos tratamiento CDMX", "ginecóloga menopausia"],
    },
  },
  {
    id: "sy-irritacion-vaginal",
    slug: "irritacion-vaginal",
    name: "Irritación, Dolor o Verrugas Vulvares",
    colloquialNames: ["comezón vulvar", "bulto o verruga en la vulva", "ardor vaginal"],
    description:
      "La presencia de ardor, comezón, inflamación localizada (como en la bartolinitis) o pequeñas lesiones y verrugas en la vulva requiere revisión directa en consultorio para diferenciar entre una infección vulvovaginal, un quiste o absceso de la glándula de Bartolino o condilomas asociados a VPH.",
    causes: [
      "Infecciones vulvovaginales por hongos o bacterias",
      "Inflamación o quiste de la glándula de Bartolino (bartolinitis)",
      "Verrugas vulvares por Virus del Papiloma Humano (VPH)",
      "Atrofia o dermatitis vulvar por productos irritantes",
    ],
    alarmSigns: [
      "Aumento rápido de volumen y dolor intenso en uno de los labios vulvares que impide sentarse",
      "Aparición de verrugas, úlceras o lesiones que no desaparecen",
      "Inflamación vulvar acompañada de fiebre",
    ],
    whyConsult:
      "Evitar las cremas de libre venta y acudir a revisión permite dar el tratamiento exacto desde el inicio, ya sea antimicrobiano, tratamiento de verrugas vulvares o drenaje de bartolinitis.",
    faqs: [
      {
        question: "¿Por qué no debo aplicar cremas combinadas antes de ir a consulta?",
        answer:
          "Porque las cremas con esteroides o mezclas de medicamentos pueden modificar el aspecto de las lesiones o empeorar infecciones como el VPH o los abscesos.",
      },
      {
        question: "¿Un bulto doloroso en la entrada de la vagina siempre es una infección grave?",
        answer:
          "Con frecuencia corresponde a un quiste o bartolinitis de la glándula de Bartolino, que tiene resolución rápida con el manejo ginecológico adecuado.",
      },
    ],
    relatedConditions: [
      "d-bartolinitis-e-infecciones-vaginales",
      "d-vph-cervical-y-verrugas-vulvares",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/symptoms/irritacion-vaginal.jpg",
    seo: {
      title: "Irritación, Bartolinitis y Verrugas Vulvares | CDMX",
      description:
        "Diagnóstico y tratamiento de irritación vaginal, bartolinitis y verrugas vulvares con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "verrugas vulvares tratamiento CDMX",
        "bartolinitis bulto vulvar",
        "irritación vaginal ginecóloga",
      ],
    },
  },
];
