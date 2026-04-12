
import { Speaker, Axis } from './types';

export const SPEAKERS: Speaker[] = [
  // Keynotes
  {
    id: 'k1',
    name: 'Charles Zuker, PhD',
    role: 'Neurobiólogo sensorial, Universidad de Columbia / HHMI',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1772717186/Bild_1_hsvbnm.png',
    bio: 'Charles Zuker es neurobiólogo sensorial y profesor en la Universidad de Columbia. Su investigación se centra en la percepción del gusto y cómo el cerebro procesa los sabores. Es investigador del Howard Hughes Medical Institute (HHMI).'
  },
  {
    id: 'k2',
    name: 'Ferran Adrià',
    role: 'Chef pionero de la cocina molecular, elBullifoundation',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1775932773/Ferran_Adri%C3%A1_-_Chef_pionero_de_la_cocina_molecular_fhnupp.png',
    bio: 'Referente mundial de la gastronomía y la innovación disruptiva. Fundador de elBullifoundation, revolucionó la cocina contemporánea con técnicas de cocina molecular. Considerado uno de los chefs más influyentes del mundo.'
  },
  {
    id: 'k3',
    name: 'Agustín Ibáñez',
    role: 'Director BrainLat UAI, experto en neurociencia cognitiva',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718563/Agustín_Ibañez._Director_BrainLat_UAI_pxdx7q',
    bio: 'Director del centro BrainLat de la Universidad Adolfo Ibáñez. Experto internacional en neurociencia cognitiva, trabaja en la intersección entre neurociencia, inteligencia artificial y trastornos neurodegenerativos.'
  },
  {
    id: 'k4',
    name: 'Jordan Squair, PhD',
    role: 'Investigador en Neuroprótesis y Medicina Regenerativa, EPFL',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718562/Jordan_Squair_MD_PhD_es_un_neurofisi%C3%B3logo_traslacional_h2bxah.png',
    bio: 'Investigador en neurofisiología traslacional en la École Polytechnique Fédérale de Lausanne (EPFL). Su trabajo se centra en neuroprótesis y medicina regenerativa para restaurar funciones neurológicas.'
  },
  // Referentes nacionales
  {
    id: 'n1',
    name: 'Nicolás Jiménez',
    role: 'CEO Kinesix XR',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718557/Nicolás_Jímenez._CEO_Kinesix_XR_we2zwz',
    bio: 'CEO de Kinesix XR, empresa enfocada en tecnologías de realidad extendida para rehabilitación y entrenamiento. Pionero en el desarrollo de soluciones XR para el sector salud en Chile.'
  },
  {
    id: 'n2',
    name: 'Matías Zañartu',
    role: 'Co-founder Lanek, Prof. UTFSM',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718557/Matías_Zañartu._Co-founder_Lanek_Prof._Universidad_Técnica_Federica_Santa_María._v8prsd',
    bio: 'Co-founder de Lanek y profesor en la Universidad Técnica Federico Santa María. Experto en innovación tecnológica y desarrollo de soluciones de ingeniería para problemas complejos.'
  },
  {
    id: 'n3',
    name: 'Carla Contreras',
    role: 'Fonoaudióloga, Dra. en Psicología Cognitiva',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718556/Carla_Contreras._Fonoaudiologa_Dra_en_psicología_cognitiva_experimental._lqp4tb',
    bio: 'Doctora en Psicología Cognitiva Experimental. Su investigación se centra en cognitivo-lingüística y trastornos del neurodesarrollo. Integrante del laboratorio de neurociencia cognitiva.'
  },
  {
    id: 'n4',
    name: 'Guillermo Droppelmann',
    role: 'Teaching assistant Harvard University | Investigador MEDS',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718556/Guillermo_Droppelmann._Teaching_asistant_Harvard_University._Encargado_de_Investigación_de_MEDS._brkdjn',
    bio: 'Teaching Assistant en Harvard University e investigador en MEDS (Modelos Econométricos de Desarrollo Sostenible). Su trabajo combina economía, sostenibilidad y políticas públicas.'
  },
  {
    id: 'n5',
    name: 'David Bravo',
    role: 'CEO Pannez Therapeutics',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718556/David_Bravo._CEO_Pannez_Therapeutics_naconl',
    bio: 'CEO de Pannez Therapeutics, empresa de biotecnología enfocada en el desarrollo de terapias innovadoras para enfermedades neurodegenerativas.'
  },
  {
    id: 'n6',
    name: 'Carolina del Carmen Añazco',
    role: 'Investigadora principal Lab. Bioquímica Nutricional',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718556/Carolina_del_Carmen_Añazco._Investigadora_principal_del_Laboratorio_de_Bioquímica_Nutricional_irw3n5',
    bio: 'Investigadora principal del Laboratorio de Bioquímica Nutricional. Su investigación se centra en nutrición, metabolismo y seguridad alimentaria.'
  },
  {
    id: 'n7',
    name: 'Karol Ramírez',
    role: 'Ref. Técnico Chile Sin Cáncer | Dir. Oncoactivate',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718555/Karol_Ram%C3%ADrez._Referente_T%C3%A9cnico_Fundaci%C3%B3n_Chile_Sin_C%C3%A1ncer_Directora_t%C3%A9cnica_Oncoactivate_yrj34d.jpg',
    bio: 'Referente Técnico de la Fundación Chile Sin Cáncer y Director Técnico de Oncoactivate. Experta en prevención del cáncer y activación comunitaria en salud.'
  },
  {
    id: 'n8',
    name: 'Cristina Perdomo',
    role: 'Dra. Tecnologías de Asistencia | Prevención Riesgos',
    image: 'https://res.cloudinary.com/dfvfy8tqk/image/upload/v1769718556/Cristina_Perdomo._Dra._en_Tecnologías_de_Asistencia._Master_Prevención_de_Riesgos_Laborales_nyidim',
    bio: 'Doctora en Tecnologías de Asistencia y Magíster en Prevención de Riesgos Laborales. Su trabajo se enfoca en tecnologías asistivas y seguridad ocupacional.'
  }
];

export const THEMATIC_LINES = [
  "Neurorrehabilitación",
  "Robótica y neuroprótesis",
  "Electroestimulación",
  "Interfaz cerebro computador",
  "Biosensores y biomarcadores",
  "Rendimiento deportivo",
  "Innovación social",
  "Gestión en innovación",
  "Innovación alimentaria",
  "Innovación endémica",
  "Inclusión de género",
  "Ciencia de datos",
  "Biomateriales"
];

export const TIMELINE = [
  { month: 'Marzo', title: 'Lanzamiento', desc: 'Presentación del desafío USS-Teletón' },
  { month: 'Abril', title: 'Postulaciones', desc: 'Etapa de formación de equipos interdisciplinarios' },
  { month: 'Mayo', title: 'Selección', desc: 'Se eligen 5 equipos por región sede' },
  { month: 'Julio', title: 'Identificación', desc: 'Kick off y definición de problemas territoriales' },
  { month: 'Agosto', title: 'Prototipado', desc: 'Segunda sesión de trabajo y creación de soluciones' },
  { month: 'Septiembre', title: 'Validación', desc: 'Pruebas en contexto de laboratorio' },
  { month: 'Octubre', title: 'Demo Day', desc: 'Gran final en Congreso Fronteras en Innovación' }
];
