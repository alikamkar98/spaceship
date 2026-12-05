export type StoryLanguage = { code: string; openings: string[] }

export const STORY_LANGUAGES: StoryLanguage[] = [
  {
    code: "en",
    openings: [
      "Once upon a time",
      "It was a dark and stormy night when",
      "Long ago, in a forgotten corner of the world,",
      "It all started the morning",
      "Nobody ever expected that",
      "Deep beneath the surface of the city,",
      "The alarm went off, but",
      "I never intended to become",
      "There was an old legend about",
      "From the moment the letter arrived,",
      "High above the clouds,",
      "Years after the war ended,",
      "She knew it was a mistake the second",
      "In the quiet hours just before dawn,",
      "They told us never to open the door to",
      "Everything changed the day",
    ],
  },
  {
    code: "de",
    openings: [
      "Es war einmal",
      "Es war eine dunkle und stürmische Nacht, als",
      "Vor langer Zeit, in einem vergessenen Winkel der Welt,",
      "Alles begann an dem Morgen,",
      "Niemand hätte je erwartet, dass",
      "Tief unter den Straßen der Stadt",
      "Der Wecker klingelte, aber",
      "Ich hatte nie vor,",
      "Es gab eine alte Legende über",
      "Von dem Moment an, als der Brief ankam,",
      "Hoch über den Wolken",
      "Jahre nach dem Ende des Krieges",
      "Sie wusste sofort, dass es ein Fehler war, als",
      "In den stillen Stunden kurz vor der Morgendämmerung",
      "Man hatte uns gesagt, niemals die Tür zu öffnen, die",
      "Alles änderte sich an dem Tag, als",
    ],
  },
]

/** The language named by the page's `lang` query parameter, English if it names none we know. */
export function storyLanguageOf(search: string) {
  const code = new URLSearchParams(search).get("lang")
  return STORY_LANGUAGES.find((language) => language.code === code) ?? STORY_LANGUAGES[0]
}

export function nextStoryLanguage(language: StoryLanguage) {
  return STORY_LANGUAGES[(STORY_LANGUAGES.indexOf(language) + 1) % STORY_LANGUAGES.length]
}
