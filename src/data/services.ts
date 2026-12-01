import type { MedicalService } from "@/types/schema";

export const services: MedicalService[] = [
  {
    id: "s-check-up-ginecologico",
    slug: "check-up-ginecologico",
    name: "Check-up Ginecológico",
    description:
      "Valoración ginecológica integral de prevención y diagnóstico oportuno que incluye consulta especializada, exploración clínica, Papanicolau y revisión dirigida.",
    longDescription:
      "El check-up ginecológico es la consulta preventiva anual recomendada para cuidar la salud ginecológica y uroginecológica en cada etapa de la vida. Incluye la historia clínica detallada, exploración ginecológica y mamaria, toma de citología cervical (Papanicolau) para detección oportuna de lesiones por VPH y valoración integral de síntomas del ciclo, menopausia o piso pélvico, permitiendo detectar alteraciones antes de que den molestias.",
    type: "consultorio",
    duration: "30 a 45 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Detección oportuna de VPH cervical y alteraciones ginecológicas",
      "Valoración integral de salud ginecológica, mamaria y de piso pélvico en una sola visita",
      "Plan preventivo y resolución de dudas con tiempo suficiente",
    ],
    postOpRecommendations: [],
    priceRange: "Promoción vigente: $2,500 MXN (precio regular $3,000 MXN)",
    faqs: [
      {
        question: "¿Cada cuánto tiempo se recomienda realizar el check-up ginecológico?",
        answer:
          "De forma general se recomienda una vez al año, o antes si aparece algún síntoma como sangrado anormal, dolor pélvico, flujo inusual o molestias urinarias.",
      },
      {
        question: "¿Cómo debo acudir preparada a mi check-up ginecológico?",
        answer:
          "Preferentemente fuera de los días de sangrado menstrual abundante y sin haber aplicado óvulos, cremas o duchas vaginales en las 48 horas previas.",
      },
    ],
    relatedConditions: [
      "d-vph-cervical-y-verrugas-vulvares",
      "d-menopausia",
      "d-bartolinitis-e-infecciones-vaginales",
      "d-disfuncion-de-piso-pelvico-y-vaginismo",
      "d-endometriosis",
      "d-quistes-ovaricos",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/services/papanicolau.jpg",
    seo: {
      title: "Check-up Ginecológico en CDMX | Dra. Miroslava Castro",
      description:
        "Check-up ginecológico integral con Papanicolau y valoración especializada con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "check up ginecológico CDMX",
        "revisión ginecológica anual",
        "Papanicolau check up CDMX",
      ],
    },
  },
  {
    id: "s-tratamiento-para-incontinencia-urinaria",
    slug: "tratamiento-para-incontinencia-urinaria",
    name: "Tratamiento para Incontinencia Urinaria",
    description:
      "Abordaje uroginecológico especializado de los escapes de orina, desde rehabilitación del piso pélvico y manejo médico hasta procedimientos quirúrgicos de soporte uretral.",
    longDescription:
      "El tratamiento para incontinencia urinaria parte de una valoración uroginecológica que distingue entre incontinencia de esfuerzo, de urgencia o mixta, así como posibles trastornos del vaciamiento vesical. Según el diagnóstico, combina rehabilitación del piso pélvico, entrenamiento vesical, tratamiento farmacológico o procedimientos quirúrgicos mínimamente invasivos como cintas suburetrales.",
    type: "consultorio",
    duration: "Variable según el tipo de tratamiento",
    recoveryTime: "No aplica en manejo conservador",
    isPainful: false,
    benefits: [
      "Control o eliminación de las pérdidas involuntarias de orina",
      "Recuperación de la seguridad para hacer ejercicio y vida social",
      "Plan personalizado según el tipo exacto de incontinencia",
    ],
    postOpRecommendations: [],
    faqs: [
      {
        question: "¿En cuánto tiempo se nota mejoría con el tratamiento conservador?",
        answer:
          "Con rehabilitación dirigida y reeducación vesical constante, la mayoría de las pacientes percibe mejoría progresiva entre las 6 y 12 semanas.",
      },
      {
        question: "¿La incontinencia urinaria siempre requiere cirugía?",
        answer:
          "No. Gran parte de las pacientes mejora con manejo conservador o médico; la cirugía se reserva para incontinencia de esfuerzo que persiste pese al tratamiento inicial.",
      },
    ],
    relatedConditions: ["d-incontinencia-urinaria", "d-vejiga-hiperactiva"],
    lastReviewed: "2026-11-30",
    image: "/images/services/tratamiento-para-incontinencia-urinaria.jpg",
    seo: {
      title: "Tratamiento para Incontinencia Urinaria | CDMX",
      description:
        "Rehabilitación de piso pélvico y opciones quirúrgicas para la incontinencia urinaria con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "tratamiento incontinencia urinaria CDMX",
        "rehabilitación piso pélvico",
        "uroginecología CDMX",
      ],
    },
  },
  {
    id: "s-colocacion-de-pesarios",
    slug: "colocacion-de-pesarios",
    name: "Colocación de Pesarios",
    description:
      "Adaptación y seguimiento en consultorio de pesarios vaginales de silicón médico para corregir sin cirugía el prolapso de órganos pélvicos.",
    longDescription:
      "El pesario vaginal es un dispositivo flexible de silicón de grado médico que se coloca de forma indolora dentro de la vagina para dar soporte a la vejiga, el útero o el recto cuando existe prolapso de órganos pélvicos.En consulta se mide y prueba la talla y forma adecuadas para cada paciente, logrando aliviar de inmediato la sensación de bulto o presión pélvica sin necesidad de cirugía.",
    type: "consultorio",
    duration: "20 a 30 minutos",
    recoveryTime: "Inmediata",
    isPainful: false,
    benefits: [
      "Alivio inmediato de la sensación de bulto o peso vaginal sin cirugía",
      "Alternativa ideal para pacientes que desean evitar o posponer un quirófano",
      "Dispositivo discreto y cómodo cuando está correctamente medido",
    ],
    postOpRecommendations: [
      "Acudir a las revisiones periódicas programadas para limpieza y revisión de la mucosa vaginal",
      "Comunicar cualquier molestia al orinar o sensación de desplazamiento durante los primeros días de ajuste",
    ],
    faqs: [
      {
        question: "¿Se siente el pesario una vez colocado?",
        answer:
          "Un pesario de la talla correcta no debe causar dolor ni sentirse al caminar o sentarse; por eso la prueba de medición en consultorio es fundamental.",
      },
      {
        question: "¿Cada cuánto requiere revisión el pesario vaginal?",
        answer:
          "Se programa una primera revisión a las pocas semanas de colocarlo y posteriormente controles periódicos (o se enseña a la paciente a retirarlo y limpiarlo según el tipo de pesario).",
      },
    ],
    relatedConditions: ["d-prolapso-de-organos-pelvicos", "d-incontinencia-urinaria"],
    lastReviewed: "2026-11-30",
    image: "/images/services/tratamiento-para-prolapso-de-organos-pelvicos.jpg",
    seo: {
      title: "Colocación de Pesarios Vaginales | Uroginecología CDMX",
      description:
        "Medición, colocación y seguimiento de pesarios vaginales para prolapso de órganos pélvicos con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "colocación de pesarios CDMX",
        "pesario vaginal prolapso",
        "uroginecóloga pesarios",
      ],
    },
  },
  {
    id: "s-tratamiento-para-prolapso-de-organos-pelvicos",
    slug: "tratamiento-para-prolapso-de-organos-pelvicos",
    name: "Tratamiento para Prolapso de Órganos Pélvicos",
    description:
      "Valoración uroginecológica por compartimentos y plan integral para el descenso de vejiga, útero o recto, desde rehabilitación y pesarios hasta cirugía reconstructiva.",
    longDescription:
      "El tratamiento del prolapso de órganos pélvicos evalúa de forma específica qué estructura ha descendido (vejiga, útero, cúpula vaginal o recto) y cómo impacta la función urinaria, intestinal y sexual. Con ello se diseña un plan a medida que va desde el fortalecimiento del piso pélvico y la colocación de pesarios hasta la cirugía vaginal reconstructiva.",
    type: "consultorio",
    duration: "Variable según la modalidad elegida",
    recoveryTime: "Inmediata en manejo conservador; 3 a 6 semanas en cirugía",
    isPainful: false,
    benefits: [
      "Corrección anatómica y funcional del descenso pélvico",
      "Mejora del vaciamiento vesical e intestinal",
      "Opciones conservadoras y quirúrgicas adaptadas a cada paciente",
    ],
    postOpRecommendations: [],
    faqs: [
      {
        question: "¿Cómo sé qué grado de prolapso tengo?",
        answer:
          "Mediante una exploración uroginecológica en consultorio con medición estandarizada (POP-Q), que permite definir con exactitud el grado de descenso y el mejor tratamiento.",
      },
      {
        question: "¿Se puede tratar el prolapso conservando el útero?",
        answer:
          "Sí, tanto con manejo conservador (pesarios y rehabilitación) como con técnicas quirúrgicas seleccionadas, según las características clínicas de cada caso.",
      },
    ],
    relatedConditions: ["d-prolapso-de-organos-pelvicos"],
    lastReviewed: "2026-11-30",
    image: "/images/services/tratamiento-para-prolapso-de-organos-pelvicos.jpg",
    seo: {
      title: "Tratamiento para Prolapso de Órganos Pélvicos | CDMX",
      description:
        "Valoración y tratamiento integral del prolapso de órganos pélvicos con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: [
        "tratamiento prolapso pélvico CDMX",
        "uroginecología prolapso",
        "cirugía prolapso uterino",
      ],
    },
  },
  {
    id: "s-rejuvenecimiento-vaginal",
    slug: "rejuvenecimiento-vaginal",
    name: "Rejuvenecimiento Vaginal",
    description:
      "Tratamientos funcionales y regenerativos para restaurar la hidratación, elasticidad y trofismo del tejido vulvovaginal en casos de sequedad, atrofia o dispareunia.",
    longDescription:
      "El rejuvenecimiento vaginal desde el enfoque uroginecológico tiene un propósito primordialmente funcional: mejorar la calidad, lubricación, elasticidad y soporte de la mucosa vaginal y el tejido vulvar. Está indicado en mujeres con sequedad vaginal persistente, síndrome genitourinario de la menopausia, dolor en las relaciones sexuales (dispareunia) o laxitud tisular, empleando terapias regenerativas y funcionales adaptadas a cada paciente.",
    type: "consultorio",
    duration: "20 a 30 minutos por sesión",
    recoveryTime: "24 a 48 horas",
    isPainful: false,
    benefits: [
      "Restauración de la hidratación y elasticidad natural de la mucosa vaginal",
      "Disminución del dolor o ardor durante las relaciones sexuales",
      "Procedimiento ambulatorio en consultorio con rápida recuperación",
    ],
    postOpRecommendations: [
      "Evitar relaciones sexuales, albercas o inmersiones durante los días posteriores indicados",
      "Mantener las medidas de hidratación vulvovaginal recomendadas en consulta",
    ],
    faqs: [
      {
        question: "¿El rejuvenecimiento vaginal es solo estético o también médico?",
        answer:
          "En uroginecología su indicación principal es médica y funcional: tratar la sequedad vaginal, la atrofia de la menopausia, la dispareunia y las molestias urinarias leves asociadas.",
      },
      {
        question: "¿Es útil para mujeres que no pueden usar hormonas en la menopausia?",
        answer:
          "Sí. Las terapias regenerativas locales son una excelente alternativa para mejorar el tejido vaginal en pacientes que tienen contraindicada la terapia hormonal.",
      },
    ],
    relatedConditions: ["d-menopausia", "d-disfuncion-de-piso-pelvico-y-vaginismo"],
    lastReviewed: "2026-11-30",
    image: "/images/services/rejuvenecimiento-vaginal.jpg",
    seo: {
      title: "Rejuvenecimiento Vaginal Funcional | Uroginecología CDMX",
      description:
        "Tratamiento regenerativo para sequedad vaginal, atrofia y dolor en las relaciones sexuales con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "rejuvenecimiento vaginal CDMX",
        "tratamiento sequedad vaginal",
        "uroginecóloga rejuvenecimiento vaginal",
      ],
    },
  },
  {
    id: "s-tratamiento-para-menopausia",
    slug: "tratamiento-para-menopausia",
    name: "Tratamiento para Menopausia",
    description:
      "Acompañamiento médico de la perimenopausia y menopausia: control de bochornos, sequedad vaginal, deseo sexual disminuido y protección ósea y urogenital.",
    longDescription:
      "El tratamiento para la menopausia evalúa de manera integral tanto los síntomas vasomotores (bochornos, insomnio, cambios de ánimo) como los síntomas uroginecológicos y sexuales (sequedad vaginal, dispareunia, deseo sexual disminuido e infecciones urinarias repetidas). Se diseña un esquema individualizado con opciones hormonales o no hormonales seguras.",
    type: "consultorio",
    duration: "Seguimiento continuo",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Control de bochornos, sudoración nocturna e insomnio",
      "Mejoría de la sequedad vaginal, la vida íntima y el confort urinario",
      "Prevención y vigilancia de la salud ósea y metabólica",
    ],
    postOpRecommendations: [],
    faqs: [
      {
        question: "¿Es seguro el tratamiento hormonal en la menopausia?",
        answer:
          "En mujeres evaluadas oportunamente y sin contraindicaciones, la terapia hormonal ofrece un perfil seguro y grandes beneficios; cada esquema se ajusta a la historia clínica individual.",
      },
      {
        question: "¿También se atiende la baja de deseo sexual y la sequedad en esta consulta?",
        answer:
          "Sí. Son motivos centrales de la consulta de menopausia y uroginecología, y se abordan de forma directa con tratamientos locales y sistémicos.",
      },
    ],
    relatedConditions: ["d-menopausia", "d-infecciones-urinarias-recurrentes"],
    lastReviewed: "2026-11-30",
    image: "/images/services/tratamiento-para-menopausia.jpg",
    seo: {
      title: "Tratamiento para la Menopausia | Ginecóloga CDMX",
      description:
        "Atención integral de menopausia, bochornos, sequedad vaginal y deseo sexual disminuido con la Dra. Miroslava Castro en CDMX.",
      keywords: ["tratamiento menopausia CDMX", "terapia hormonal menopausia", "ginecóloga menopausia"],
    },
  },
  {
    id: "s-cirugia-vaginal",
    slug: "cirugia-vaginal",
    name: "Cirugía Vaginal",
    description:
      "Procedimientos quirúrgicos reconstructivos y ginecológicos realizados por vía vaginal para prolapso de órganos pélvicos, piso pélvico y patología vulvovaginal.",
    longDescription:
      "La cirugía vaginal es una de las áreas de mayor especialización de la uroginecología. Permite corregir el prolapso de órganos pélvicos (plastias vaginales anteriores y posteriores, fijación de cúpula, reconstrucción perineal), colocar cintas para incontinencia urinaria o resolver patología vulvovaginal como quistes de Bartolino, utilizando la vía natural sin cicatrices visibles en el abdomen.",
    type: "hospitalario",
    duration: "1 a 2.5 horas según el procedimiento",
    recoveryTime: "2 a 5 semanas según la cirugía realizada",
    isPainful: true,
    benefits: [
      "Abordaje por vía natural sin incisiones abdominales visibles",
      "Recuperación habitualmente más rápida y con menor dolor postoperatorio",
      "Restauración anatómica y funcional del piso pélvico",
    ],
    postOpRecommendations: [
      "Guardar reposo relativo y evitar cargar objetos pesados durante la cicatrización",
      "Evitar relaciones sexuales e inmersiones hasta el alta en revisión postoperatoria",
      "Evitar el estreñimiento para no ejercer presión sobre la reparación pélvica",
    ],
    technicalSpecs: {
      Tipo: "Hospitalario o ambulatorio según el procedimiento",
      Vía: "Vaginal / reconstructiva de piso pélvico",
    },
    faqs: [
      {
        question: "¿Qué cirugías se pueden realizar por vía vaginal?",
        answer:
          "Reparación de prolapso de vejiga o recto, histerectomía vaginal, reconstrucción del periné, cirugía antiincontinencia y procedimientos sobre glándula de Bartolino o paredes vaginales.",
      },
      {
        question: "¿La cirugía vaginal deja cicatrices visibles?",
        answer:
          "No deja cicatrices externas en el abdomen, ya que las incisiones quedan ocultas dentro de la mucosa vaginal, la cual tiene una excelente capacidad de cicatrización.",
      },
    ],
    relatedConditions: [
      "d-prolapso-de-organos-pelvicos",
      "d-incontinencia-urinaria",
      "d-bartolinitis-e-infecciones-vaginales",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/services/cirugia-vaginal.jpg",
    seo: {
      title: "Cirugía Vaginal y de Piso Pélvico | Uroginecología CDMX",
      description:
        "Cirugía vaginal reconstructiva para prolapso, incontinencia y patología vulvovaginal con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "cirugía vaginal CDMX",
        "cirugía de piso pélvico",
        "uroginecóloga cirugía vaginal",
      ],
    },
  },
  {
    id: "s-histerectomia",
    slug: "histerectomia",
    name: "Histerectomía Abierta y Laparoscópica",
    description:
      "Cirugía para la extirpación del útero mediante técnica laparoscópica de mínima invasión o vía abierta, indicada en miomatosis, adenomiosis o sangrado uterino refractario.",
    longDescription:
      "La histerectomía es la extirpación quirúrgica del útero y puede realizarse por vía laparoscópica (mínima invasión a través de pequeñas incisiones), abierta (abdominal) o vaginal, eligiendo la técnica más segura según el tamaño uterino y el diagnóstico. Se indica en padecimientos como miomatosis uterina sintomática, adenomiosis severa o sangrado uterino anormal que no responde a tratamientos conservadores.",
    type: "hospitalario",
    duration: "1.5 a 3 horas según la vía quirúrgica",
    recoveryTime: "2 a 3 semanas en vía laparoscópica; 4 a 6 semanas en vía abierta",
    isPainful: true,
    benefits: [
      "Solución definitiva del sangrado uterino anormal y del dolor por miomas o adenomiosis",
      "Opción laparoscópica de mínima invasión con recuperación más rápida",
      "Elección individualizada de la vía quirúrgica más segura para cada caso",
    ],
    postOpRecommendations: [
      "Reposo relativo y deambulación temprana asistida",
      "Evitar esfuerzos físicos y levantar peso durante el periodo de recuperación",
      "Acudir puntualmente a las consultas de seguimiento postoperatorio",
    ],
    technicalSpecs: {
      Tipo: "Hospitalario",
      Abordajes: "Laparoscópica, abierta (abdominal) y vaginal",
    },
    faqs: [
      {
        question: "¿Qué ventaja tiene la histerectomía laparoscópica frente a la abierta?",
        answer:
          "La vía laparoscópica se realiza con pequeñas incisiones, lo que suele traducirse en menor dolor postoperatorio, menor estancia en hospital y reincorporación más rápida; la vía abierta se reserva cuando el tamaño uterino u otras condiciones lo requieren.",
      },
      {
        question: "¿En una histerectomía siempre se quitan los ovarios?",
        answer:
          "No. Conservar o retirar los ovarios se decide de forma individualizada según la edad de la paciente y si los ovarios están sanos.",
      },
    ],
    relatedConditions: ["d-miomatosis-uterina", "d-adenomiosis-y-polipos-uterinos"],
    lastReviewed: "2026-11-30",
    image: "/images/services/histerectomia.jpg",
    seo: {
      title: "Histerectomía Abierta y Laparoscópica | CDMX",
      description:
        "Histerectomía laparoscópica y abierta para miomatosis, adenomiosis y sangrado uterino con la Dra. Miroslava Castro en CDMX.",
      keywords: [
        "histerectomía laparoscópica CDMX",
        "histerectomía abierta ginecóloga",
        "cirugía de útero CDMX",
      ],
    },
  },
  {
    id: "s-colposcopia",
    slug: "colposcopia",
    name: "Colposcopia",
    description:
      "Evaluación óptica de alta precisión del cuello uterino, vagina y vulva para diagnosticar y dar seguimiento a lesiones por VPH cervical y verrugas vulvares.",
    longDescription:
      "La colposcopia emplea un microscopio clínico con iluminación especializada para examinar con aumento el cérvix, la vagina y la vulva tras aplicar soluciones reveladoras. Es el estudio indispensable para localizar lesiones por VPH cervical, evaluar un Papanicolau anormal, revisar verrugas vulvares y, si es necesario, tomar una biopsia dirigida del sitio exacto.",
    type: "consultorio",
    duration: "15 a 20 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Identificación precisa de lesiones por VPH no visibles a simple vista",
      "Permite dirigir una biopsia exactamente a la zona sospechosa si hace falta",
    ],
    postOpRecommendations: [],
    faqs: [
      {
        question: "¿Duele realizarse una colposcopia?",
        answer:
          "No es un estudio doloroso; la colocación del espejo vaginal es igual a la de un Papanicolau y las soluciones que se aplican solo pueden dar una ligera sensación de frescura o ardor leve.",
      },
      {
        question: "¿Cuándo está indicada la colposcopia?",
        answer:
          "Ante un resultado alterado en el Papanicolau, prueba de VPH positiva, presencia de verrugas vulvares o sangrado cervical al contacto.",
      },
    ],
    relatedConditions: ["d-vph-cervical-y-verrugas-vulvares"],
    lastReviewed: "2026-11-30",
    image: "/images/services/colposcopia.jpg",
    seo: {
      title: "Colposcopia y Detección de VPH | Ginecóloga CDMX",
      description:
        "Colposcopia diagnóstica para VPH cervical, verrugas vulvares y seguimiento de Papanicolau con la Dra. Miroslava Castro en CDMX.",
      keywords: ["colposcopia CDMX", "colposcopia VPH", "ginecóloga colposcopia"],
    },
  },
  {
    id: "s-ecografia",
    slug: "ecografia",
    name: "Ecografía Ginecológica",
    description:
      "Ultrasonido pélvico o transvaginal en consultorio para el diagnóstico de sangrado uterino anormal, miomas, adenomiosis, pólipos, endometriosis y quistes de ovario.",
    longDescription:
      "La ecografía ginecológica (pélvica o transvaginal) permite visualizar en tiempo real el útero, el grosor del endometrio, el miometrio, los ovarios y el vaciamiento vesical. Es la herramienta central en consulta para estudiar el sangrado uterino anormal, diagnosticar miomatosis, adenomiosis, pólipos uterinos y quistes de ovario, así como medir orina residual en uroginecología.",
    type: "consultorio",
    duration: "15 a 20 minutos",
    recoveryTime: "No aplica",
    isPainful: false,
    benefits: [
      "Diagnóstico inmediato durante la misma consulta",
      "Estudio seguro, sin radiación y de alta resolución",
      "Útil tanto para patología uterina/ovárica como para medir vaciamiento vesical",
    ],
    postOpRecommendations: [],
    faqs: [
      {
        question: "¿Qué detecta la ecografía ginecológica?",
        answer:
          "Permite identificar miomas, pólipos endometriales, signos de adenomiosis, quistes de ovario y engrosamientos del endometrio.",
      },
      {
        question: "¿Duele el ultrasonido transvaginal?",
        answer:
          "No debe doler; se utiliza un transductor delgado con cubierta estéril y gel lubricante. Si existe hipertonía o dolor vulvovaginal se adapta la valoración con total cuidado.",
      },
    ],
    relatedConditions: [
      "d-miomatosis-uterina",
      "d-adenomiosis-y-polipos-uterinos",
      "d-endometriosis",
      "d-quistes-ovaricos",
      "d-infecciones-urinarias-recurrentes",
    ],
    lastReviewed: "2026-11-30",
    image: "/images/services/ecografia.jpg",
    seo: {
      title: "Ecografía Ginecológica en CDMX | Ultrasonido Pélvico",
      description:
        "Diagnóstico por ecografía pélvica y transvaginal de miomas, pólipos, adenomiosis y quistes de ovario en Ciudad de México.",
      keywords: ["ecografía ginecológica CDMX", "ultrasonido transvaginal", "ginecóloga ecografía"],
    },
  },
  {
    id: "s-biopsia-de-cervix",
    slug: "biopsia-de-cervix",
    name: "Biopsia de Cérvix",
    description:
      "Toma dirigida de una pequeña muestra del cuello uterino bajo visión colposcópica para confirmar el grado de lesiones asociadas a VPH cervical.",
    longDescription:
      "La biopsia de cérvix consiste en obtener un fragmento milimétrico de tejido del cuello uterino de la zona identificada durante la colposcopia, para su estudio por patología. Permite confirmar con certeza si existe una lesión por VPH cervical y definir si solo requiere vigilancia o un tratamiento conservador.",
    type: "consultorio",
    duration: "10 a 15 minutos",
    recoveryTime: "24 a 48 horas",
    isPainful: true,
    benefits: [
      "Confirmación histológica exacta de lesiones por VPH cervical",
      "Procedimiento ambulatorio rápido realizado en consultorio",
    ],
    postOpRecommendations: [
      "Evitar relaciones sexuales, tampones y duchas vaginales durante los días indicados",
      "Es normal presentar un manchado escaso los primeros días tras la toma",
    ],
    faqs: [
      {
        question: "¿Por qué es necesaria la biopsia si ya me hicieron colposcopia?",
        answer:
          "La colposcopia localiza visualmente el área con cambios celulares, pero la biopsia confirma en microscopio el grado exacto de la lesión para no sobretratar ni subestimar el hallazgo.",
      },
      {
        question: "¿Qué se siente durante la biopsia de cérvix?",
        answer:
          "Un pellizco o cólico breve de pocos segundos en el momento de tomar la muestra, que cede rápidamente.",
      },
    ],
    relatedConditions: ["d-vph-cervical-y-verrugas-vulvares"],
    lastReviewed: "2026-11-30",
    image: "/images/services/biopsia-de-cervix.jpg",
    seo: {
      title: "Biopsia de Cérvix | Estudio de VPH en CDMX",
      description:
        "Biopsia de cuello uterino guiada por colposcopia para diagnóstico preciso de VPH cervical con la Dra. Miroslava Castro en CDMX.",
      keywords: ["biopsia de cérvix CDMX", "biopsia cuello uterino VPH", "ginecóloga biopsia"],
    },
  },
  {
    id: "s-biopsia-de-endometrio",
    slug: "biopsia-de-endometrio",
    name: "Biopsia de Endometrio",
    description:
      "Estudio en consultorio del revestimiento interno del útero, indicado en el abordaje diagnóstico del sangrado uterino anormal, pólipos o sangrado posmenopáusico.",
    longDescription:
      "La biopsia de endometrio toma una muestra del tejido que recubre el interior del útero mediante una cánula fina y flexible en consultorio. Es un paso clave en el estudio del sangrado uterino anormal, engrosamiento endometrial o sangrado después de la menopausia, permitiendo descartar hiperplasia o patología endometrial antes de indicar el tratamiento definitivo.",
    type: "consultorio",
    duration: "5 a 10 minutos",
    recoveryTime: "24 horas de molestia leve tipo cólico",
    isPainful: true,
    benefits: [
      "Diagnóstico preciso de la causa del sangrado uterino anormal",
      "Procedimiento ambulatorio en consultorio sin requerir quirófano",
    ],
    postOpRecommendations: [
      "Esperar un cólico leve o manchado escaso durante las primeras 24 a 48 horas",
      "Evitar relaciones sexuales según la indicación médica",
    ],
    faqs: [
      {
        question: "¿Cuándo se indica una biopsia de endometrio?",
        answer:
          "Ante sangrado uterino anormal persistente, sangrado en la posmenopausia o cuando la ecografía muestra un endometrio engrosado que requiere estudio histológico.",
      },
      {
        question: "¿Requiere hospitalización?",
        answer:
          "No. Se realiza directamente en el consultorio en pocos minutos y la paciente regresa a casa el mismo día.",
      },
    ],
    relatedConditions: ["d-adenomiosis-y-polipos-uterinos", "d-miomatosis-uterina"],
    lastReviewed: "2026-11-30",
    image: "/images/services/biopsia-de-endometrio.jpg",
    seo: {
      title: "Biopsia de Endometrio | Sangrado Uterino Anormal CDMX",
      description:
        "Estudio del endometrio ante sangrado uterino anormal con la Dra. Miroslava Castro en Ciudad de México.",
      keywords: ["biopsia de endometrio CDMX", "sangrado uterino anormal estudio", "ginecóloga biopsia"],
    },
  },
];
