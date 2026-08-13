export type SceneId = 'greetings' | 'cafe' | 'directions' | 'shopping'

export type VocabularyItem = {
  id: string
  spanish: string
  english: string
  scene: SceneId
}

export type Phrase = VocabularyItem & {
  prompt: string
  reply?: string
}

export type Scene = {
  id: SceneId
  number: number
  title: string
  subtitle: string
  dialogue: Array<{ speaker: string; spanish: string; english: string }>
  phraseIds: string[]
  drillItemId: string
}

const items = (scene: SceneId, pairs: Array<[string, string, string]>): VocabularyItem[] =>
  pairs.map(([key, spanish, english]) => ({ id: `${scene}.${key}`, scene, spanish, english }))

export const vocabulary: VocabularyItem[] = [
  ...items('greetings', [
    ['hola', 'Hola', 'Hello'], ['buenos_dias', 'Buenos días', 'Good morning'], ['buenas_tardes', 'Buenas tardes', 'Good afternoon'], ['adios', 'Adiós', 'Goodbye'], ['gracias', 'Gracias', 'Thank you'], ['por_favor', 'Por favor', 'Please'], ['si', 'Sí', 'Yes'], ['no', 'No', 'No'], ['perdon', 'Perdón', 'Excuse me'], ['mucho_gusto', 'Mucho gusto', 'Nice to meet you'], ['como_estas', '¿Cómo estás?', 'How are you?'], ['bien', 'Bien', 'Well'], ['hasta_luego', 'Hasta luego', 'See you later'],
  ]),
  ...items('cafe', [
    ['cafe', 'Café', 'Coffee'], ['agua', 'Agua', 'Water'], ['comida', 'Comida', 'Food'], ['cuenta', 'La cuenta', 'The bill'], ['mesa', 'Mesa', 'Table'], ['menu', 'Menú', 'Menu'], ['quiero', 'Quiero', 'I want'], ['con', 'Con', 'With'], ['sin', 'Sin', 'Without'], ['leche', 'Leche', 'Milk'], ['azucar', 'Azúcar', 'Sugar'], ['delicioso', 'Delicioso', 'Delicious'], ['para_llevar', 'Para llevar', 'To go'],
  ]),
  ...items('directions', [
    ['donde', '¿Dónde?', 'Where?'], ['bano', 'Baño', 'Bathroom'], ['hotel', 'Hotel', 'Hotel'], ['izquierda', 'Izquierda', 'Left'], ['derecha', 'Derecha', 'Right'], ['recto', 'Todo recto', 'Straight ahead'], ['cerca', 'Cerca', 'Near'], ['lejos', 'Lejos', 'Far'], ['aqui', 'Aquí', 'Here'], ['alli', 'Allí', 'There'], ['calle', 'Calle', 'Street'], ['esquina', 'Esquina', 'Corner'],
  ]),
  ...items('shopping', [
    ['cuanto', '¿Cuánto cuesta?', 'How much does it cost?'], ['dinero', 'Dinero', 'Money'], ['tarjeta', 'Tarjeta', 'Card'], ['efectivo', 'Efectivo', 'Cash'], ['talla', 'Talla', 'Size'], ['grande', 'Grande', 'Large'], ['pequeno', 'Pequeño', 'Small'], ['color', 'Color', 'Color'], ['ayuda', 'Ayuda', 'Help'], ['busco', 'Busco', 'I am looking for'], ['este', 'Este', 'This'], ['otro', 'Otro', 'Another'],
  ]),
]

export const phrases: Phrase[] = [
  { id: 'phrase.hola_como_estas', scene: 'greetings', spanish: 'Hola, ¿cómo estás?', english: 'Hello, how are you?', prompt: 'A friendly hello' },
  { id: 'phrase.mucho_gusto', scene: 'greetings', spanish: 'Mucho gusto.', english: 'Nice to meet you.', prompt: 'Meeting someone' },
  { id: 'phrase.buenos_dias', scene: 'greetings', spanish: 'Buenos días.', english: 'Good morning.', prompt: 'Morning greeting' },
  { id: 'phrase.estoy_bien', scene: 'greetings', spanish: 'Estoy bien, gracias.', english: 'I am well, thank you.', prompt: 'How are you reply' },
  { id: 'phrase.hasta_luego', scene: 'greetings', spanish: 'Hasta luego.', english: 'See you later.', prompt: 'Leaving politely' },
  { id: 'phrase.un_cafe', scene: 'cafe', spanish: 'Un café, por favor.', english: 'A coffee, please.', prompt: 'Order a coffee' },
  { id: 'phrase.agua_por_favor', scene: 'cafe', spanish: 'Agua, por favor.', english: 'Water, please.', prompt: 'Order water' },
  { id: 'phrase.la_cuenta', scene: 'cafe', spanish: 'La cuenta, por favor.', english: 'The bill, please.', prompt: 'Ask for the bill' },
  { id: 'phrase.sin_leche', scene: 'cafe', spanish: 'Sin leche, por favor.', english: 'Without milk, please.', prompt: 'Customize an order' },
  { id: 'phrase.para_llevar', scene: 'cafe', spanish: 'Para llevar, por favor.', english: 'To go, please.', prompt: 'Order to go' },
  { id: 'phrase.donde_bano', scene: 'directions', spanish: '¿Dónde está el baño?', english: 'Where is the bathroom?', prompt: 'Find a bathroom' },
  { id: 'phrase.donde_hotel', scene: 'directions', spanish: '¿Dónde está el hotel?', english: 'Where is the hotel?', prompt: 'Find your hotel' },
  { id: 'phrase.a_la_derecha', scene: 'directions', spanish: 'A la derecha.', english: 'To the right.', prompt: 'Give directions' },
  { id: 'phrase.todo_recto', scene: 'directions', spanish: 'Todo recto.', english: 'Straight ahead.', prompt: 'Give directions' },
  { id: 'phrase.esta_cerca', scene: 'directions', spanish: 'Está cerca.', english: 'It is near.', prompt: 'Distance reply' },
  { id: 'phrase.cuanto_cuesta', scene: 'shopping', spanish: '¿Cuánto cuesta?', english: 'How much does it cost?', prompt: 'Ask the price' },
  { id: 'phrase.acepta_tarjeta', scene: 'shopping', spanish: '¿Acepta tarjeta?', english: 'Do you take cards?', prompt: 'Paying by card' },
  { id: 'phrase.busco_esto', scene: 'shopping', spanish: 'Busco esto.', english: 'I am looking for this.', prompt: 'Ask for an item' },
  { id: 'phrase.otro_color', scene: 'shopping', spanish: '¿Tiene otro color?', english: 'Do you have another color?', prompt: 'Ask for another color' },
  { id: 'phrase.talla_grande', scene: 'shopping', spanish: '¿Tiene una talla grande?', english: 'Do you have a large size?', prompt: 'Ask for a size' },
]

export const scenes: Scene[] = [
  { id: 'greetings', number: 1, title: 'Say hello like a local', subtitle: 'Arrive with confidence.', phraseIds: phrases.filter((phrase) => phrase.scene === 'greetings').map((phrase) => phrase.id), drillItemId: 'greetings.hola', dialogue: [{ speaker: 'You', spanish: 'Hola.', english: 'Hello.' }, { speaker: 'Local', spanish: '¡Hola! ¿Cómo estás?', english: 'Hi! How are you?' }, { speaker: 'You', spanish: 'Estoy bien, gracias.', english: 'I am well, thank you.' }] },
  { id: 'cafe', number: 2, title: 'Order at the café', subtitle: 'Keep the conversation moving.', phraseIds: phrases.filter((phrase) => phrase.scene === 'cafe').map((phrase) => phrase.id), drillItemId: 'cafe.cafe', dialogue: [{ speaker: 'Barista', spanish: 'Buenos días.', english: 'Good morning.' }, { speaker: 'You', spanish: 'Un café, por favor.', english: 'A coffee, please.' }, { speaker: 'Barista', spanish: 'Claro. ¿Con leche?', english: 'Of course. With milk?' }] },
  { id: 'directions', number: 3, title: 'Find your way', subtitle: 'Ask and understand simple directions.', phraseIds: phrases.filter((phrase) => phrase.scene === 'directions').map((phrase) => phrase.id), drillItemId: 'directions.bano', dialogue: [{ speaker: 'You', spanish: 'Perdón, ¿dónde está el baño?', english: 'Excuse me, where is the bathroom?' }, { speaker: 'Local', spanish: 'Todo recto y a la derecha.', english: 'Straight ahead and to the right.' }] },
  { id: 'shopping', number: 4, title: 'Shop with ease', subtitle: 'Ask price, size, and payment questions.', phraseIds: phrases.filter((phrase) => phrase.scene === 'shopping').map((phrase) => phrase.id), drillItemId: 'shopping.cuanto', dialogue: [{ speaker: 'You', spanish: '¿Cuánto cuesta?', english: 'How much does it cost?' }, { speaker: 'Clerk', spanish: 'Veinte dólares.', english: 'Twenty dollars.' }, { speaker: 'You', spanish: '¿Acepta tarjeta?', english: 'Do you take cards?' }] },
]

export const findPhrase = (id: string) => phrases.find((phrase) => phrase.id === id)
export const findVocabulary = (id: string) => vocabulary.find((item) => item.id === id)
