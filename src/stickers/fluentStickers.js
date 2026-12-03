// Microsoft Fluent 3D 이모지 스티커 (MIT 라이선스, 라이선스 전문은 assets/stickers/fluent/LICENSE)
// 그림 파일을 앱에 같이 넣어 두어서 어느 기기에서든 같은 모양으로 보인다.

const FILES = import.meta.glob('../assets/stickers/fluent/*.png', {
  eager: true,
  import: 'default',
})

function src(id) {
  return FILES[`../assets/stickers/fluent/${id}.png`]
}

const LIST = [
  ['smiling-face-with-heart-eyes', '하트 눈'],
  ['smiling-face-with-sunglasses', '선글라스'],
  ['partying-face', '파티'],
  ['star-struck', '반짝 눈'],
  ['face-blowing-a-kiss', '뽀뽀'],
  ['grinning-squinting-face', '깔깔'],
  ['red-heart', '하트'],
  ['sparkling-heart', '반짝 하트'],
  ['star', '별'],
  ['glowing-star', '빛나는 별'],
  ['sparkles', '반짝반짝'],
  ['party-popper', '폭죽'],
  ['crown', '왕관'],
  ['trophy', '트로피'],
  ['hundred-points', '100점'],
  ['thumbs-up', '최고'],
  ['victory-hand', '브이'],
  ['camera-with-flash', '카메라'],
  ['dog-face', '강아지'],
  ['cat-face', '고양이'],
  ['rabbit-face', '토끼'],
  ['sun-with-face', '해님'],
  ['rainbow', '무지개'],
  ['cherry-blossom', '벚꽃'],
  ['four-leaf-clover', '네잎클로버'],
  ['strawberry', '딸기'],
  ['birthday-cake', '케이크'],
  ['balloon', '풍선'],
  ['ribbon', '리본'],
  ['graduation-cap', '학사모'],
]

export const FLUENT_STICKERS = LIST.map(([id, label]) => ({ id, label, src: src(id) })).filter(
  (s) => s.src
)

// 캔버스에 그리려면 이미지가 미리 로드돼 있어야 하므로 한 번 불러온 건 저장해 둔다
const cache = new Map()

export function loadStickerImage(url) {
  if (!cache.has(url)) {
    cache.set(
      url,
      new Promise((resolve, reject) => {
        const img = new Image()
        img.onload = () => resolve(img)
        img.onerror = reject
        img.src = url
      })
    )
  }
  return cache.get(url)
}

const loaded = new Map()

export async function preloadSticker(url) {
  const img = await loadStickerImage(url)
  loaded.set(url, img)
  return img
}

export function drawImageSticker(ctx, action) {
  const img = loaded.get(action.src)
  if (!img) return
  ctx.save()
  ctx.translate(action.x, action.y)
  ctx.rotate((action.rotation * Math.PI) / 180)
  ctx.drawImage(img, -action.size / 2, -action.size / 2, action.size, action.size)
  ctx.restore()
}
