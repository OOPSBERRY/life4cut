// 캔버스로 직접 그리는 귀여운 스티커들.
// 이모지와 달리 기기마다 모양이 달라지지 않는다.
// 모든 draw 함수는 (0, 0)을 중심으로, 가로 폭이 대략 s가 되게 그린다.

const LINE = '#3d3333'
const BLUSH = 'rgba(255, 107, 129, 0.45)'

function lw(s) {
  return Math.max(2, s * 0.03)
}

// 여러 도형을 하나처럼 보이게: 바깥 테두리만 남기고 안쪽 겹친 선은 가린다
function outlinedUnion(ctx, s, fill, parts) {
  ctx.save()
  ctx.lineJoin = 'round'
  ctx.strokeStyle = LINE
  ctx.lineWidth = lw(s) * 2
  parts.forEach((p) => {
    p(ctx)
    ctx.stroke()
  })
  ctx.fillStyle = fill
  parts.forEach((p) => {
    p(ctx)
    ctx.fill()
  })
  ctx.restore()
}

function circle(x, y, r) {
  return (ctx) => {
    ctx.beginPath()
    ctx.arc(x, y, r, 0, Math.PI * 2)
  }
}

function ellipse(x, y, rx, ry, rot = 0) {
  return (ctx) => {
    ctx.beginPath()
    ctx.ellipse(x, y, rx, ry, rot, 0, Math.PI * 2)
  }
}

function fillShape(ctx, shape, color) {
  shape(ctx)
  ctx.fillStyle = color
  ctx.fill()
}

function strokedShape(ctx, s, shape, color) {
  ctx.save()
  ctx.lineJoin = 'round'
  shape(ctx)
  ctx.fillStyle = color
  ctx.fill()
  ctx.strokeStyle = LINE
  ctx.lineWidth = lw(s)
  ctx.stroke()
  ctx.restore()
}

// 점 눈, 작은 웃는 입, 볼터치
function face(ctx, cx, cy, fs, { mouth = 'smile', blush = true } = {}) {
  ctx.save()
  ctx.fillStyle = LINE
  ctx.strokeStyle = LINE
  ctx.lineCap = 'round'
  ctx.lineWidth = Math.max(1.5, fs * 0.045)
  ;[-1, 1].forEach((d) => {
    ctx.beginPath()
    ctx.arc(cx + d * fs * 0.2, cy, fs * 0.06, 0, Math.PI * 2)
    ctx.fill()
  })
  if (mouth === 'smile') {
    ctx.beginPath()
    ctx.arc(cx, cy + fs * 0.02, fs * 0.09, Math.PI * 0.2, Math.PI * 0.8)
    ctx.stroke()
  } else if (mouth === 'cat') {
    ctx.beginPath()
    ctx.arc(cx - fs * 0.06, cy + fs * 0.1, fs * 0.06, 0, Math.PI)
    ctx.arc(cx + fs * 0.06, cy + fs * 0.1, fs * 0.06, Math.PI, 0, true)
    ctx.stroke()
  }
  if (blush) {
    ctx.fillStyle = BLUSH
    ;[-1, 1].forEach((d) => {
      ctx.beginPath()
      ctx.ellipse(cx + d * fs * 0.34, cy + fs * 0.13, fs * 0.1, fs * 0.06, 0, 0, Math.PI * 2)
      ctx.fill()
    })
  }
  ctx.restore()
}

function drawHeart(ctx, s) {
  const heart = (c) => {
    c.beginPath()
    c.moveTo(0, s * 0.34)
    c.bezierCurveTo(-s * 0.6, -s * 0.02, -s * 0.3, -s * 0.52, 0, -s * 0.2)
    c.bezierCurveTo(s * 0.3, -s * 0.52, s * 0.6, -s * 0.02, 0, s * 0.34)
    c.closePath()
  }
  strokedShape(ctx, s, heart, '#ff8fab')
  face(ctx, 0, -s * 0.02, s * 0.55)
}

function drawStar(ctx, s) {
  const star = (c) => {
    c.beginPath()
    for (let i = 0; i < 10; i++) {
      const r = i % 2 === 0 ? s * 0.5 : s * 0.25
      const a = -Math.PI / 2 + (Math.PI / 5) * i
      c.lineTo(Math.cos(a) * r, Math.sin(a) * r + s * 0.04)
    }
    c.closePath()
  }
  ctx.save()
  ctx.lineJoin = 'round'
  strokedShape(ctx, s, star, '#ffd43b')
  ctx.restore()
  face(ctx, 0, s * 0.08, s * 0.45)
}

function drawCloud(ctx, s) {
  const bottom = (c) => {
    c.beginPath()
    c.roundRect(-s * 0.42, -s * 0.02, s * 0.84, s * 0.24, s * 0.12)
  }
  outlinedUnion(ctx, s, '#ffffff', [
    circle(-s * 0.22, s * 0.02, s * 0.19),
    circle(0, -s * 0.1, s * 0.26),
    circle(s * 0.23, s * 0.03, s * 0.18),
    bottom,
  ])
  face(ctx, 0, s * 0.04, s * 0.45)
}

function drawBear(ctx, s) {
  outlinedUnion(ctx, s, '#c08552', [
    circle(-s * 0.3, -s * 0.28, s * 0.14),
    circle(s * 0.3, -s * 0.28, s * 0.14),
    circle(0, s * 0.04, s * 0.4),
  ])
  fillShape(ctx, circle(-s * 0.3, -s * 0.28, s * 0.07), '#e6a77a')
  fillShape(ctx, circle(s * 0.3, -s * 0.28, s * 0.07), '#e6a77a')
  fillShape(ctx, ellipse(0, s * 0.16, s * 0.16, s * 0.12), '#f1d3b0')
  fillShape(ctx, ellipse(0, s * 0.11, s * 0.05, s * 0.035), LINE)
  face(ctx, 0, -s * 0.02, s * 0.6, { mouth: 'none' })
  ctx.save()
  ctx.strokeStyle = LINE
  ctx.lineWidth = Math.max(1.5, s * 0.025)
  ctx.lineCap = 'round'
  ctx.beginPath()
  ctx.arc(-s * 0.035, s * 0.17, s * 0.035, 0, Math.PI)
  ctx.arc(s * 0.035, s * 0.17, s * 0.035, Math.PI, 0, true)
  ctx.stroke()
  ctx.restore()
}

function drawCat(ctx, s) {
  const ear = (d) => (c) => {
    c.beginPath()
    c.moveTo(d * s * 0.4, -s * 0.05)
    c.lineTo(d * s * 0.34, -s * 0.46)
    c.lineTo(d * s * 0.06, -s * 0.28)
    c.closePath()
  }
  const innerEar = (d) => (c) => {
    c.beginPath()
    c.moveTo(d * s * 0.33, -s * 0.15)
    c.lineTo(d * s * 0.31, -s * 0.36)
    c.lineTo(d * s * 0.16, -s * 0.26)
    c.closePath()
  }
  outlinedUnion(ctx, s, '#ffa94d', [ear(-1), ear(1), ellipse(0, s * 0.06, s * 0.42, s * 0.34)])
  fillShape(ctx, innerEar(-1), '#ffc9de')
  fillShape(ctx, innerEar(1), '#ffc9de')
  face(ctx, 0, s * 0.02, s * 0.6, { mouth: 'cat' })
  ctx.save()
  ctx.strokeStyle = LINE
  ctx.lineWidth = Math.max(1, s * 0.015)
  ctx.lineCap = 'round'
  ;[-1, 1].forEach((d) => {
    ;[-0.03, 0.04].forEach((dy) => {
      ctx.beginPath()
      ctx.moveTo(d * s * 0.3, s * (0.14 + dy))
      ctx.lineTo(d * s * 0.48, s * (0.11 + dy * 1.6))
      ctx.stroke()
    })
  })
  ctx.restore()
}

function drawBunny(ctx, s) {
  outlinedUnion(ctx, s, '#ffffff', [
    ellipse(-s * 0.15, -s * 0.28, s * 0.1, s * 0.24, -0.12),
    ellipse(s * 0.15, -s * 0.28, s * 0.1, s * 0.24, 0.12),
    ellipse(0, s * 0.14, s * 0.36, s * 0.31),
  ])
  fillShape(ctx, ellipse(-s * 0.15, -s * 0.3, s * 0.045, s * 0.15, -0.12), '#ffc9de')
  fillShape(ctx, ellipse(s * 0.15, -s * 0.3, s * 0.045, s * 0.15, 0.12), '#ffc9de')
  face(ctx, 0, s * 0.12, s * 0.55)
}

function drawFlower(ctx, s) {
  const petals = []
  for (let i = 0; i < 5; i++) {
    const a = -Math.PI / 2 + ((Math.PI * 2) / 5) * i
    petals.push(circle(Math.cos(a) * s * 0.27, Math.sin(a) * s * 0.27, s * 0.2))
  }
  outlinedUnion(ctx, s, '#ffc9de', petals)
  strokedShape(ctx, s, circle(0, 0, s * 0.21), '#ffe066')
  face(ctx, 0, -s * 0.01, s * 0.36)
}

function drawBow(ctx, s) {
  const tail = (d) => (c) => {
    c.beginPath()
    c.moveTo(d * s * 0.04, s * 0.04)
    c.lineTo(d * s * 0.2, s * 0.4)
    c.lineTo(d * s * 0.08, s * 0.34)
    c.lineTo(d * s * -0.02, s * 0.42)
    c.closePath()
  }
  outlinedUnion(ctx, s, '#ff6b9a', [
    tail(-1),
    tail(1),
    ellipse(-s * 0.25, -s * 0.04, s * 0.24, s * 0.16, -0.3),
    ellipse(s * 0.25, -s * 0.04, s * 0.24, s * 0.16, 0.3),
  ])
  fillShape(ctx, ellipse(-s * 0.27, -s * 0.05, s * 0.1, s * 0.06, -0.3), '#ff8fb3')
  fillShape(ctx, ellipse(s * 0.27, -s * 0.05, s * 0.1, s * 0.06, 0.3), '#ff8fb3')
  strokedShape(ctx, s, ellipse(0, -s * 0.03, s * 0.09, s * 0.1), '#e64980')
}

function drawChick(ctx, s) {
  outlinedUnion(ctx, s, '#ffe066', [
    ellipse(-s * 0.04, -s * 0.38, s * 0.05, s * 0.09, -0.4),
    ellipse(s * 0.05, -s * 0.38, s * 0.05, s * 0.09, 0.4),
    circle(0, s * 0.05, s * 0.4),
  ])
  face(ctx, 0, -s * 0.02, s * 0.6, { mouth: 'none' })
  const beak = (c) => {
    c.beginPath()
    c.moveTo(-s * 0.07, s * 0.06)
    c.lineTo(s * 0.07, s * 0.06)
    c.lineTo(0, s * 0.15)
    c.closePath()
  }
  strokedShape(ctx, s * 0.6, beak, '#ff922b')
}

function drawStrawberry(ctx, s) {
  const body = (c) => {
    c.beginPath()
    c.moveTo(0, s * 0.46)
    c.bezierCurveTo(-s * 0.3, s * 0.36, -s * 0.48, s * 0.02, -s * 0.38, -s * 0.18)
    c.bezierCurveTo(-s * 0.28, -s * 0.36, s * 0.28, -s * 0.36, s * 0.38, -s * 0.18)
    c.bezierCurveTo(s * 0.48, s * 0.02, s * 0.3, s * 0.36, 0, s * 0.46)
    c.closePath()
  }
  strokedShape(ctx, s, body, '#ff6b6b')
  ctx.fillStyle = '#ffe8a3'
  ;[
    [-0.22, -0.05],
    [0.22, -0.05],
    [-0.15, 0.24],
    [0.15, 0.24],
    [0, 0.34],
  ].forEach(([x, y]) => {
    ctx.beginPath()
    ctx.ellipse(x * s, y * s, s * 0.022, s * 0.032, 0, 0, Math.PI * 2)
    ctx.fill()
  })
  const leaves = []
  for (let i = 0; i < 5; i++) {
    const a = Math.PI * (1.1 + (0.8 / 4) * i)
    leaves.push(ellipse(Math.cos(a) * s * 0.13, -s * 0.3 + Math.sin(a) * s * 0.05, s * 0.12, s * 0.05, a))
  }
  outlinedUnion(ctx, s, '#69db7c', leaves)
  face(ctx, 0, s * 0.06, s * 0.45)
}

function drawRainbow(ctx, s) {
  const cy = s * 0.18
  ctx.save()
  ctx.lineCap = 'butt'
  ctx.strokeStyle = LINE
  ctx.lineWidth = s * 0.27 + lw(s) * 2
  ctx.beginPath()
  ctx.arc(0, cy, s * 0.29, Math.PI, 0)
  ctx.stroke()
  ;[
    ['#ff8787', 0.38],
    ['#ffd43b', 0.29],
    ['#74c0fc', 0.2],
  ].forEach(([color, r]) => {
    ctx.strokeStyle = color
    ctx.lineWidth = s * 0.09
    ctx.beginPath()
    ctx.arc(0, cy, s * r, Math.PI, 0)
    ctx.stroke()
  })
  ctx.restore()
  ;[-1, 1].forEach((d) => {
    outlinedUnion(ctx, s, '#ffffff', [
      circle(d * s * 0.36, cy + s * 0.02, s * 0.1),
      circle(d * s * 0.24, cy + s * 0.04, s * 0.08),
      circle(d * s * 0.46, cy + s * 0.05, s * 0.07),
    ])
  })
}

function drawSun(ctx, s) {
  const rays = []
  for (let i = 0; i < 8; i++) {
    const a = ((Math.PI * 2) / 8) * i
    rays.push((c) => {
      c.beginPath()
      c.moveTo(Math.cos(a - 0.22) * s * 0.3, Math.sin(a - 0.22) * s * 0.3)
      c.lineTo(Math.cos(a) * s * 0.49, Math.sin(a) * s * 0.49)
      c.lineTo(Math.cos(a + 0.22) * s * 0.3, Math.sin(a + 0.22) * s * 0.3)
      c.closePath()
    })
  }
  outlinedUnion(ctx, s, '#ffa94d', rays)
  strokedShape(ctx, s, circle(0, 0, s * 0.31), '#ffd43b')
  face(ctx, 0, -s * 0.01, s * 0.5)
}

export const CUTE_STICKERS = [
  { id: 'heart', label: '하트', draw: drawHeart },
  { id: 'star', label: '별', draw: drawStar },
  { id: 'cloud', label: '구름', draw: drawCloud },
  { id: 'sun', label: '해님', draw: drawSun },
  { id: 'bear', label: '곰돌이', draw: drawBear },
  { id: 'cat', label: '고양이', draw: drawCat },
  { id: 'bunny', label: '토끼', draw: drawBunny },
  { id: 'chick', label: '병아리', draw: drawChick },
  { id: 'flower', label: '꽃', draw: drawFlower },
  { id: 'strawberry', label: '딸기', draw: drawStrawberry },
  { id: 'bow', label: '리본', draw: drawBow },
  { id: 'rainbow', label: '무지개', draw: drawRainbow },
]

const BY_ID = Object.fromEntries(CUTE_STICKERS.map((c) => [c.id, c]))

export function drawCuteSticker(ctx, id, x, y, size, rotation = 0) {
  const sticker = BY_ID[id]
  if (!sticker) return
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate((rotation * Math.PI) / 180)
  sticker.draw(ctx, size)
  ctx.restore()
}
