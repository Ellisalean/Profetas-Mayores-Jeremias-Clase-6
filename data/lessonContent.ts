
import { Lesson } from '../types';

export const COUNSELING_LESSON: Lesson = {
  id: "jeremiah-clase-6",
  title: "Jeremías: El Dilema del Profeta",
  subtitle: "¿Fidelidad Radical o Supervivencia Social?",
  totalSlides: 8,
  duration: "40 min",
  objectives: [
    "Analizar el conflicto ético de ser una voz profética en un mundo de ecos.",
    "Comprender el contexto del llamado de Jeremías como 'niño'.",
    "Diferenciar entre las cisternas rotas y la fuente de agua viva.",
    "Explorar la promesa de la 'ciudad fortificada' como estructura interna."
  ],
  slides: [
    {
      id: "slide-1",
      type: "intro",
      title: "Jeremías",
      subtitle: "¿Fidelidad Radical o Supervivencia Social?",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/cfd2a316-4f0d-4b15-91aa-f7f625c9aa6c_rw_1920.jpg?h=1099b9e0a555c84d60c159bfd6b20ff7",
        position: "background",
        effect: "overlay-dark"
      },
      content: "El conflicto ético de ser una voz en un mundo de ecos.    ¿Qué significa ser fiel cuando la verdad incomoda a todos?"
    },
    {
      id: "slide-2",
      type: "hermeneutics",
      title: "El Perfil del 'Niño'",
      visual: {
        type: "image",
        source: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/5be3b7dd-952a-4309-b38d-e5bc92b6254c_rw_1920.jpg?h=7e2a8a0b1fd62939729886bfd31840d9",
        position: "left"
      },
      content: "Jeremías es llamado 10 años 'antes de tiempo'. Su identidad y el choque generacional.",
      interaction: {
        type: "click-reveal",
        revealItems: [
          {
            title: "Identidad Sacerdotal",
            text: "Sacerdote de Anatot (suburbio de Jerusalén).",
            icon: "User",
            longContent: "Jeremías nació en Anatot, una ciudad asignada a los sacerdotes en el territorio de Benjamín. Como hijo de Hilcías, su destino natural era el servicio en el Templo de Jerusalén. Sin embargo, su llamado profético lo sacó de la comodidad de su casta para convertirlo en una voz de confrontación. Vivir en Anatot significaba estar lo suficientemente cerca de Jerusalén para conocer su corrupción, pero lo suficientemente lejos para mantener una perspectiva crítica e independiente."
          },
          {
            title: "El Llamado Temprano",
            text: "Aproximadamente 20 años de edad.",
            icon: "Baby",
            longContent: "La palabra hebrea 'na’ar' (niño/joven) sugiere que Jeremías tenía unos 20 años cuando Dios lo llamó. En una cultura donde la sabiduría se asociaba estrictamente con la vejez y los levitas no iniciaban su ministerio hasta los 30, este llamado era un choque generacional y administrativo. Jeremías se sintió inadecuado y asustado, pero Dios invalidó su excusa de juventud, recordándole que su identidad no dependía de su edad, sino de haber sido 'apartado' antes de nacer."
          }
        ]
      }
    },
    {
      id: "slide-3",
      type: "tabs-reveal",
      title: "El Diagnóstico Espiritual",
      subtitle: "Cisternas vs. Fuente (Cap. 2-3)",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/water/1920/1080",
        position: "background"
      },
      interaction: {
        type: "tabs-reveal",
        revealItems: [  
          {
            title: "La Fuente",
            text: "Abandonar la fuente de agua viva.",
            icon: "Droplets",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/45039f13-9601-4751-99b4-4a02166ce8ac_rw_1920.jpg?h=a1c8d655008ed461f70ea7f77b2d3193",
            longContent: "Dios se presenta como la fuente inagotable. El pecado de Judá no fue solo hacer lo malo, sino dejar lo bueno. 'Me dejaron a mí, fuente de agua viva' (Jer. 2:13)."
          },
          {
            title: "Las Cisternas",
            text: "Cavar cisternas rotas que no retienen agua.",
            icon: "XCircle",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/60480769-3acc-4e42-82a6-6c6e90e860d4_rw_1920.jpg?h=c5aaf46d1fc398209cb4146c50daa4bc",
            longContent: "Representan las alianzas políticas con Egipto y Asiria. Es el esfuerzo humano por buscar seguridad fuera de Dios. Son 'rotas' porque, a pesar del trabajo de cavarlas, no cumplen su propósito."
          }
        ]
      }
    },
    {
      id: "slide-4",
      type: "info-menu-reveal",
      title: "El Conflicto Ético",
      subtitle: "El Dilema de Anatot",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/conflict/1920/1080",
        position: "left"
      },
      interaction: {
        type: "menu-reveal",
        revealItems: [
          {
            title: "La Palabra",
            text: "La Olla Hirviente: La ciudad será destruida.",
            icon: "Flame",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/78f192b4-32c6-4614-87cb-88f83243c89c_rw_1200.jpg?h=1780fec08b8c2eb1491571b6ccae7c68",
            longContent: "La visión de la olla hirviente que se vuelca desde el norte simbolizaba el juicio inminente. Jeremías debía anunciar que la paz era una ilusión y que el castigo venía."
          },
          {
            title: "La Consecuencia",
            text: "Visto como traidor y pérdida de amigos.",
            icon: "UserX",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/b23ef45a-2755-4c60-bd9c-a22a01512899_rw_1920.jpg?h=7f3d1550dbb460b47d98322394a01a6d",
            longContent: "Hablar la verdad significaba ser tildado de traidor a la patria. Sus propios vecinos de Anatot conspiraron contra él. El costo de la fidelidad fue la soledad social."
          },
          {
            title: "La Presión",
            text: "Falsos profetas diciendo 'Paz, paz'.",
            icon: "MessageSquare",
            image: "https://cdn.myportfolio.com/d435fa58-d32c-4141-8a15-0f2bfccdea41/43d61998-d291-4d03-b215-eae831b9ccb0_rw_1200.jpg?h=3ff9d77f36708826b058143dd567c651",
            longContent: "Mientras Jeremías clamaba 'Guerra', los profetas oficiales calmaban al pueblo. ¿Es ético callar para mantener la paz social, o es obligatorio hablar aunque cause caos?"
          }
        ]
      }
    },
    {
      id: "slide-5",
      type: "grid-cards",
      title: "Investigación y Resolución",
      subtitle: "Dinámica de Equipos",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/research/1920/1080",
        position: "background"
      },
      interaction: {
        type: "grid-cards",
        revealItems: [
          {
            title: "Equipo 1: La Resistencia",
            text: "Diseñen un 'Manual de Supervivencia Espiritual'.",
            icon: "Shield",
            longContent: "Lean Cap. 1:17-19 y Cap. 5:1. ¿Cómo se sostiene uno cuando Dios es el único apoyo? La fidelidad radical requiere una dependencia absoluta en la promesa de Dios de estar con nosotros."
          },
          {
            title: "Equipo 2: El Mapa de Riesgos",
            text: "Identifiquen el costo emocional de Jeremías.",
            icon: "Heart",
            longContent: "Lean Cap. 4:19-31. ¿Cómo manejar el dolor de ver a otros sufrir por decisiones que tú les advertiste que no tomaran? Jeremías es el 'profeta llorón' porque su corazón se quebranta por su pueblo."
          }
        ]
      }
    },
    {
      id: "slide-6",
      type: "stepped-overlay",
      title: "La Ciudad Fortificada",
      subtitle: "La Promesa de Dios (Jer. 1:18-19)",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/fortress/1920/1080",
        position: "background"
      },
      interaction: {
        type: "stepped-reveal",
        revealItems: [
          {
            title: "Columna de Hierro",
            text: "Te he puesto como ciudad fortificada.",
            icon: "Lock",
            image: "https://i.bssl.es/porconocer/2012/11/murallas-%C3%A1vila-1.jpg",
            longContent: "Dios no le prometió que no habría conflicto; le prometió que el conflicto no lo vencería. La fidelidad te da una estructura interna (hierro y bronce) para soportar la presión externa."
          },
          {
            title: "Pelearán contra ti",
            text: "Pero no te vencerán.",
            icon: "Sword",
            image: "https://presenciapr.com/wp-content/uploads/2023/07/proteccion-divina-150723.jpeg",
            longContent: "La presencia de Dios no es ausencia de batalla, sino garantía de victoria. 'Porque yo estoy contigo, dice Jehová, para librarte'. La seguridad del profeta no estaba en su entorno, sino en su Llamador."
          }
        ]
      }
    },
    {
      id: "slide-7",
      type: "quiz",
      title: "Evaluación de la Clase 6",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/quiz/1920/1080",
        position: "right"
      },
      interaction: {
        type: "multiple-choice",
        options: [
          {
            id: "q1",
            label: "¿Qué simbolizaba la 'olla hirviente' en la visión de Jeremías?",
            options: [
              { id: "a1", label: "Prosperidad económica.", isCorrect: false, feedback: "Incorrecto. La olla hirviente era un símbolo de juicio." },
              { id: "a2", label: "Juicio viniendo desde el norte.", isCorrect: true, feedback: "¡Correcto! Representaba la invasión de Babilonia que vendría por el norte." },
              { id: "a3", label: "El hambre en el desierto.", isCorrect: false, feedback: "Incorrecto. Se refería específicamente a la invasión militar." }
            ]
          },
          {
            id: "q2",
            label: "¿Cuál fue el principal pecado de Judá según el capítulo 2?",
            options: [
              { id: "b1", label: "No construir suficientes templos.", isCorrect: false, feedback: "Incorrecto. El problema no era la falta de templos, sino la idolatría." },
              { id: "b2", label: "Abandonar la fuente de agua viva y cavar cisternas rotas.", isCorrect: true, feedback: "¡Exacto! Dejaron a Dios por alianzas políticas y dioses falsos que no podían salvarlos." },
              { id: "b3", label: "Huir a Egipto sin permiso.", isCorrect: false, feedback: "Incorrecto. Eso ocurrió mucho después, al final de su ministerio." }
            ]
          }
        ]
      }
    },
    {
      id: "slide-8",
      type: "completion",
      title: "Clase 6 Completada",
      subtitle: "Fidelidad en el Conflicto",
      visual: {
        type: "image",
        source: "https://picsum.photos/seed/end/1920/1080",
        position: "background",
        effect: "vignette"
      },
      content: "¿Qué terreno necesitas limpiar hoy? ¿Qué 'cisterna rota' estás listo para dejar de reparar hoy mismo para volver a la Fuente? La fidelidad radical comienza con una decisión personal."
    }
  ]
};

