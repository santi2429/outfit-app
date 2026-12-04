// Datos fijos: estilos, prendas, colores, test y palabras clave del calendario.

const STYLES = {
  oldmoney: { name: 'Old money', desc: 'Clásico, elegante y discreto. Neutros, buenas telas y cortes a la medida.',
    colors: ['blanco', 'crema', 'beige', 'camel', 'cafe', 'azulmarino', 'gris', 'celeste', 'verdeoliva'],
    fits: ['slim', 'regular'], formal: 2,
    keys: ['Camisa oxford', 'Polo de punto', 'Chino beige', 'Suéter de cuello redondo', 'Mocasines café', 'Blazer azul marino'],
    aff: { camisa: 1, polo: 1, sueter: 1, cuellotortuga: .8, camiseta: .45, hoodie: .05, chino: 1, tela: 1, jean: .5, cargo: .05, jogger: .05, short: .4, mocasines: 1, formales: .9, tenis: .55, tenisllamativos: .05, botas: .5, chelsea: .8, blazer: 1, cardigan: .9, abrigo: .9, chaqueta: .6, sobrecamisa: .6, deportiva: .05, reloj: 1, cinturon: .9, gorra: .1, cadena: .2, gafas: .7 } },
  minimal: { name: 'Minimalista', desc: 'Pocas prendas, colores sobrios y líneas limpias. Nada sobra.',
    colors: ['blanco', 'negro', 'gris', 'grisoscuro', 'beige', 'crema', 'azulmarino', 'denim'],
    fits: ['regular', 'relaxed', 'slim'], formal: 1,
    keys: ['Camiseta blanca lisa', 'Camiseta negra lisa', 'Jean recto oscuro', 'Pantalón negro', 'Tenis blancos lisos', 'Abrigo gris'],
    aff: { camisa: .8, polo: .6, sueter: .9, cuellotortuga: 1, camiseta: 1, hoodie: .4, chino: .8, tela: .8, jean: .9, cargo: .2, jogger: .3, short: .5, mocasines: .7, formales: .6, tenis: 1, tenisllamativos: .1, botas: .6, chelsea: .9, blazer: .7, cardigan: .7, abrigo: 1, chaqueta: .7, sobrecamisa: .9, deportiva: .2, reloj: .9, cinturon: .6, gorra: .3, cadena: .4, gafas: .6 } },
  street: { name: 'Streetwear', desc: 'Urbano, cómodo y con actitud. Siluetas amplias y tenis protagonistas.',
    colors: ['negro', 'blanco', 'gris', 'grisoscuro', 'denim', 'rojo', 'verde', 'naranja', 'morado', 'amarillo', 'beige'],
    fits: ['oversize', 'boxy', 'relaxed'], formal: 0,
    keys: ['Hoodie oversize', 'Camiseta boxy gráfica', 'Cargo', 'Jean ancho', 'Tenis llamativos', 'Gorra'],
    aff: { camisa: .3, polo: .2, sueter: .5, cuellotortuga: .2, camiseta: 1, hoodie: 1, chino: .2, tela: .05, jean: .9, cargo: 1, jogger: .7, short: .7, mocasines: .05, formales: 0, tenis: .8, tenisllamativos: 1, botas: .5, chelsea: .2, blazer: .1, cardigan: .3, abrigo: .4, chaqueta: .9, sobrecamisa: .7, deportiva: .7, reloj: .5, cinturon: .3, gorra: 1, cadena: 1, gafas: .6 } },
  smart: { name: 'Smart casual', desc: 'Arreglado sin ser formal. Sirve para la oficina y para salir.',
    colors: ['blanco', 'celeste', 'azul', 'azulmarino', 'gris', 'beige', 'cafe', 'negro', 'denim'],
    fits: ['slim', 'regular'], formal: 2,
    keys: ['Camisa celeste', 'Chino azul marino', 'Blazer sin estructura', 'Botines café', 'Polo negro', 'Cinturón de cuero'],
    aff: { camisa: 1, polo: .9, sueter: .8, cuellotortuga: .8, camiseta: .5, hoodie: .1, chino: 1, tela: .9, jean: .8, cargo: .1, jogger: .1, short: .3, mocasines: .9, formales: .7, tenis: .7, tenisllamativos: .1, botas: .6, chelsea: 1, blazer: 1, cardigan: .7, abrigo: .8, chaqueta: .7, sobrecamisa: .7, deportiva: .1, reloj: 1, cinturon: 1, gorra: .1, cadena: .2, gafas: .6 } },
  sport: { name: 'Athleisure', desc: 'Deportivo y práctico. Ropa cómoda que se ve bien fuera del gimnasio.',
    colors: ['negro', 'gris', 'grisoscuro', 'blanco', 'azulmarino', 'verde', 'azul', 'rojo'],
    fits: ['regular', 'relaxed', 'slim'], formal: 0,
    keys: ['Jogger negro', 'Hoodie gris', 'Chaqueta deportiva', 'Tenis de running', 'Camiseta técnica', 'Gorra'],
    aff: { camisa: .1, polo: .4, sueter: .4, cuellotortuga: .1, camiseta: 1, hoodie: 1, chino: .2, tela: 0, jean: .4, cargo: .6, jogger: 1, short: 1, mocasines: 0, formales: 0, tenis: 1, tenisllamativos: .8, botas: .1, chelsea: .05, blazer: 0, cardigan: .1, abrigo: .3, chaqueta: .6, sobrecamisa: .3, deportiva: 1, reloj: .8, cinturon: .1, gorra: .9, cadena: .3, gafas: .7 } },
  vintage: { name: 'Vintage', desc: 'Inspirado en otras décadas. Tonos tierra, texturas y prendas con historia.',
    colors: ['cafe', 'camel', 'crema', 'mostaza', 'verdeoliva', 'vinotinto', 'denim', 'beige', 'naranja'],
    fits: ['relaxed', 'regular', 'boxy'], formal: 1,
    keys: ['Camisa de pana', 'Suéter de lana', 'Jean recto clásico', 'Chaqueta de cuero', 'Botas café', 'Cardigan'],
    aff: { camisa: .9, polo: .6, sueter: 1, cuellotortuga: .7, camiseta: .6, hoodie: .3, chino: .7, tela: .6, jean: 1, cargo: .4, jogger: .1, short: .4, mocasines: .7, formales: .4, tenis: .6, tenisllamativos: .3, botas: 1, chelsea: .8, blazer: .6, cardigan: 1, abrigo: .7, chaqueta: 1, sobrecamisa: .9, deportiva: .3, reloj: .8, cinturon: .8, gorra: .4, cadena: .5, gafas: .9 } }
};

// cat: arriba | abajo | zapatos | capa | accesorio. f = formalidad 0 (casual) a 3 (formal). w = abrigo que da.
const TYPES = {
  camiseta: { n: 'Camiseta', cat: 'arriba', f: 0 }, polo: { n: 'Polo', cat: 'arriba', f: 1 },
  camisa: { n: 'Camisa', cat: 'arriba', f: 2 }, sueter: { n: 'Suéter', cat: 'arriba', f: 1, w: 1 },
  cuellotortuga: { n: 'Cuello tortuga', cat: 'arriba', f: 2, w: 1 }, hoodie: { n: 'Hoodie', cat: 'arriba', f: 0, w: 1 },
  jean: { n: 'Jean', cat: 'abajo', f: 1 }, chino: { n: 'Chino', cat: 'abajo', f: 2 },
  tela: { n: 'Pantalón de tela', cat: 'abajo', f: 3 }, cargo: { n: 'Cargo', cat: 'abajo', f: 0 },
  jogger: { n: 'Jogger', cat: 'abajo', f: 0 }, short: { n: 'Short / bermuda', cat: 'abajo', f: 0 },
  tenis: { n: 'Tenis', cat: 'zapatos', f: 1 }, tenisllamativos: { n: 'Tenis llamativos', cat: 'zapatos', f: 0 },
  mocasines: { n: 'Mocasines', cat: 'zapatos', f: 2 }, formales: { n: 'Zapatos formales', cat: 'zapatos', f: 3 },
  botas: { n: 'Botas', cat: 'zapatos', f: 1 }, chelsea: { n: 'Chelsea / botines', cat: 'zapatos', f: 2 },
  chaqueta: { n: 'Chaqueta', cat: 'capa', f: 1, w: 2 }, sobrecamisa: { n: 'Sobrecamisa', cat: 'capa', f: 1, w: 1 },
  blazer: { n: 'Blazer', cat: 'capa', f: 3, w: 1 }, abrigo: { n: 'Abrigo', cat: 'capa', f: 2, w: 3 },
  cardigan: { n: 'Cardigan', cat: 'capa', f: 2, w: 1 }, deportiva: { n: 'Chaqueta deportiva', cat: 'capa', f: 0, w: 1 },
  reloj: { n: 'Reloj', cat: 'accesorio', f: 2 }, cinturon: { n: 'Cinturón', cat: 'accesorio', f: 2 },
  gorra: { n: 'Gorra', cat: 'accesorio', f: 0 }, cadena: { n: 'Cadena', cat: 'accesorio', f: 0 },
  gafas: { n: 'Gafas de sol', cat: 'accesorio', f: 1 },
  banio: { n: 'Pantaloneta de baño', cat: 'abajo', f: 0, swim: 1 }, chanclas: { n: 'Sandalias / chanclas', cat: 'zapatos', f: 0 }
};
// Afinidad de las prendas de vacaciones con cada estilo.
Object.assign(STYLES.oldmoney.aff, { banio: .8, chanclas: .5 }); Object.assign(STYLES.minimal.aff, { banio: .7, chanclas: .6 });
Object.assign(STYLES.street.aff, { banio: .7, chanclas: .8 }); Object.assign(STYLES.smart.aff, { banio: .6, chanclas: .4 });
Object.assign(STYLES.sport.aff, { banio: .9, chanclas: .9 }); Object.assign(STYLES.vintage.aff, { banio: .7, chanclas: .5 });

const CATS = { arriba: 'Arriba', abajo: 'Abajo', zapatos: 'Zapatos', capa: 'Capas', accesorio: 'Accesorios' };

const FITS = {
  oversize: { n: 'Oversize', d: 'Holgada y caída en hombros.' },
  regular: { n: 'Regular', d: 'Corte clásico, ni suelto ni ajustado.' },
  slim: { n: 'Slim', d: 'Ajustada al cuerpo.' },
  boxy: { n: 'Boxy', d: 'Ancha y corta, cuadrada.' },
  relaxed: { n: 'Relaxed', d: 'Un poco suelta, sin llegar a oversize.' }
};
// Prendas donde el fit no aplica (se guarda "unico").
const NO_FIT = ['zapatos', 'accesorio'];

// neutral: combina con todo.
const COLORS = {
  blanco: { n: 'Blanco', hex: '#F4F2EC', neutral: 1 }, crema: { n: 'Crema', hex: '#E9DFC8', neutral: 1 },
  beige: { n: 'Beige', hex: '#CDB892', neutral: 1 }, camel: { n: 'Camel', hex: '#A57C52', neutral: 1 },
  cafe: { n: 'Café', hex: '#5A3A22', neutral: 1 }, gris: { n: 'Gris', hex: '#8D8D8D', neutral: 1 },
  grisoscuro: { n: 'Gris oscuro', hex: '#4A4A4A', neutral: 1 }, negro: { n: 'Negro', hex: '#161616', neutral: 1 },
  azulmarino: { n: 'Azul marino', hex: '#1F2B44', neutral: 1 }, denim: { n: 'Denim', hex: '#3B4F6B', neutral: 1 },
  verdeoliva: { n: 'Verde oliva', hex: '#5C6148', neutral: 1 },
  celeste: { n: 'Celeste', hex: '#BFD0E6' }, azul: { n: 'Azul', hex: '#3B5B9A' }, verde: { n: 'Verde', hex: '#2F6B3F' },
  rojo: { n: 'Rojo', hex: '#B0302A' }, vinotinto: { n: 'Vinotinto', hex: '#5E1F28' }, mostaza: { n: 'Mostaza', hex: '#C9A227' },
  naranja: { n: 'Naranja', hex: '#D9792B' }, amarillo: { n: 'Amarillo', hex: '#E8C63A' }, rosado: { n: 'Rosado', hex: '#E3A6B4' },
  morado: { n: 'Morado', hex: '#6B4C8A' }
};

const OCCASIONS = {
  universidad: { n: 'Universidad', min: 0, max: 1 },
  trabajo: { n: 'Trabajo', min: 1, max: 2 },
  salida: { n: 'Salida', min: 0, max: 2 },
  evento: { n: 'Evento', min: 2, max: 3 },
  vacaciones: { n: 'Vacaciones', min: 0, max: 1 }
};
// Si en un día hay varias, manda la más formal.
const OCC_PRIORITY = ['evento', 'trabajo', 'vacaciones', 'salida', 'universidad'];

const DEFAULT_KEYWORDS = {
  evento: ['boda', 'grado', 'graduacion', 'matrimonio', 'cumpleanos', 'evento', 'gala', 'misa', 'bautizo', 'ceremonia', 'entrevista', 'primera comunion', 'quince'],
  trabajo: ['trabajo', 'antoca', 'turno', 'reunion', 'oficina', 'saya', 'cliente'],
  salida: ['cena', 'plan', 'fiesta', 'salida', 'cine', 'bar', 'rumba', 'almuerzo', 'cita', 'amigos', 'concierto', 'parche'],
  vacaciones: ['vacaciones', 'viaje', 'vuelo', 'playa', 'piscina', 'paseo', 'finca', 'hotel', 'crucero', 'mar'],
  universidad: ['clase', 'parcial', 'examen', 'universidad', 'u', 'tutoria', 'quiz', 'taller', 'laboratorio', 'exposicion', 'monitoria', 'parcial']
};

// Test: cada opción suma puntos a estilos.
const TEST = [
  { q: 'Un sábado cualquiera, ¿qué te pones?', o: [
    ['Polo y chinos', 'Limpio, clásico, bien planchado', { oldmoney: 3, smart: 1 }],
    ['Camiseta lisa y jean', 'Básicos que combinan con todo', { minimal: 3 }],
    ['Hoodie oversize y cargo', 'Cómodo, con actitud', { street: 3 }],
    ['Jogger y tenis', 'Listo para moverme', { sport: 3 }]] },
  { q: '¿Qué colores usas más?', o: [
    ['Beige, azul marino y blanco', 'Neutros elegantes', { oldmoney: 3, smart: 1 }],
    ['Negro, blanco y gris', 'Paleta corta y sobria', { minimal: 3, street: 1 }],
    ['Negro con algo llamativo', 'Un estampado o color fuerte', { street: 3 }],
    ['Tierra: café, mostaza, oliva', 'Tonos cálidos con historia', { vintage: 3 }]] },
  { q: '¿Cómo te gusta que te quede la ropa?', o: [
    ['Ajustada pero cómoda', 'Slim, a la medida', { oldmoney: 2, smart: 2 }],
    ['Regular, ni suelta ni pegada', 'Corte recto y limpio', { minimal: 3 }],
    ['Suelta', 'Oversize, holgada', { street: 3 }],
    ['Relajada', 'Un poco suelta, natural', { vintage: 2, sport: 1 }]] },
  { q: '¿Qué zapatos te representan?', o: [
    ['Mocasines', 'Cuero, clásicos', { oldmoney: 3 }],
    ['Tenis blancos lisos', 'Simples, sin logos grandes', { minimal: 3 }],
    ['Tenis llamativos', 'De colección o chunky', { street: 3 }],
    ['Botas o botines', 'Cuero con carácter', { vintage: 2, smart: 1 }]] },
  { q: '¿Con qué prenda te sientes más tú?', o: [
    ['Un suéter de punto', 'Sobre camisa o solo', { oldmoney: 3 }],
    ['Una camiseta perfecta', 'Lisa, buena tela', { minimal: 3 }],
    ['Un hoodie', 'De marca o gráfico', { street: 2, sport: 1 }],
    ['Un blazer sin corbata', 'Arreglado pero relajado', { smart: 3 }]] },
  { q: '¿Logos y estampados?', o: [
    ['Casi nunca', 'Si acaso un logo pequeño', { oldmoney: 2, minimal: 2 }],
    ['Nada, todo liso', 'Cero ruido', { minimal: 3 }],
    ['Sí, grandes', 'Gráficos, marcas, estampados', { street: 3 }],
    ['Cuadros, pana, texturas', 'Más textura que logo', { vintage: 3 }]] },
  { q: '¿Qué chaqueta usarías todos los días?', o: [
    ['Blazer azul marino', 'Siempre bien', { oldmoney: 2, smart: 2 }],
    ['Abrigo largo gris o negro', 'Líneas limpias', { minimal: 3 }],
    ['Bomber o puffer', 'Urbana', { street: 3 }],
    ['Chaqueta de cuero o denim', 'Clásica rebelde', { vintage: 3 }]] },
  { q: 'Un plan perfecto de fin de semana', o: [
    ['Club, brunch o golf', 'Tranquilo y bien vestido', { oldmoney: 3 }],
    ['Café y librería', 'Calma y orden', { minimal: 2, vintage: 1 }],
    ['Concierto o tienda de tenis', 'Movimiento y cultura urbana', { street: 3 }],
    ['Gimnasio y luego algo rápido', 'Activo', { sport: 3 }]] },
  { q: '¿Qué accesorio no te falta?', o: [
    ['Reloj clásico', 'Correa de cuero o metal', { oldmoney: 2, smart: 2 }],
    ['Ninguno', 'Menos es más', { minimal: 3 }],
    ['Gorra o cadena', 'Detalle urbano', { street: 3 }],
    ['Gafas retro', 'Con personalidad', { vintage: 3 }]] },
  { q: '¿Qué quieres que transmita tu ropa?', o: [
    ['Elegancia sin esfuerzo', 'Que se note la calidad', { oldmoney: 3 }],
    ['Orden y seguridad', 'Simple y bien pensado', { minimal: 2, smart: 1 }],
    ['Personalidad y tendencia', 'Que se vea mi estilo', { street: 3 }],
    ['Comodidad y energía', 'Práctico ante todo', { sport: 3 }]] }
];
