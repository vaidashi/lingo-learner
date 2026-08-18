export type ActivityType = 'match' | 'listen' | 'assemble' | 'quick-reply'
export type MissionKind = 'prologue' | 'travel' | 'everyday' | 'checkpoint' | 'capstone'

export type LearningItem = {
  id: string
  spanish: string
  english: string
  prompt: string
  audioId: string
}

export type Question = {
  id: string
  itemId: string
  activity: ActivityType
  context: string
}

export type Mission = {
  id: string
  chapterId: string
  title: string
  subtitle: string
  kind: MissionKind
  skill: string
  items: LearningItem[]
  questions: Question[]
}

export type Chapter = {
  id: string
  number: number
  title: string
  subtitle: string
  missions: Mission[]
}

type ItemSeed = [spanish: string, english: string, prompt: string]
type MissionSeed = { title: string; subtitle: string; skill: string; kind: 'travel' | 'everyday'; items: ItemSeed[] }

const activities: ActivityType[] = ['match', 'listen', 'assemble', 'quick-reply']

const makeMission = (chapterId: string, index: number, seed: MissionSeed): Mission => {
  const id = `${chapterId}.${index + 1}`
  const items = seed.items.map(([spanish, english, prompt], itemIndex) => ({
    id: `${id}.item.${itemIndex + 1}`,
    spanish,
    english,
    prompt,
    audioId: `${id}.item.${itemIndex + 1}`,
  }))
  const questions = Array.from({ length: 8 }, (_, questionIndex) => {
    const item = items[questionIndex % items.length]
    return {
      id: `${id}.question.${questionIndex + 1}`,
      itemId: item.id,
      activity: activities[questionIndex % activities.length],
      context: questionIndex < 4 ? item.prompt : `A new moment: ${item.prompt.toLowerCase()}`,
    }
  })
  return { id, chapterId, title: seed.title, subtitle: seed.subtitle, kind: seed.kind, skill: seed.skill, items, questions }
}

const makeChapter = (id: string, number: number, title: string, subtitle: string, seeds: MissionSeed[]): Chapter => {
  const normal = seeds.map((seed, index) => makeMission(id, index, seed))
  const checkpointItems = normal.flatMap((mission) => mission.items).slice(0, 4)
  const checkpoint: Mission = {
    id: `${id}.checkpoint`, chapterId: id, title: 'Mixed checkpoint', subtitle: 'Use this chapter in a fresh mix.', kind: 'checkpoint', skill: 'Mix current and earlier language', items: checkpointItems,
    questions: Array.from({ length: 8 }, (_, index) => ({ id: `${id}.checkpoint.question.${index + 1}`, itemId: checkpointItems[index % checkpointItems.length].id, activity: activities[(index + 1) % activities.length], context: 'A mixed travel moment' })),
  }
  return { id, number, title, subtitle, missions: [...normal, checkpoint] }
}

const prologueSeeds: MissionSeed[] = [
  { title: 'Say hello like a local', subtitle: 'Arrive with confidence.', skill: 'Greetings', kind: 'travel', items: [['Hola.', 'Hello.', 'Meeting someone'], ['Mucho gusto.', 'Nice to meet you.', 'Introducing yourself'], ['Estoy bien, gracias.', 'I am well, thank you.', 'Answering a greeting'], ['Hasta luego.', 'See you later.', 'Leaving politely']] },
  { title: 'Order at the café', subtitle: 'Keep the conversation moving.', skill: 'Simple requests', kind: 'travel', items: [['Un café, por favor.', 'A coffee, please.', 'Ordering a drink'], ['Agua, por favor.', 'Water, please.', 'Ordering water'], ['La cuenta, por favor.', 'The bill, please.', 'Asking for the bill'], ['Para llevar, por favor.', 'To go, please.', 'Taking an order away']] },
  { title: 'Find your way', subtitle: 'Ask and understand simple directions.', skill: 'Places and directions', kind: 'travel', items: [['¿Dónde está el baño?', 'Where is the bathroom?', 'Finding a bathroom'], ['Todo recto.', 'Straight ahead.', 'Following directions'], ['A la derecha.', 'To the right.', 'Following directions'], ['Está cerca.', 'It is near.', 'Asking about distance']] },
  { title: 'Shop with ease', subtitle: 'Ask price, size, and payment questions.', skill: 'Shopping', kind: 'travel', items: [['¿Cuánto cuesta?', 'How much does it cost?', 'Asking a price'], ['¿Acepta tarjeta?', 'Do you take cards?', 'Paying by card'], ['Busco esto.', 'I am looking for this.', 'Finding an item'], ['¿Tiene una talla grande?', 'Do you have a large size?', 'Asking for a size']] },
]

export const starterQuest: Mission[] = prologueSeeds.map((seed, index) => ({ ...makeMission('starter', index, { ...seed, kind: 'travel' }), kind: 'prologue' }))

const chapterList: Chapter[] = [
  makeChapter('arrive-connect', 1, 'Arrive & connect', 'Identity and first questions.', [
    { title: 'Meet your host', subtitle: 'Introduce yourself clearly.', skill: 'Identity', kind: 'travel', items: [['Me llamo Ana.', 'My name is Ana.', 'Giving your name'], ['Soy de Estados Unidos.', 'I am from the United States.', 'Saying where you are from'], ['¿Cómo te llamas?', 'What is your name?', 'Asking a name'], ['Encantado de conocerte.', 'Pleased to meet you.', 'Making a warm introduction']] },
    { title: 'At arrivals', subtitle: 'Handle the first practical questions.', skill: 'Numbers and basics', kind: 'travel', items: [['Tengo una reserva.', 'I have a reservation.', 'Checking in'], ['Mi vuelo llega a las ocho.', 'My flight arrives at eight.', 'Talking about a flight'], ['¿Cuál es la puerta?', 'Which is the gate?', 'Finding a gate'], ['Necesito ayuda.', 'I need help.', 'Getting assistance']] },
    { title: 'Exchange details', subtitle: 'Share simple contact information.', skill: 'Questions', kind: 'travel', items: [['¿Cuál es tu número?', 'What is your number?', 'Asking contact details'], ['Mi correo es...', 'My email is...', 'Giving contact details'], ['¿Hablas inglés?', 'Do you speak English?', 'Checking shared language'], ['Un poco de español.', 'A little Spanish.', 'Describing your Spanish']] },
    { title: 'People I know', subtitle: 'Talk about family and friends.', skill: 'People', kind: 'everyday', items: [['Esta es mi familia.', 'This is my family.', 'Introducing family'], ['Tengo un hermano.', 'I have a brother.', 'Talking about family'], ['Mi amiga vive aquí.', 'My friend lives here.', 'Talking about a friend'], ['Somos estudiantes.', 'We are students.', 'Sharing identity']] },
  ]),
  makeChapter('stay-navigate', 2, 'Stay & navigate', 'Location, time, and plans.', [
    { title: 'Check into your stay', subtitle: 'Ask for what you need.', skill: 'Lodging', kind: 'travel', items: [['La habitación está lista.', 'The room is ready.', 'Checking a room'], ['¿Hay wifi?', 'Is there wifi?', 'Asking about wifi'], ['Necesito una toalla.', 'I need a towel.', 'Requesting an item'], ['¿A qué hora es el desayuno?', 'What time is breakfast?', 'Asking a schedule']] },
    { title: 'Take the route', subtitle: 'Understand the next turn.', skill: 'Directions', kind: 'travel', items: [['Gire a la izquierda.', 'Turn left.', 'Following a route'], ['Está enfrente del parque.', 'It is across from the park.', 'Locating a place'], ['¿Queda lejos?', 'Is it far?', 'Checking distance'], ['Voy en autobús.', 'I am going by bus.', 'Choosing transport']] },
    { title: 'Keep the schedule', subtitle: 'Make time work for you.', skill: 'Time', kind: 'travel', items: [['Hoy es lunes.', 'Today is Monday.', 'Naming a day'], ['Mañana por la mañana.', 'Tomorrow morning.', 'Making a time plan'], ['A las tres de la tarde.', 'At three in the afternoon.', 'Setting a time'], ['Llegamos tarde.', 'We are arriving late.', 'Explaining a delay']] },
    { title: 'My neighborhood', subtitle: 'Describe everyday places.', skill: 'Places', kind: 'everyday', items: [['Mi casa está cerca.', 'My house is near.', 'Talking about home'], ['Voy a la escuela.', 'I go to school.', 'Naming a routine place'], ['La tienda está abierta.', 'The store is open.', 'Describing a place'], ['El parque es bonito.', 'The park is pretty.', 'Giving an opinion']] },
  ]),
  makeChapter('eat-choose', 3, 'Eat & choose', 'Requests, preferences, and choices.', [
    { title: 'Choose a meal', subtitle: 'Order with confidence.', skill: 'Meals', kind: 'travel', items: [['Quiero el pollo.', 'I want the chicken.', 'Choosing a dish'], ['Para mí, una sopa.', 'For me, a soup.', 'Ordering a meal'], ['Sin picante, por favor.', 'Not spicy, please.', 'Changing an order'], ['Está muy rico.', 'It is very tasty.', 'Reacting to food']] },
    { title: 'Visit the market', subtitle: 'Ask for amounts and prices.', skill: 'Quantities', kind: 'travel', items: [['Un kilo de fruta.', 'A kilo of fruit.', 'Buying produce'], ['¿Tiene más pan?', 'Do you have more bread?', 'Finding food'], ['Solo necesito dos.', 'I only need two.', 'Choosing an amount'], ['¿Cuánto es todo?', 'How much is everything?', 'Checking a total']] },
    { title: 'Pick a table', subtitle: 'Handle small dining choices.', skill: 'Preferences', kind: 'travel', items: [['Prefiero una mesa afuera.', 'I prefer a table outside.', 'Expressing a preference'], ['¿Podemos compartir?', 'Can we share?', 'Making a request'], ['No como carne.', 'I do not eat meat.', 'Naming a food need'], ['Me gusta este lugar.', 'I like this place.', 'Giving an opinion']] },
    { title: 'What I like', subtitle: 'Talk about ordinary preferences.', skill: 'Likes and habits', kind: 'everyday', items: [['Me gusta cocinar.', 'I like cooking.', 'Talking about a hobby'], ['No me gusta el café.', 'I do not like coffee.', 'Expressing dislike'], ['Siempre desayuno aquí.', 'I always eat breakfast here.', 'Naming a habit'], ['Mi comida favorita es la pizza.', 'My favorite food is pizza.', 'Sharing a favorite']] },
  ]),
  makeChapter('explore-socialize', 4, 'Explore & socialize', 'Routines, weather, and simple plans.', [
    { title: 'Plan an outing', subtitle: 'Make a simple plan.', skill: 'Activities', kind: 'travel', items: [['Vamos al museo.', 'We are going to the museum.', 'Suggesting an outing'], ['¿Quieres venir?', 'Do you want to come?', 'Inviting someone'], ['Tengo dos boletos.', 'I have two tickets.', 'Talking about tickets'], ['Nos vemos a las seis.', 'See you at six.', 'Setting a plan']] },
    { title: 'Read the weather', subtitle: 'Choose the right plan.', skill: 'Weather', kind: 'travel', items: [['Hace calor hoy.', 'It is hot today.', 'Talking about weather'], ['Va a llover.', 'It is going to rain.', 'Preparing for rain'], ['Necesito mi chaqueta.', 'I need my jacket.', 'Choosing clothes'], ['El día está perfecto.', 'The day is perfect.', 'Reacting to the day']] },
    { title: 'Enjoy the city', subtitle: 'Talk about what you are doing.', skill: 'Experiences', kind: 'travel', items: [['Estamos caminando.', 'We are walking.', 'Describing an activity'], ['Quiero tomar fotos.', 'I want to take photos.', 'Naming an intention'], ['El tour empieza ahora.', 'The tour starts now.', 'Following an event'], ['Qué interesante.', 'How interesting.', 'Reacting politely']] },
    { title: 'My week', subtitle: 'Describe work, study, and routines.', skill: 'Routines and plans', kind: 'everyday', items: [['Trabajo por la mañana.', 'I work in the morning.', 'Talking about work'], ['Estudio español.', 'I study Spanish.', 'Talking about study'], ['Voy a llamar a mi madre.', 'I am going to call my mother.', 'Making a near plan'], ['Normalmente descanso los domingos.', 'I usually rest on Sundays.', 'Talking about a routine']] },
  ]),
  makeChapter('handle-unexpected', 5, 'Handle the unexpected', 'Problems, clarification, and needs.', [
    { title: 'Ask again', subtitle: 'Recover when you miss something.', skill: 'Clarification', kind: 'travel', items: [['No entiendo.', 'I do not understand.', 'Asking for help'], ['¿Puede repetir?', 'Can you repeat?', 'Asking again'], ['Más despacio, por favor.', 'More slowly, please.', 'Slowing the conversation'], ['¿Qué significa?', 'What does it mean?', 'Checking meaning']] },
    { title: 'Solve a change', subtitle: 'Handle a travel problem.', skill: 'Changes', kind: 'travel', items: [['Perdí mi tarjeta.', 'I lost my card.', 'Reporting a loss'], ['El tren está cancelado.', 'The train is cancelled.', 'Understanding a change'], ['Necesito cambiar el boleto.', 'I need to change the ticket.', 'Changing a booking'], ['¿Hay otra opción?', 'Is there another option?', 'Finding an alternative']] },
    { title: 'Get help', subtitle: 'Name a simple need.', skill: 'Health and support', kind: 'travel', items: [['No me siento bien.', 'I do not feel well.', 'Naming how you feel'], ['Necesito una farmacia.', 'I need a pharmacy.', 'Finding help'], ['Me duele la cabeza.', 'My head hurts.', 'Describing discomfort'], ['¿Puede ayudarme?', 'Can you help me?', 'Asking for support']] },
    { title: 'How I feel', subtitle: 'Talk about needs and clothes.', skill: 'Feelings and things', kind: 'everyday', items: [['Estoy cansado.', 'I am tired.', 'Sharing a feeling'], ['Tengo frío.', 'I am cold.', 'Naming a need'], ['Busco mi camisa azul.', 'I am looking for my blue shirt.', 'Finding clothing'], ['Necesito descansar.', 'I need to rest.', 'Talking about a need']] },
  ]),
]

chapterList.forEach((chapter, chapterIndex) => {
  if (chapterIndex === 0) return
  const checkpoint = chapter.missions.at(-1)!
  const earlierItems = chapterList.slice(0, chapterIndex).flatMap((earlier) => earlier.missions.slice(0, 4).flatMap((mission) => mission.items)).slice(-2)
  checkpoint.items = [...checkpoint.items.slice(0, 2), ...earlierItems]
  checkpoint.questions = Array.from({ length: 8 }, (_, index) => ({ id: `${chapter.id}.checkpoint.question.${index + 1}`, itemId: checkpoint.items[index % checkpoint.items.length].id, activity: activities[(index + 1) % activities.length], context: 'A mixed travel moment' }))
})

export const chapters = chapterList

const capstoneItems = chapters.flatMap((chapter) => chapter.missions.flatMap((mission) => mission.items)).filter((_, index) => index % 5 === 0).slice(0, 8)

export const capstone: Mission = {
  id: 'level-1-capstone', chapterId: 'capstone', title: 'A day in motion', subtitle: 'Mix everything in a new travel day.', kind: 'capstone', skill: 'Travel day readiness', items: capstoneItems,
  questions: capstoneItems.map((item, index) => ({ id: `level-1-capstone.question.${index + 1}`, itemId: item.id, activity: activities[(index + 2) % activities.length], context: `An unfamiliar travel day: ${item.prompt.toLowerCase()}` })),
}

export const allMissions = [...starterQuest, ...chapters.flatMap((chapter) => chapter.missions), capstone]
export const normalMissions = allMissions.filter((mission) => mission.kind === 'prologue' || mission.kind === 'travel' || mission.kind === 'everyday')
export const findMission = (id: string) => allMissions.find((mission) => mission.id === id)
export const findItem = (id: string) => allMissions.flatMap((mission) => mission.items).find((item) => item.id === id)
export const findMissionForItem = (itemId: string) => allMissions.find((mission) => mission.items.some((item) => item.id === itemId))
