// Hand-drawn approximation of the supplied wordmark.
const ink = document.querySelector('canvas').getContext('2d')
ink.scale(2.9,2.9)
ink.translate(9,10)
ink.strokeStyle = '#36221f'
ink.lineWidth = 14
ink.lineJoin = ink.lineCap = 'round'
ink.stroke(new Path2D(`
  M7 5 Q5 75 29 80 C71 87 46 38 18 51 Q7 56 17 72
  M85 49 C63 46 57 81 82 80 C108 80 102 51 85 49
  M151 53 C133 36 114 59 123 74 Q135 88 152 72
  M151 54 Q171 127 116 104
  M184 47 L190 76 M185 57 Q201 50 222 48
  M251 47 L248 76 M255 25 L254 27
`))
const panel = document.querySelector('dialog')
const money = value => value.toLocaleString('ko-KR') + '원'
function show(title, content) {
  document.querySelector('#title').textContent = title
  document.querySelector('#body').innerHTML = content
  document.querySelector('#feedback').textContent = ''
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
}
function about() {
  show('안녕, 보그리예요.', '좋아하는 것을 담으면, 행복이 보글보글 .ᐟ 보그리는 손으로 도자기와 작은 오브제를 만들어요. 첫 겨울에는 눈 덮인 가지와 붉은 열매에서 가져온 색을 머그에 담았어요.')
}
function guide() {
  show('이용 안내', `
    <details open><summary>회원과 비회원</summary><p>로그인 없이 작품을 둘러보고 이 기기의 장바구니에 담을 수 있어요.</p></details>
    <details><summary>주문과 결제</summary><p>장바구니에서 수량과 상품 합계를 확인하고 간편결제 화면을 체험해 보세요. 이 시안에서는 주문이 접수되지 않아요.</p></details>
    <details><summary>배송과 교환·반품</summary><p>배송비와 발송 일정, 교환·반품 신청 방법은 정식 판매 전에 안내할 예정이에요.</p></details>
    <details><summary>도자기 관리</summary><p>부드러운 수세미로 씻어 주세요. 급격한 온도 변화와 충격은 피해주세요.</p></details>`)
}
function provider(style, name) {
  return `<button class="action ${style}" onclick="document.querySelector('#feedback').textContent='${name} 선택 · 체험용 화면입니다.'">${name}</button>`
}
function login() {
  show('간편 로그인','시안에서는 계정에 연결되지 않습니다.' + provider('naver','네이버로 로그인') + provider('kakao','카카오로 로그인') + provider('google','Google로 로그인'))
}
function payment(total) {
  show('결제 수단 선택',`상품 합계 ${money(total)}<p>체험용 화면으로 실제 청구되지 않습니다.</p>` + provider('naver','네이버페이') + provider('kakao','카카오페이') + '<button class="action" onclick="basket()">장바구니로 돌아가기</button>')
}

const plainSizes = {Basic:26000, Mini:18000, 'Basic + Mini':44000}
const finishes = {
  glaze: {name:'피스타치오 베리', story:'피스타치오빛 위에 붉은 열매처럼 번진 유약이 잔 안쪽까지 이어져요.'},
  cookie: {name:'체리 쿠키', story:'크림색 바탕에 박힌 작은 점 위로 체리빛과 캐러멜빛 띠가 흘러요.'}
}
function plainCup(name,title,color) {
  return {
    name, title, kind:'컵', sizes:plainSizes,
    intro:`${color} 유약으로 감싼 둥근 잔. 넉넉한 Basic과 손안에 쏙 들어오는 Mini를 한 점씩 고르거나, 같은 색 두 잔을 함께 담으세요.`,
    heading:'같은 빛깔, 두 가지 크기',
    story:'큰 잔 옆에 작은 잔을 두면 높이가 다른 두 개의 동그라미가 돼요. 다 쓰고 나서는 Mini를 뒤집어 Basic 위에 살포시 얹어 보세요.',
    mark:'바닥의 작은 서명을 비교할 수 있도록 빨빨과 하하를 함께 놓았어요. 세트는 한 가지 색으로 구성됩니다.',
    base:'palette-base.webp',
    alt:`${name} 왼쪽 Basic과 오른쪽 Mini`, scene:`${name} Basic 위에 Mini를 얹은 모습`
  }
}
const works = {
  red: plainCup('빨빨','Berry Red','선명한 빨강'),
  white: plainCup('하하','Soft White','따뜻한 흰색'),
  snow: {
    name:'눈사람', title:'Snow Buddies', kind:'컵', sizes:{Basic:28000, Mini:20000},
    intro:'Basic에도 Mini에도 앞면에는 눈과 당근 코, 뒷면에는 단추가 있어요. 두 크기를 나란히 놓거나 포갠 모습은 연출 예시예요.',
    heading:'얼굴 하나, 단추 세 개',
    story:'작은 Mini를 뒤집어 큰 Basic 위에 얹고 아래 잔만 반 바퀴 돌려 보세요. 단추가 쪼르르 나타나요. 두 잔을 함께 돌리면 이번엔 아래에서 얼굴이 빼꼼.',
    mark:'Mini를 뒤집어 눈사람을 완성하면 머리 꼭대기에 숨겨 둔 이름이 보여요.',
    alt:'눈사람 모양으로 맞댄 Basic과 Mini', scene:'왼쪽 Mini와 오른쪽 Basic을 나란히 놓은 모습'
  },
  glaze: {
    name:'시유', title:'Glaze', kind:'컵', sizes:{Basic:31000, Mini:23000}, finishes,
    intro:'유약이 흐른 자리에 저마다 다른 무늬가 피어요. 먼저 유약을 고르고, 원하는 크기를 한 점씩 담아 주세요.',
    heading:'한 점씩 다르게 흐르는 색',
    story:'같은 유약이라도 번지는 폭과 흐르는 방향이 달라요. 사진에는 두 크기를 비교할 수 있게 함께 놓았어요.',
    alt:'시유 왼쪽 Basic과 오른쪽 Mini', scene:'Basic 위에 Mini를 얹은 시유 잔'
  },
  incense: {
    mark: '목도리 아래로 시선을 내려 보세요. 향을 피우기 전, 눈사람을 살짝 눕히면 바닥에 작은 서명이 보여요.',
    name: '눈사람 인센스 홀더', title: 'Quiet Snow', price: 26000, kind: '오브제',
    intro: '눈을 덮은 빨간 모자와 한 바퀴 두른 줄무늬 목도리. 배에 난 작은 구멍에 스틱 향 한 개를 꽂아 쓰는 도자기 향꽂이예요.',
    heading: '하루 끝, 향 한 줄기',
    story: '재가 떨어질 자리에 넓은 내열 받침을 놓고, 향을 피우기 전에 스틱이 배에 안정적으로 고정되는지 확인해 주세요. 향 끝이 받침 안쪽을 향하게 놓아주세요.',
    spec: '빨간 모자와 줄무늬 목도리를 한 도자기 홀더 1점. 사진 속 스틱 향과 받침은 연출 소품입니다.',
    alt: '빨간 모자와 줄무늬 목도리를 두른 눈사람 향꽂이', scene: '받침 위에서 배에 꽂은 스틱 향을 피우는 모습'
  },
  matcha: {
    name:'첫눈 말차볼과 차선 받침', title:'First Whisk', price:58000, kind:'다기',
    intro:'말차를 휘젓는 동안 옆에서 기다리는 작은 눈사람. 차를 다 따르고 나면 대나무 차선이 눈사람의 모자가 돼요.',
    heading:'연둣빛 위에 내린 첫눈',
    story:'볼 한쪽에 눈송이 세 알을 찍었어요. 안쪽은 말차 거품이 잘 보이는 크림색으로 남겨 두고, 한쪽 끝을 살짝 오므려 우유 위로 가늘게 따를 수 있게 했어요.',
    spec:'연녹색 귀때 말차볼 1점과 아이보리 눈사람 차선 받침 1점. 사진 속 대나무 차선은 연출 소품입니다.',
    care:'사용한 차선은 물로 헹군 뒤 손잡이가 위를 향하게 받침에 씌워 통풍이 잘되는 곳에서 말려 주세요. 볼의 뾰족한 물코는 다른 그릇에 부딪히지 않게 보관해 주세요.',
    mark:'볼을 뒤집으면 연두색 유약이 끝나는 둥근 굽 안쪽에 보그리 이름이 작게 남아 있어요.',
    alt:'물코가 있는 연녹색 말차볼과 눈사람 차선 받침', scene:'말차 거품을 낸 볼과 대나무 차선을 모자처럼 쓴 눈사람'
  },
  post: {
    name:'한 통의 우체통 엽서꽂이', title:'Dear You', price:24000, kind:'오브제',
    intro:'받은 편지를 서랍에 넣기 아쉬운 날, 제일 좋아하는 한 장을 책상 위에 세워 두세요.',
    heading:'오늘은 어떤 마음이 도착했나요?',
    story:'빨간 우체통에 아주 작은 봉투를 붙이고 하트로 봉했어요. 둥근 지붕의 홈에 여행지 엽서나 즉석사진을 끼워 보세요. 저녁 식탁에서는 손님의 이름을 적은 작은 카드를 세워도 좋아요.',
    spec:'체리 레드 도자기 카드 홀더 1점. 엽서, 우표와 필기구는 연출 소품입니다.',
    care:'가벼운 종이 한 장을 홈에 가볍게 끼워 주세요. 두꺼운 카드는 억지로 밀어 넣지 마세요. 물기가 완전히 마른 뒤 종이를 꽂아 주세요.',
    mark:'앞에는 하트가 붙은 봉투를, 모서리를 둥글린 네모난 밑면에는 작은 보그리 서명을 담았어요.',
    alt:'하트로 봉한 작은 봉투 장식이 있는 빨간 도자기 우체통', scene:'우체통 윗면의 홈에 겨울 숲 그림 엽서를 꽂은 모습'
  },
  moon: {
    name:'밤 한 조각 반지 접시', title:'Moon Catcher', price:32000, kind:'오브제',
    intro:'손을 씻기 전 잠깐 빼 둔 반지 하나. 오늘 밤에는 달 끝에 걸어 두세요.',
    heading:'달에는 반지를, 별 사이에는 귀걸이를',
    story:'짙은 남색 접시 한가운데 작은 초승달을 세웠어요. 달 끝에 반지를 살짝 걸면 가느다란 고리가 달의 궤도처럼 보여요. 자주 쓰는 귀걸이는 오목한 밤하늘에 나란히 두세요.',
    spec:'아이보리 초승달과 남색 별무늬 접시가 한 몸인 도자기 장신구 받침 1점. 반지는 포함되지 않습니다.',
    care:'옮길 때는 달 아래의 접시 부분을 잡아 주세요. 반지가 걸리면 힘을 주지 말고 접시 위에 놓아주세요. 먼지는 부드러운 마른 천으로 닦아 주세요.',
    mark:'별이 흩어진 남색 가장자리 안쪽, 흙빛이 드러난 바닥 한가운데 작은 이름을 찍었어요.',
    alt:'금빛 별이 그려진 남색 접시와 아이보리 초승달', scene:'초승달 끝에 가느다란 반지 한 개가 걸린 모습'
  },
  berry: {
    name:'피스타치오 베리 머그', title:'Pistachio Berry', price:36000, kind:'머그',
    photo:'0.webp', life:'1.webp', intro:'눈 덮인 가지에 맺힌 빨간 열매처럼, 크리스마스를 닮은 머그.',
    heading:'한 모금마다 만나는 색', story:'부드러운 초록빛 사이로 붉은 유약이 흘러내리고, 잔 안쪽에는 주홍빛이 겹겹이 돌아요.'
  },
  cherry: {
    name:'체리 쿠키 머그', title:'Cherry Cookie', price:32000, kind:'머그',
    photo:'2.webp', life:'3.webp', intro:'크림색 바탕에 콕콕 박힌 갈색 점과 그 위로 번지는 체리빛 띠.',
    heading:'안쪽에는 캐러멜빛', story:'잔을 기울이면 안쪽의 짙은 갈색과 가장자리의 캐러멜빛이 함께 보여요.'
  }
}
const options = {}
function optionKey(id,finish,size) {
  return [id,finish,size].filter(Boolean).join('-')
}
for (const [id, work] of Object.entries(works)) {
  work.photo ??= id + '.webp'
  work.life ??= id + '-life.webp'
  if (!work.sizes) {
    options[id] = {...work, label:''}
    continue
  }
  for (const finish of Object.keys(work.finishes || {'':null})) {
    for (const [size,price] of Object.entries(work.sizes)) {
      const label = [work.finishes?.[finish].name, size, size==='Basic + Mini'?'세트 2점':'단품 1점'].filter(Boolean).join(' · ')
      options[optionKey(id,finish,size)] = {name:work.name, price, label, photo:finish ? finish+'.webp' : work.photo}
    }
  }
}

const cart = Object.fromEntries(Object.keys(options).map(key => [key,0]))
const storageKey = 'bogri.bag.v3'
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || localStorage.getItem('bogri.bag.v2') || 'null')
  if (saved) {
    for (const key in cart) {
      if (Number.isInteger(saved[key]) && saved[key] >= 0 && saved[key] <= 99) cart[key] = saved[key]
    }
    // Each former pairing contained one Mini above one Basic.
    for (const [key,n] of Object.entries(saved)) {
      if (!Number.isInteger(n) || n<1 || n>99) continue
      const pair = key.match(/^palette-(red|white|brown)-(red|white|brown)$/)
      if (key!=='snow' && !pair) continue
      const [,top,bottom] = pair || [null,'snow','snow']
      if (top===bottom && top!=='snow' && top!=='brown') {
        cart[optionKey(top,'','Basic + Mini')] = n
      } else if (top!=='brown' && bottom!=='brown') {
        cart[top+'-Mini'] = n
        cart[bottom+'-Basic'] = n
      } else {
        const label = {red:'빨강',white:'흰색',brown:'갈색'}
        cart[key] = n
        options[key] = {name:'이전 색상 조합',label:`Mini ${label[top]} · Basic ${label[bottom]}`,price:44000,photo:'palette.webp',retired:true}
      }
    }
  } else {
    const old = JSON.parse(localStorage.getItem('bogri.winter.cart'))
    for (const [i,key] of ['berry','cherry'].entries()) {
      const n = old?.[i]
      if (Number.isInteger(n) && n>0 && n<=99) cart[key] = n
    }
  }
} catch {}
function countItems() {
  document.querySelector('#count').textContent = Object.values(cart).reduce((sum,n) => sum+n,0)
}
function change(key,delta) {
  cart[key] = Math.max(0, Math.min(99,cart[key]+delta))
  try {localStorage.setItem(storageKey,JSON.stringify(cart))} catch {}
  countItems()
  basket()
}
function basket() {
  const keys = Object.keys(cart).filter(key => cart[key])
  if (!keys.length) return show('장바구니','담은 작품이 없습니다.')
  const total = keys.reduce((sum,key) => sum + options[key].price * cart[key],0)
  const rows = keys.map(key => {
    const item = options[key]
    return `<div class="line"><img src="${item.photo}" alt=""><div>${item.name}<br>
      <small>${item.label}</small><br>${money(item.price*cart[key])}</div>
      <button aria-label="수량 줄이기" onclick="change('${key}',-1)">−</button>${cart[key]}
      <button aria-label="수량 늘리기" onclick="change('${key}',1)" ${cart[key]===99 || item.retired?'disabled':''}>+</button></div>`
  }).join('')
  if (keys.some(key => options[key].retired)) {
    return show('장바구니', rows+'<p>갈색이 포함된 이전 조합은 판매가 종료되었어요. 해당 조합을 빼고 진행해 주세요.</p>')
  }
  show('장바구니',rows+`<p>상품 합계　${money(total)}</p><button class="action" onclick="payment(${total})">결제 수단 선택</button>`)
}
countItems()

const main = document.querySelector('main')
function card(id) {
  const item = works[id]
  return `<a class="card" href="?product=${id}">
    <div class="photos"><img src="${item.photo}" alt="${item.alt || item.name}">
    <img class="alternate" src="${item.life}" alt=""></div>
    <div class="row"><h3>${item.title}</h3><span>${item.sizes ? money(Math.min(...Object.values(item.sizes)))+'부터' : money(item.price)}</span></div>${item.name}</a>`
}
function home() {
  document.body.classList.add('home')
  main.innerHTML = `<section class="hero">
    <img src="winter.webp" alt="겨울 햇살 아래 나란히 포갠 보그리 눈사람 잔과 빨간 잔">
    <div><p>BOGRI　/　WINTER COLLECTION</p><h1>A little <i>winter</i></h1>
    <a href="?product=snow">눈사람 잔 만나보기　 ↗</a></div>
  </section>
  <section id="collection">
    <div class="row"><h2>Shop</h2><nav aria-label="작품 종류">${['전체','컵','다기','오브제','머그'].map(kind => `<button>${kind}</button>`).join('')}</nav></div>
    <div class="grid"></div>
    <p class="note">AI 연출 이미지 · 가격은 예시입니다.</p>
  </section>`
  const filters = main.querySelectorAll('nav button')
  function filter(kind) {
    filters.forEach(button => button.setAttribute('aria-pressed',button.textContent===kind))
    main.querySelector('.grid').innerHTML = Object.keys(works)
      .filter(id => kind==='전체' || works[id].kind===kind).map(card).join('')
  }
  filters.forEach(button => button.onclick = () => filter(button.textContent))
  filter('전체')
}

function rotationDemo() {
  return `<div class="demo"><div class="model" role="img">
    <div class="cup top"><b class="face"></b></div><div class="cup bottom"><b class="dots"></b></div>
  </div><div class="choices"><strong>두 잔을 포갠 모습 · 별도 구매</strong>
    ${['Mini','Basic'].map(size => `<div><span>${size}</span><button class="turn">반 바퀴 돌리기 ↻</button></div>`).join('')}
    <small aria-live="polite"></small></div></div>`
}
function bindRotation() {
  const model = main.querySelector('.model')
  const sides = [...model.querySelectorAll('b')]
  function describe() {
    const label = sides.map((side,i) => (i?'Basic ':'Mini ')+(side.className==='face'?'얼굴':'단추')).join(' · ')
    model.setAttribute('aria-label',label)
    main.querySelector('.choices small').textContent = label
  }
  main.querySelectorAll('.turn').forEach((button,i) => {
    button.setAttribute('aria-label',(i?'Basic':'Mini')+' 반 바퀴 돌리기')
    button.onclick = () => {
      sides[i].className = sides[i].className==='face' ? 'dots' : 'face'
      describe()
    }
  })
  describe()
}

function configure(id, item, showFinish) {
  const box = main.querySelector('#configure')
  const group = (title,choices,name) => `<fieldset><legend>${title}</legend>
    ${Object.entries(choices).map(([key,label],i) => `<label>
      <input type="radio" name="${name}" value="${key}" ${i===0?'checked':''}>
      <span>${label}</span></label>`).join('')}</fieldset>`
  const sizes = Object.fromEntries(Object.keys(item.sizes).map(size => [size,
    size==='Basic + Mini'?'Basic + Mini · 세트':size==='Basic'?'Basic · 큰 잔':'Mini · 작은 잔']))
  if (item.finishes) {
    const glazes = Object.fromEntries(Object.entries(item.finishes).map(([key,value])=>[key,value.name]))
    box.innerHTML = group('유약',glazes,'finish')
  }
  box.insertAdjacentHTML('beforeend', group('크기와 구성',sizes,'size'))
  function update() {
    const finish = box.querySelector('[name=finish]:checked')?.value
    const size = box.querySelector('[name=size]:checked').value
    const key = optionKey(id,finish,size)
    const choice = options[key]
    main.querySelector('#price').textContent = money(choice.price)
    main.querySelector('#spec').textContent = item.name+' · '+choice.label+
      (size==='Basic + Mini'?' (Basic 1점, Mini 1점)':'')
    const add = main.querySelector('#add')
    add.textContent = choice.label+' 담기'
    add.onclick = () => change(key,1)
  }
  box.onchange = event => {
    if (event.target.name==='finish') showFinish(event.target.value)
    update()
  }
  update()
}

function detail(id) {
  const item = works[id]
  document.title = item.name+' · bogri'
  const care = item.care ?? (id==='incense' ?
    '불이 붙은 향은 자리를 비우지 말고 환기해 주세요. 가연물과 어린이, 반려동물에게서 떨어진 평평한 곳에서 사용하고 재가 완전히 식은 뒤 치워 주세요.' :
    '부드러운 수세미로 하나씩 씻고 급격한 온도 변화를 피해주세요.' +
    (item.kind==='컵' ? ' 두 잔은 비우고 물기를 닦은 뒤 평평한 곳에서 입구끼리 맞대세요. 옮길 때는 한 점씩 들어주세요.' : ''))
  const views = [
    {src:item.photo, alt:item.alt || item.name+' 옆면'},
    {src:item.life, alt:item.scene || item.name+' 안쪽'}
  ]
  if (item.mark) views.push({src:item.base || id+'-base.webp', alt:item.name+' 바닥의 작은 bogri 각인'})
  main.innerHTML = `<article>
    <a href="./#collection" class="back">←　작품 목록</a>
    <section class="product">
      <div><img id="photo" src="${item.photo}" alt="${views[0].alt}">
        <div class="thumbnails">${views.map(({src,alt},i)=>`<button aria-pressed="${i===0}"><img src="${src}" alt="${alt}"></button>`).join('')}</div>
      </div>
      <div class="info"><h1>${item.title}</h1>
        <div class="row"><h2>${item.name}</h2><span id="price" aria-live="polite">${item.sizes ? "" : money(item.price)}</span></div>
        <p>${item.intro}</p>
        <div id="configure"></div>
        <button class="action" id="add">장바구니 담기</button>
        <p class="note">AI 연출 이미지 · 가격과 구성은 예시입니다.</p>
        <details open><summary>제품 구성</summary><p id="spec">${item.spec || '도자기 머그 1점'}</p></details>
        <details><summary>사용과 관리</summary><p>${care}</p></details>
        <details><summary>배송과 교환</summary><p>시안에서는 주문과 배송이 진행되지 않습니다. 발송 일정과 교환 기준은 판매 시작 전에 안내할 예정입니다.</p></details>
      </div>
    </section>
    <section class="story">
      <div><h2>${item.heading}</h2><p id="story">${item.story}</p>${id==='snow'?rotationDemo():''}</div>
      <img id="scene" src="${item.life}" alt="${views[1].alt}">
    </section>
    ${item.mark ? `<section class="signature">
      <img src="${views[2].src}" alt="${views[2].alt}">
      <div><h2>바닥에 남긴 작은 서명</h2><p>${item.mark}</p></div>
    </section>` : ''}
    <a class="back" href="./#collection">←　다른 작품 보기</a>
  </article>`
  const photo = main.querySelector('#photo')
  const thumbs = main.querySelectorAll('.thumbnails button')
  thumbs.forEach((button,i) => {
    button.onclick = () => {
      photo.src = views[i].src
      photo.alt = views[i].alt
      thumbs.forEach(other=>other.setAttribute('aria-pressed',button===other))
    }
  })
  function showFinish(key) {
    const finish = item.finishes[key]
    views.forEach((view,i) => {
      view.src = key+(i===0?'.webp':'-life.webp')
      view.alt = finish.name+' '+(i===0?item.alt:item.scene)
      const thumb = thumbs[i].querySelector('img')
      thumb.src = view.src
      thumb.alt = view.alt
    })
    thumbs[0].click()
    const scene = main.querySelector('#scene')
    scene.src = views[1].src
    scene.alt = views[1].alt
    main.querySelector('#story').textContent = finish.story+' '+item.story
  }
  if (id==='snow') bindRotation()
  if (item.finishes) showFinish(id)
  if (item.sizes) configure(id,item,showFinish)
  else document.querySelector('#add').onclick = () => change(id,1)
}
const product = new URLSearchParams(location.search).get('product')
if (product==='palette') location.replace('./#collection')
else if (Object.hasOwn(works,product)) detail(product)
else home()
