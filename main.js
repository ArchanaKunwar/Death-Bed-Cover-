setcpm(15)

const melody = cat(
  note("e4@1 g4@0.5 g4@0.25 e4@0.75 e4@0.25 g4@0.25 a4@0.25 e4@0.75"),
  note("e4@1 g4@0.5 g4@0.25 d4@1 c4@0.25 g4@0.25 e4@0.25 d4@0.25 d4@0.25"),
  note("d4@0.25 c4@0.75 c4@0.25 d4@0.5 e4@1 c4@0.25 g4@0.25 e4@0.25 d4@0.25 d4@0.25"),
  note("e4@1 d4@0.5 c4@2.5")
  )

const C = note("[c3,e3,g3]@4")
const F = note("[f3,a3,c4]@4")
const D = note("[d3,f#3,a3]@4")
const G = note("[g3,b3,d4]@4")

const chords = cat(
  C, C, F, F,
  C, C, D, G,
  C, C, D, G,
  C, C, F, F,
  C, C, F, F,
  C, C, D, G,
  C, C, F, F,
  C, D, G, C
)

const bass = cat(
  note("c2@4"), note("c2@4"),
  note("f2@4"), note("f2@4"),
  note("c2@4"), note("c2@4"),
  note("d2@4"), note("g2@4"),

  note("c2@4"), note("c2@4"),
  note("d2@4"), note("g2@4"),
  note("c2@4"), note("c2@4"),
  note("f2@4"), note("f2@4"),

  note("c2@4"), note("c2@4"),
  note("f2@4"), note("f2@4"),
  note("c2@4"), note("c2@4"),
  note("d2@4"), note("g2@4"),

  note("c2@4"), note("c2@4"),
  note("f2@4"), note("f2@4"),
  note("c2@4"), note("d2@4"),
  note("g2@4"), note("c2@4")
)

stack(
  melody,
  chords,
  bass
).sound("piano")
