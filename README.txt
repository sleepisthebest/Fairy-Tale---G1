WonderTales – audio stories for children
Open index.html in a browser. Languages: English, Khmer (ខ្មែរ), Chinese (中文). The narration is in English.

index.html              the page
css/
  variables.css         colours (#6A35C4 #F1E6FF #FFB85C #FBF6FF), fonts, sizes, dark mode  <- change the look here
  base.css              reset and basic text
  layout.css            header, hero, grids, footer
  components.css        buttons, chips, cards, plans, audio player
  languages.css         Khmer and Chinese fonts
js/
  data/stories.js       the 15 stories, genres, brand text   <- edit titles, ages, genres here
  data/translations.js  Khmer and Chinese text              <- edit translations here
  core/i18n.js          language switching
  core/app.js           shared helpers
  core/router.js        page switching
  features/             theme.js (dark mode), explore.js (search/filters), story.js, plans.js, player.js (audio)
  main.js               start-up
assets/
  images/               story-1.jpg ... story-15.jpg (same number as the audio), hero-light/hero-dark for the home page
  audio/en/             1.mp3 ... 15.mp3 narrations (same number as the story)
content/stories/        Khmer story texts for stories 2-15 (km/, ALL-km.txt); unused/ = old text of story 1

Keep all folders next to index.html when you move or upload the site.
