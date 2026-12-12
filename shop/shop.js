const panel = document.querySelector('dialog')
panel.addEventListener('click',e=>{
  if(e.target!==panel) return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) panel.close()
})
const money = value => value.toLocaleString('ko-KR') + '원'
function show(title, content) {
  document.querySelector('#title').textContent = title
  document.querySelector('#body').innerHTML = content
  document.querySelector('#feedback').textContent = ''
  if (!panel.open) panel.showModal()
  panel.scrollTop = 0
}
function openMenu() {
  const descriptions={bogri:'시그니처',standard:'포개잔 · 기본 식기',glaze:'유약의 번짐',lab:'딤플 · 파란굽 · 한결',season:'계절의 도자기'}
  show('bogri',`<nav class="drawer" aria-label="전체 메뉴">
    <p>쓰고 나서도 곁에 두고 싶은 모양</p><button class="find-menu" onclick="findWork()">상품 검색 <span>↗</span></button>
    <div class="menu-lines">${Object.entries(lineLabels).map(([key,label])=>
      `<a href="./#${key}"><strong>${label}</strong><small>${descriptions[key]}</small><span>↗</span></a>`).join('')}</div>
    <div class="menu-info">
      <a href="./?about">보그리 소개</a><button onclick="guide()">이용 안내</button>
      <button onclick="login()">로그인</button>
    </div>
    <a class="social" href="https://www.instagram.com/bogristudio/">Instagram ↗</a>
  </nav>`)
  panel.querySelectorAll('a').forEach(link=>link.onclick=()=>{panel.close(); if(link.href===location.href) main.querySelector('#catalog')?.scrollIntoView()})
}
function findWork(){
  show('상품 검색',`<div class="finder"><input type="search" aria-label="상품 검색" placeholder="이름, 색상, 컬렉션으로 검색" autocomplete="off"><div aria-live="polite"></div></div>`)
  const input=panel.querySelector('input')
  const list=input.nextElementSibling
  const normalize=str=>str.toLowerCase().replace(/[\s·-]/g,'')
  input.oninput=()=>{
    const q=normalize(input.value)
    const ids=q?Object.values(lines).flat().filter(id=>{
      const w=works[id]
      return normalize([w.name,w.kind,w.title,lineName(id),...Object.values(colorsFor(id)||{})].join(' ')).includes(q)
    }):['pair','pairmini','shore','crest','stillwater','snow']
    list.innerHTML=`<p>${q?'검색 결과 '+ids.length+'개':'추천 상품'}</p>`+ids.map(id=>{
      const w=works[id]
      const tone=Object.entries(colorsFor(id)||{}).find(([,label])=>q&&normalize(label).includes(q))?.[0]
      return `<a href="?product=${id}${tone?'&tone='+tone:''}"><img loading="lazy" alt="" src="${tone?options[variantKey(id,tone)].photo:w.photo}"><span>${w.name}<small>${tone?colorsFor(id)[tone]:lineName(id)} · ${money(w.price)}</small></span>↗</a>`
    }).join('') || ''
    if(!ids.length) list.insertAdjacentHTML('beforeend','다른 이름이나 색상으로 검색해 보세요.')
  }
  input.oninput()
  input.focus()
}
function about() {
  document.title='보그리 이야기 · bogri'
  const collections={
    bogri:'손바닥에 차는 둥근 그릇과 작은 오브제',
    standard:'두 개씩 포개는 잔과 매일 쓰는 기본 식기',
    glaze:'같은 색에서도 저마다 다르게 번지는 유약',
    lab:'손끝이 닿는 자리부터 새롭게 빚은 생활 도자기',
    season:'해마다 이맘때 다시 꺼내는 도자기'
  }
  main.innerHTML=`<div class="identity">
    <section class="opening">
      <img src="white-life.webp" alt="오후 햇빛이 드는 나무 선반에 포갠 흰 잔 두 개">
      <div>
        <small>bogri studio</small>
        <h1>쓰고 나서도<br>곁에 두고 싶은 모양</h1>
        <p>설거지를 마치고도 찬장에 넣지 않는 그릇이 있어요.</p>
        <p>휴일 아침, 둘이 마주 앉아 커피를 마셔요. 잔을 씻어 말린 뒤엔 두 개를 포개요. 입구끼리 맞닿는 순간, 창가에 작은 조각 하나가 생겨요.</p>
        <p>보그리는 매일 쓰는 그릇과 집 안에 두고 보는 오브제를 손으로 빚어요. 가끔은 한 가지가 두 가지 일을 다 해요.</p>
      </div>
    </section>
    <section class="wordmarks" id="wordmarks" aria-labelledby="marks-title">
      <h2 id="marks-title">보그리의 두 가지 서명</h2>
      <p>좋아하는 것을 담으면, 행복이 보글보글 .ᐟ</p>
      <div class="marks">
        <figure>
          <div><img src="bogri.svg?v=studio24" alt="글자마다 높이와 기울기가 다른 보그리 손글씨 로고"></div>
          <figcaption><h3>손글씨</h3>
          <p>흙을 손으로 꾹 눌렀을 때처럼 획의 끝을 둥글게 남겼어요. 조금씩 다른 높이로 옹기종기 모인 다섯 글자는 보그리의 첫인사예요.</p></figcaption>
        </figure>
        <figure>
          <div><img src="bogri-standard.svg" alt="둥근 곡선과 반듯한 획을 살린 보그리 스탠다드 로고"></div>
          <figcaption><h3>Standard</h3>
          <p>선반에 잔을 나란히 세우듯 다섯 글자의 아래쪽을 가지런히 맞췄어요. 매일 쓰는 스탠다드 식기의 부드러운 곡선은 b와 o에 담았어요.</p></figcaption>
        </figure>
      </div>
    </section>
    <section class="gesture">
      <div class="diptych"><img src="bird-life.webp" alt="버터 접시 뚜껑의 작은 새 손잡이"><img src="leaf-life.webp" alt="잎사귀의 오목한 자리에 놓인 나무 숟가락"></div>
      <div>
        <h2>손이 가는 자리를 둥글게</h2>
        <p>버터 접시를 열 때 손끝으로 새 한 마리를 살짝 들어 올려요. 차를 젓고 난 숟가락은 살짝 말린 잎 위에 쉬어 가고요.</p>
        <p>보그리가 좋아하는 귀여움은 이런 거예요. 손잡이를 쥐거나 숟가락을 내려놓을 때 문득 알아차리는 작은 재미.</p>
      </div>
    </section>
    <section class="present">
      <img src="twins-life.webp" alt="높이가 다른 두 입구에 나란히 꽂은 흰 꽃과 연보라 꽃">
      <div>
        <h2>누구의 집에 놓일까요?</h2>
        <p>꽃을 한 송이씩 사 오는 친구에게는 긴 줄기도 짧은 줄기도 꽂을 수 있는 화병을. 아침마다 커피를 내려 마시는 나에게는 손가락이 편히 걸리는 머그를.</p>
        <p>그 사람의 평소 모습이 떠오르면, 선물 고르기가 한결 쉬워져요.</p>
      </div>
    </section>
    <section class="collections">
      <h2>보그리의 다섯 컬렉션</h2>
      ${Object.keys(lines).map(key=>`<a href="./#${key}"><b>${lineLabels[key]}</b><span>${collections[key]}</span>↗</a>`).join('')}
    </section>
    <p class="note">제품 사진은 디자인 시안을 바탕으로 한 AI 연출 이미지입니다.</p>
  </div>`
  if(location.hash==='#wordmarks') document.getElementById('wordmarks').scrollIntoView()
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
function payment(total, item) {
  const pieces=(item?[item]:Object.keys(cart).filter(k=>cart[k]).map(k=>options[k])).filter(o=>o.code)
  if(pieces.some(unavailable)) return show('품절','<p>이미 판매된 번호예요. 다른 무늬를 골라 주세요.</p>')
  const summary=item ? `<div class="line checkout-item">
    <img src="${item.photo}" alt=""><div><strong>${item.name}</strong><br>${item.label || '수량 1개'}</div>
  </div>` : ''
  const back=item ? '<button class="action" onclick="panel.close()">상품으로 돌아가기</button>' : '<button class="action" onclick="basket()">장바구니로 돌아가기</button>'
  show('결제 수단 선택',summary+`<p class="checkout-total">상품 합계 <strong>${money(total)}</strong></p>
    <p>체험용 화면으로 실제 주문이나 결제는 진행되지 않습니다.</p>` +
    provider('naver','네이버페이') + provider('kakao','카카오페이') + (pieces.length?'<button class="action" id="simulate">이 기기에서 품절 체험 · '+pieces.length+'점</button>':'') + back)
  if(pieces.length) panel.querySelector('#simulate').onclick=()=>{
    if(pieces.some(unavailable)) return location.reload()
    try{
      for(const piece of pieces){
        localStorage.setItem(stockKey(piece),'sold')
        for(const k of Object.keys(cart)) if(options[k]===piece) cart[k]=0
      }
      localStorage.setItem(storageKey,JSON.stringify(cart))
    }catch{return show('저장 오류','이 브라우저에서 저장 공간을 사용할 수 없어요.')}
    show('품절 체험', '<p>'+pieces.map(o=>o.label).join(', ')+'만 이 브라우저에서 품절로 표시해요. 실제 결제는 진행되지 않았어요.</p><button class="action" onclick="location.reload()">확인</button>')
    panel.addEventListener('close',()=>location.reload(),{once:true})
  }
}


// Old bud-cup URLs return to the current collection. Preserve saved bag entries for removal.
const archivedCups=['PB-01','PB-02','CC-01','CC-02','PB-03','PB-04','CC-03','CC-04']
const glazed={}
const formerGlaze={}
// The first finish retains the existing product URL and bag key.
const glazeMenu={
  grip:['딤플 유약 컵','컵',37000,[
    [1,'쪽빛','짙은 남색이 엄지 아래에서 크게 굽이쳐요.'],
    [4,'이끼','입구의 짙은 초록이 모래빛 위로 짧게 떨어져요.'],
    [7,'산호','살구색 바탕에 분홍이 부드럽게 피어올라요.'],
    [2,'쪽빛','가는 물줄기가 밑동까지 길게 이어져요.'],
    [3,'쪽빛','푸른 물결이 대각선으로 잔을 감싸요.'],
    [5,'이끼','올리브빛 띠가 넓게 휘어져요.'],
    [6,'이끼','짙은 초록 방울이 양옆에 맺혔어요.'],
    [8,'산호','입구 아래 붉은 방울이 길게 늘어져요.'],
    [9,'산호','분홍색과 흰색이 거품처럼 포개져요.']]],
  duo:['두마디 컵','컵',35000,[
    [1,'쪽빛','흰 바탕에 쪽빛이 두 번 부풀어 올라요.'],
    [2,'청옥','잘록한 허리를 따라 꿀빛과 옥빛이 만나요.'],
    [3,'자두','자줏빛과 복숭앗빛이 아랫마디까지 흘러요.']]],
  petal:['꽃잎 접시','접시',37000,[
    [1,'산딸기','가운데 맺힌 진분홍이 여섯 갈래로 번져요.'],
    [2,'쪽빛','꽃잎 끝으로 갈수록 푸른빛이 옅어져요.'],
    [4,'이끼','짙은 이끼색 중심에서 연둣빛 꽃잎이 펼쳐져요.']]],
  tri:['세모 볼','볼',32000,[
    [1,'물빛','세 모서리 사이에 푸른 물빛이 차올라요.'],
    [2,'살구','살구빛 바탕에 붉은색이 세 갈래로 퍼져요.'],
    [4,'비취','청록빛 사이로 옅은 연두색이 스며들어요.']]],
  fan:['부채 머그','머그',39000,[
    [3,'비취','비취색 아래로 짙은 청록빛이 번져요.'],
    [1,'산딸기','둥근 손잡이 옆으로 분홍과 귤빛이 겹쳐요.'],
    [2,'쪽빛','남빛 물결이 잔 안쪽까지 이어져요.']]],
  coupe:['높은 굽잔','컵',38000,[
    [4,'캐러멜','캐러멜빛이 넓은 잔 아래에 맺혀요.'],
    [1,'산딸기','우윳빛 굽 위로 산딸기빛 유약이 짧게 흘러요.'],
    [2,'이끼','짙은 초록 아래로 연둣빛이 비쳐요.']]],
  flute:['꽃결 컵','컵',33000,[
    [3,'연보라','분홍빛이 세로로 번지고 안쪽은 연보라색으로 물들어요.'],
    [1,'쪽빛','꽃잎처럼 굽은 입구에서 쪽빛이 길게 내려와요.'],
    [2,'꿀빛','노란 유약이 골 사이에 모여 호박빛으로 짙어져요.']]],
  tulip:['튤립 머그','머그',36000,[
    [3,'살구','살구색 위로 호박빛 유약이 방울져 흘러요.'],
    [2,'쪽빛','우윳빛 사이로 파란 물길이 굽까지 이어져요.'],
    [4,'자두','짙은 자줏빛이 연보라와 섞여 흘러내려요.']]],
  low:['낮은 머그','머그',32000,[
    [3,'올리브','넓은 올리브색 띠 한가운데로 숲빛 선이 지나가요.'],
    [2,'쪽빛','짙은 파란 띠 위로 옅은 하늘색이 포개져요.'],
    [4,'캐러멜','꿀빛과 갈색이 겹쳐 테두리 아래로 짧게 흘러요.']]]
}
glazeMenu.duo[3].push([4,'밤빛','두 마디에 따뜻한 갈색이 감돌아요.'])
glazeMenu.petal[3].push([3,'꿀빛','꽃잎을 따라 노란빛이 번져요.'])
glazeMenu.tri[3].push([3,'자두','세 모서리에 보랏빛이 스며들어요.'])
glazeMenu.fan[3].push([4,'귤빛','입구 아래 주황빛이 따뜻하게 감돌아요.'])
glazeMenu.coupe[3].push([3,'남빛','잔 위에 깊은 푸른빛이 내려앉았어요.'])
glazeMenu.flute[3].push([4,'올리브','골마다 초록빛 농도가 달라요.'])
const prefixes={grip:'DG',duo:'DU',petal:'PT',tri:'TR',fan:'FN',coupe:'CP',flute:'FL',tulip:'TP',low:'LW'}
const pieceCode=(id,n)=>prefixes[id]+'-'+String(n).padStart(2,'0')
const glazeColors={}
for(const [id,[name,kind,price,finishes]] of Object.entries(glazeMenu)){
  const [selected,title,intro]=finishes[0]
  const image=id+selected
  glazeColors[id]=Object.fromEntries(finishes.map(([n,label])=>['glaze'+n,label+' · '+pieceCode(id,n)]))
  glazed[id]={name,kind,title,price,intro,photo:image+'.webp',life:image+'-life.webp',
    alt:name+' · '+title,scene:name+' 위에서 본 모습',spec:name+' · 단품 1개'}
  if(id==='grip'){
    Object.assign(glazed[id],{heading:'손이 닿는 자리',story:'비스듬히 뻗은 엄지 홈 맞은편에 검지부터 새끼손가락까지 서로 다른 길이로 네 자리를 냈어요. 잔을 돌려 유약이 홈 가장자리에서 어떻게 짙어지는지 살펴보세요.',scene:'네 손가락 홈이 있는 뒷면',spec:'컵 1개 · 지름 8 × 높이 10 cm · 280 mL'})
    continue
  }
  for(let n=1;n<=4;n++){
    const key=n===1&&id==='tulip'?'berry':n===1&&id==='low'?'cherry':id+n
    formerGlaze[key]={id,name:name+' 0'+n,photo:({berry:'0',cherry:'2'}[key]||key)+'.webp',
      label:'번호별 판매 종료 · 다시 선택해 주세요',price:0,retired:true}
  }
}
const pairTones={white:'밀크 화이트',red:'체리 레드',green:'포레스트 그린',brown:'체스트넛 브라운'}
const pairs={}
for(const [id,size] of [['pair','Basic'],['pairmini','Mini']]){
  const name='포개잔 – '+size
  pairs[id]={name,title:'2개 한 세트',kind:'컵',size,pair:true,price:size==='Basic'?52000:36000,
    photo:'pair-white'+(size==='Mini'?'mini':'')+'.webp',life:'white-life.webp',alt:name+' 두 개',scene:'같은 크기의 포개잔 두 개를 맞댄 모습',
    spec:'같은 색, 같은 크기의 잔 2개 한 세트',
    heading:'두 잔을 포개면',story:'입구를 맞대면 두 개의 동그라미가 위아래로 이어져요. 다 쓴 뒤 물기를 닦고 평평한 곳에서만 포개 주세요.',
    care:'부드러운 수세미로 하나씩 씻어 주세요. 포갠 채로 옮기지 말고 한 잔씩 들어 주세요.'}
}
const retiredLab=['dimplebowl','dimplemug','hills','meadow','toast','herb','taco','quill']
const morning={
  bluepot:{name:'파란굽 뚜껑 공기',title:'Blue Foot Bowl',kind:'볼',price:41000,
    spec:'공기와 뚜껑 각 1개 · 지름 12 × 높이 10 cm · 350 mL',intro:'둥근 공기에 납작한 손잡이가 달린 뚜껑을 얹었어요.',
    heading:'밥을 먼저 퍼 둔 날',story:'달걀이 익는 동안 잠깐 뚜껑을 덮어 두세요. 하얀 그릇 아래 짧게 드러나는 파란 굽에는 붓이 지나간 결이 남아요.',scene:'뚜껑을 열고 밥을 담은 모습',usage:'높이는 뚜껑을 포함해요. 밀폐되지 않으니 옮길 땐 몸통을 잡아 주세요.'},
  bluetray:{name:'파란굽 토스트 접시',title:'Blue Foot Toast',kind:'접시',price:33000,
    spec:'접시 1개 · 가로 19 × 세로 17 × 높이 3 cm',intro:'식빵 한 장 둘레에 버터 나이프가 놓일 만큼 여백을 두었어요.',
    heading:'끝이 살짝 들린 네모',story:'식탁에 앉으면 접시 아래 감춰져 있던 파란 선이 보여요. 모서리 네 곳을 살짝 말아 올려 빵가루가 접시 안에 머물러요.',scene:'버터를 올린 식빵 한 장',usage:'가로와 세로는 가장자리까지 포함한 길이예요.'},
  bluehandle:{name:'파란굽 모닝 머그',title:'Blue Foot Mug',kind:'머그',price:35000,
    spec:'머그 1개 · 지름 8 × 높이 11 cm · 320 mL',intro:'길게 뻗은 네모 손잡이와 낮은 굽을 같은 파랑으로 이었어요.',
    heading:'식탁에 그린 한 획',story:'진한 커피를 부으면 안쪽에 남은 흰 띠와 바닥의 푸른 띠가 나란해져요. 구운 빵 옆에 두고 천천히 마셔 보세요.',scene:'블랙커피가 담긴 파란 손잡이 머그',usage:'지름은 손잡이를 제외한 입구 기준이에요.'},
  foldtea:{name:'한결 찻잔',title:'Fold Tea',kind:'컵',price:32000,
    spec:'찻잔 1개 · 지름 10 × 높이 6 cm · 190 mL',intro:'잔 아래에서 시작된 사선 하나가 손잡이까지 올라가요.',
    heading:'옅은 녹색 위에 뜬 찻잎',story:'차를 넓고 얕게 따르기 좋은 잔이에요. 몸통을 한 바퀴 돌려 보면 얇게 접힌 능선을 따라 빛이 천천히 움직여요.',scene:'꽃을 띄운 차 한 잔',usage:'입구 지름에 손잡이는 포함되지 않아요.'},
  foldpour:{name:'한결 소스 저그',title:'Fold Pour',kind:'다기',price:28000,
    spec:'저그 1개 · 폭 9 × 높이 8 cm · 150 mL',intro:'동그란 몸통 끝을 살짝 당겨 가느다란 물길을 냈어요.',
    heading:'마지막에 더하는 한 줄',story:'샐러드를 나눈 뒤 레몬 드레싱을 각자 원하는 만큼 둘러요. 오후엔 커피 옆에 우유를 담아 두기 좋은 크기예요.',scene:'샐러드에 드레싱을 붓는 모습',usage:'손잡이가 없으니 뜨거운 액체는 피해주세요.'},
  foldvase:{name:'한결 화병',title:'Fold Vase',kind:'화병',price:49000,
    spec:'화병 1개 · 폭 9 × 높이 22 cm · 입구 3 cm',intro:'연분홍 주름을 비스듬히 올려 가느다란 목에서 모았어요.',
    heading:'꽃 한 줄기의 방향',story:'창가에 두고 조금씩 돌리면 주름 사이로 긴 그림자가 져요. 줄기가 가는 코스모스 두세 송이만 느슨하게 꽂아 보세요.',scene:'분홍과 흰 코스모스를 꽂은 화병',usage:'방수 시험 전이라 마른 꽃으로 연출해 주세요.'}
}
const yeoul={
  shore:{name:'여울 맞접시 세트',title:'Yeoul · Shore',kind:'접시',price:44000,pack:'접시 2개 한 세트',
    spec:'코발트 1개와 아이보리 1개 · 나란히 놓았을 때 가로 21 × 세로 16 × 높이 2.5 cm',
    intro:'두 사람이 앞접시로 하나씩 쓰다가 식탁 가운데 모아 보세요. 서로 다른 두 곡선이 둥근 사각형으로 이어져요.',
    heading:'한 접시만큼 가까이',story:'방울토마토는 파란 쪽에, 모차렐라는 흰 쪽에. 한입씩 나눠 먹다가 그릇 사이를 조금 벌리면 물길이 넓어져요.',
    alt:'물결 모양 가장자리를 맞댄 코발트와 아이보리 접시 두 개',scene:'두 접시를 벌려 토마토와 모차렐라를 따로 담은 모습',
    usage:'두 접시가 서로 분리되는 구성입니다. 각각 가장 긴 쪽은 약 21 cm예요. 한 장씩 들어 옮겨 주세요.',
    care:'곡선이 맞닿는 가장자리가 부딪치지 않도록 따로 씻고 물기를 닦아 주세요.'},
  crest:{name:'여울 한쪽 볼',title:'Yeoul · Crest',kind:'볼',price:38000,
    spec:'연한 청자빛 볼 1개 · 지름 16 × 최대 높이 11 cm · 목표 용량 480 mL',
    intro:'앞쪽은 낮게 열고 반대편은 안으로 살짝 말았어요. 숟가락을 어느 손에 쥐는지에 따라 높은 쪽을 돌려 놓을 수 있어요.',
    heading:'마지막 한 숟갈',story:'아보카도와 반숙 달걀을 밥 위에 올린 한 그릇이에요. 흩어진 밥알을 높은 벽 쪽으로 모아 뜨는 동작에서 모양을 잡았어요.',
    alt:'테두리 한쪽이 파도처럼 높이 말려 올라간 청자빛 볼',scene:'여울 볼에 아보카도와 반숙 달걀을 올린 덮밥',
    usage:'높이는 가장 높은 끝까지 잰 값이에요. 낮은 쪽 위로 넘치지 않게 국물이 적은 덮밥이나 비빔밥에 추천해요.',
    care:'말린 테두리 안쪽은 부드러운 솔로 씻어 주세요. 돌출된 끝을 잡거나 그릇을 포개지 마세요.'},
  stillwater:{name:'여울 물병과 잔',title:'Yeoul · Still Water',kind:'다기',price:62000,pack:'물병과 잔 한 세트',
    spec:'물병 1개 · 지름 9 × 높이 23 cm · 650 mL / 잔 1개 · 지름 8 × 높이 7 cm · 170 mL',
    intro:'물병 어깨에 잔을 뒤집어 얹으면 푸른색이 위아래로 이어져요. 잠들기 전 머리맡에 물 한 잔을 챙기는 습관에서 시작했어요.',
    heading:'협탁 위 한 자리',story:'아침엔 파란 잔을 들어 물을 따르고, 저녁엔 마른 잔을 병 위로 돌려놓아요. 병을 조금씩 돌리면 유약이 그린 수평선도 달라져요.',
    alt:'푸른 유약을 비스듬히 입힌 흰 물병과 짙은 파란 잔',scene:'협탁 위 물병에 파란 잔을 뒤집어 얹은 모습',
    usage:'표시 용량은 각각의 제작 목표예요. 잔은 밀폐 뚜껑이 아니며, 입구와 잔의 맞물림은 시제품에서 확인할 예정이에요.',
    care:'병과 잔을 분리해 옮겨 주세요. 병 안쪽은 긴 병솔로 씻고 완전히 말린 뒤 잔을 얹어 주세요.'}
}
const additions={
  dimplecup:{name:'딤플 컵',title:'Dimple Cup',kind:'컵',price:29000,
    spec:'블루 라일락 · 컵 1개 · 지름 8 × 높이 10 cm · 목표 용량 280 mL',
    intro:'엄지가 올라가는 방향으로 긴 홈을 내고, 반대편에는 네 손가락이 감기는 자리를 따라 길이가 다른 골을 냈어요.',
    heading:'얼음을 띄운 오후',story:'차가운 커피를 따라 보세요. 손으로 잔을 조금씩 돌리면 오목한 자리마다 빛이 머무는 곳이 달라져요.',
    scene:'연보랏빛 딤플 컵을 손으로 쥔 모습',usage:'지름은 윗부분의 바깥 폭이에요. 손잡이가 없어 차갑거나 미지근한 음료에 추천해요.'},
  beak:{name:'꼬리 소스병',title:'Little Beak',kind:'다기',price:27000,
    spec:'소스병 1개 · 가로 10 × 높이 6 cm · 목표 용량 65 mL',intro:'한쪽은 쏙 나온 부리로, 반대쪽은 손가락에 걸리는 짧은 꼬리로 빚었어요.',
    heading:'한 줄기씩',story:'간장이나 드레싱을 작은 종지에 덜어 보세요. 둥근 몸통을 감싸 쥐고 꼬리에 손끝을 가볍게 걸어요.',scene:'작은 소스병에서 간장을 따르는 모습'},
  peanut:{name:'땅콩 간식 접시',title:'Peanut Tray',kind:'접시',price:29000,
    spec:'접시 1개 · 가로 19 × 세로 10 × 높이 3 cm',intro:'땅콩 껍질을 벌린 듯한 두 자리에 오늘의 간식을 나눠 담아요.',
    heading:'먹기 전과 먹고 난 뒤',story:'왼쪽에는 피스타치오를, 오른쪽에는 깐 껍질을 모아요. 가운데가 이어져 있어 마른 간식에 잘 맞아요.',scene:'피스타치오와 껍질을 나눠 놓은 접시'},
  arch:{name:'해 질 녘 북엔드',title:'Sunset Arch',kind:'오브제',price:49000,
    spec:'북엔드 1개 · 가로 12 × 깊이 7 × 높이 14 cm',intro:'남색 아치 안에 작은 노란 공을 두었어요. 책장 한 칸에 해가 지는 풍경이에요.',
    heading:'책과 책 사이',story:'가장 아끼는 책 옆에 놓아 보세요. 가까이서 보면 둥근 지붕 밑으로 작은 해가 보여요.',scene:'책 옆에 세운 남색 아치',
    care:'평평한 선반에서 장식용으로 사용해 주세요. 지지력은 검증 전이라 무거운 책을 기대지 마세요.'}
}
const holiday={
  cane:{name:'지팡이 젓가락 받침',title:'Candy Pair',kind:'오브제',price:22000,
    spec:'젓가락 받침 2개 한 세트 · 개당 길이 6 cm',intro:'빨간 줄무늬 사탕을 닮은 작은 받침 두 개예요.',
    heading:'서로 마주 보는 두 자리',story:'둥글게 굽은 끝을 서로 마주 보게 놓아 보세요. 곧은 부분에 젓가락을 걸치면 겨울 식탁이 완성돼요.',scene:'줄무늬 받침 위에 놓인 나무 젓가락'},
  cottage:{name:'빨간 지붕 불빛집',title:'Little Window',kind:'오브제',price:44000,
    spec:'도자기 집 1개 · 가로 9 × 높이 12 cm · LED 조명 별도',intro:'빨간 지붕 아래 네 칸 창문을 냈어요. 작은 LED 조명을 안에 두면 주황빛이 새어 나와요.',
    heading:'집에 불이 켜지는 시간',story:'겨울 저녁, 창가에 올려 두고 유리에 비치는 불빛을 함께 즐겨 보세요.',scene:'따뜻한 LED 불빛이 켜진 도자기 집',
    care:'배터리식 LED 티라이트 전용이에요. 불을 붙이는 초나 향은 넣지 마세요. 청소 전에는 조명을 빼 주세요.'},

 ribbon:{name:'리본 머그',title:'Gift Bow',kind:'머그',price:38000,spec:'머그 1개 · 지름 8 × 높이 9 cm · 목표 용량 280 mL',
 intro:'선물 상자에 묶던 빨간 리본을 머그 손잡이로 만들었어요.',heading:'풀리지 않는 매듭',story:'손가락은 커다란 고리에 걸고, 작은 매듭 옆에는 엄지를 올려 보세요.',scene:'코코아를 담은 리본 머그'},
 fir:{name:'트리 단지',title:'Little Fir',kind:'다기',price:41000,spec:'단지와 뚜껑 각 1개 · 지름 10 × 높이 14 cm',
 intro:'별을 들어 올리면 초록 나뭇가지 아래에 작은 단지가 있어요.',heading:'별 아래 숨은 간식',story:'코코아에 띄울 작은 마시멜로를 담아 보세요. 옮길 때는 단지 아래를 받쳐 주세요.',scene:'뚜껑을 열어 둔 트리 단지'},
 stardish:{name:'별 쿠키 접시',title:'First Star',kind:'접시',price:24000,spec:'접시 1개 · 가로 15 × 세로 14 × 높이 2 cm',
 intro:'별 끝을 둥글게 다듬고 다섯 모서리를 빨간 선으로 이었어요.',heading:'쿠키 한 개 자리',story:'작은 쿠키나 초콜릿을 올려 보세요. 접시 가장자리를 낮게 세워 부스러기가 안에 남아요.',scene:'생강 쿠키를 올린 별 접시'}
}
const vases={
 orbit:{name:'궤도 화병',title:'Orbit',spec:'화병 1개 · 가로 13 × 높이 16 cm',price:46000,intro:'좁은 목에서 넓은 바닥까지 속이 이어져 꽃줄기를 길게 넣을 수 있어요.',heading:'한 바퀴 이어지는 선',story:'화병을 조금씩 돌려 보세요. 어깨를 지나던 선이 낮은 굽 가까이 내려오면서 꽃대와 만나는 각도가 달라져요.',scene:'하얀 코스모스를 꽂은 둥근 궤도 화병'},

 crescent:{name:'초승 화병',title:'Crescent',spec:'화병 1개 · 폭 16 × 높이 15 cm',price:44000,intro:'달의 양 끝 중 높은 쪽에만 작은 입구를 냈어요.',heading:'달 위에 가지 하나',story:'줄기가 한쪽으로 뻗은 가지를 꽂으면 달 안쪽의 빈 공간이 더 또렷해져요.',scene:'노란 미모사를 꽂은 초승 화병'},
 swell:{name:'세 겹 화병',title:'Ripple',spec:'화병 1개 · 지름 10 × 높이 14 cm',price:42000,intro:'물 위에 퍼지는 둥근 파문을 세 겹으로 올렸어요.',heading:'세 겹이 한 몸',story:'나뉜 것처럼 보이지만 안은 하나로 이어져요. 데이지 줄기를 서로 다른 길이로 잘라 꽂아 보세요.',scene:'흰 데이지를 꽂은 세 겹 화병'},
 fold:{name:'접힌 잎 화병',title:'Leaf Fold',spec:'화병 1개 · 폭 11 × 높이 19 cm',price:48000,intro:'잎 한 장이 서로 포개진 모양으로 입구를 빚었어요.',heading:'줄기가 기대는 골',story:'긴 줄기는 높은 가장자리에, 짧은 줄기는 낮은 곡선에 기대어 보세요.',scene:'주황 꽃을 꽂은 접힌 잎 화병'}
}
for(const vase of Object.values(vases)){
 vase.kind='화병'
 vase.care='수밀성 확인 전에는 마른 꽃으로 연출해 주세요. 입구를 잡지 말고 몸통을 받쳐 들어 주세요.'
}
const works = {
  ...Object.fromEntries(['Basic','Mini'].map(size=>{
    const id=size==='Mini'?'snowmini':'snow'
    return [id,{
      name:'눈사람 잔 – '+size,title:'2개 한 세트',kind:'컵',snow:true,size,price:size==='Mini'?40000:56000,
      photo:id+'-set.webp',life:'snow.webp',base:'snow-base.webp',spec:'눈사람 잔 · '+size+' · 2개 한 세트',
      intro:'같은 크기의 두 잔이 한 세트예요. 입구를 맞대면 눈사람이 완성돼요.',
      heading:'얼굴 하나, 단추 세 개',story:'윗잔을 뒤집고 아래 잔은 반 바퀴 돌려 보세요. 얼굴 아래로 단추가 쪼르르 나타나요.',
      mark:'위쪽 잔을 뒤집어 눈사람을 완성하면 머리 꼭대기에 숨겨 둔 이름이 보여요.',
      alt:size+' 눈사람 잔 두 개를 나란히 놓은 모습',scene:'같은 크기의 잔 두 개를 포개 만든 눈사람',
      usage:'수량 1은 잔 2개, 수량 2는 잔 4개예요. 각 잔의 앞면에는 얼굴, 뒷면에는 단추 세 개가 있어요.'
    }]
  })),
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
}
const drops = {
  jam: {
    name:'한 방울 접시',title:'Jam Drop',kind:'접시',price:39000,
    intro:'바삭하게 구운 빵 옆에 잼 한 숟갈. 작은 소스 종지를 접시 가장자리에 붙였어요.',
    heading:'마지막 한 입까지 바삭하게',
    story:'빵을 조금씩 뜯어 빨간 자리에 콕 찍어 보세요. 저녁엔 올리브유와 발사믹을, 감자를 구운 날엔 사워크림을 담아도 좋아요.',
    spec:'일체형 소스 홈이 있는 접시 1점 · 가로 23 × 세로 20 × 높이 2.8 cm',
    alt:'크림색 원형 접시 가장자리에 붙은 산딸기색 소스 홈',scene:'빨간 홈에 잼을 담고 버터 토스트를 올린 모습'
  },
  trio: {
    name:'세 알 긴 접시',title:'Three Peas',kind:'접시',price:36000,
    intro:'완두콩 세 알을 나란히 놓고 그 둘레를 따라 빚었어요. 안쪽은 칸을 나누지 않아 긴 음식도 들어가요.',
    heading:'작은 식탁 한가운데',
    story:'두 사람의 밥그릇 사이에 길게 놓아 보세요. 군만두는 한 알씩 나란히, 길게 만 달걀말이는 통으로. 청록색 테두리가 세 번 굽이쳐요.',
    spec:'긴 접시 1점 · 가로 27 × 세로 11 × 높이 2.5 cm',
    alt:'세 개의 둥근 곡선과 청록 테두리가 있는 연한 민트색 긴 접시',scene:'군만두 세 알을 나란히 올린 긴 접시'
  },
  nook: {
    name:'쉼표 요거트 볼',title:'Spoon Cove',kind:'볼',price:34000,
    intro:'숟가락도 잠깐 쉬어 갈 자리가 있어요. 볼 가장자리를 한 곳만 낮춰 손잡이가 걸쳐지도록 그렸어요.',
    heading:'숟가락 하나가 놓일 만큼',
    story:'우유에 그래놀라를 붓고 과일을 더할 때, 숟가락 손잡이를 파란 홈에 걸쳐 보세요. 홈 아래까지만 담으면 섞을 여유도 생겨요.',
    spec:'홈이 있는 볼 1점 · 지름 13 × 높이 8 cm · 권장 용량 350 mL · 숟가락 제외',
    alt:'남색 굽과 테두리 한쪽에 작은 홈이 있는 흰 볼',scene:'블루베리 요거트를 담고 스푼을 걸친 모습'
  },
  apricot: {
    name:'살구 두 알 파스타 볼',title:'Apricot Duo',kind:'볼',price:48000,
    intro:'낮고 넓은 노란 볼에 살구 두 알을 달았어요. 한 손으로 면을 돌돌 말 때 반대편 손끝이 닿는 자리예요.',
    heading:'소스 한 숟갈까지',
    story:'바닥에서 벽까지 둥글게 이어져요. 면을 비비거나 숟가락으로 남은 소스를 모으기 좋은 곡선이에요. 옮길 때는 장식 대신 바닥을 양손으로 받쳐 주세요.',
    spec:'파스타 볼 1점 · 양쪽 장식 포함 가로 24 × 지름 20 × 높이 6 cm',
    alt:'살구색 구슬 두 개를 단 버터색 파스타 볼',scene:'레몬 파스타를 담은 노란 볼'
  },
  tide: {
    name:'물굽이 라테 잔',title:'Low Tide',kind:'컵',price:35000,
    intro:'손잡이 대신 허리를 쏙 좁혔어요. 위는 거품을 넓게 펼치고 아래는 식탁에 넓게 닿는 모양이에요.',
    heading:'손이 닿는 곳에 물결 하나',
    story:'청록과 우윳빛 유약이 만나는 자리에 손을 감아 보세요. 안쪽은 허리까지만 오목하게 만들고 그 아래는 높은 굽으로 비워 두는 설계예요. 뜨거운 음료는 잔이 식은 뒤 잡아 주세요.',
    spec:'손잡이 없는 굽잔 1점 · 입구 지름 9 × 높이 14 cm · 목표 용량 180 mL · 포개기용 잔과 호환되지 않아요.',
    alt:'허리가 좁고 굽 쪽에 청록 유약이 흐르는 높은 잔',scene:'우유 거품을 올린 라테와 은색 스푼'
  },
  loop: {
    name:'체리 고리 머그',title:'Cherry Loop',kind:'머그',price:38000,
    intro:'분홍빛 잔에 두툼한 체리색 고리를 달았어요. 잔 안쪽도 같은 색이라 마실수록 빨간 동그라미가 하나 더 보여요.',
    heading:'손가락을 거는 작은 도넛',
    story:'낮고 넓은 잔에 커피를 짧게 내려 보세요. 손가락 하나를 걸고 엄지로 고리 윗부분을 짚는 모양을 떠올렸어요. 아이스크림 한 스쿱에 커피를 부으면 작은 아포가토 잔이 돼요.',
    spec:'고리 머그 1점 · 손잡이 포함 가로 13 × 높이 6 cm · 목표 용량 160 mL',
    alt:'체리색 원형 손잡이와 안쪽이 돋보이는 연분홍색 머그',scene:'체리 고리 머그에 담긴 커피와 버터 쿠키'
  }
}

const standard={
  oval:{
    name:'스탠다드 긴 접시',title:'Oval Plate',kind:'접시',price:34000,
    spec:'타원 접시 1점 · 가로 29 × 세로 12 cm',intro:'두 사람 사이 좁은 자리에 놓이는 긴 접시예요. 양 끝을 둥글리고 테두리에 은빛 선을 둘렀어요.',
    heading:'한 줄로 나란히',story:'토마토와 모차렐라를 번갈아 놓고 올리브유를 조금 둘러 보세요. 오른쪽 끝에는 작은 보그리 도장을 눌렀어요.',scene:'긴 접시에 토마토와 모차렐라를 담은 모습'
  },
  square:{
    name:'스탠다드 사각 접시',title:'Soft Square',kind:'접시',price:22000,
    spec:'사각 접시 1점 · 가로 15 × 세로 15 cm',intro:'모서리를 둥글게 다듬은 작은 사각 접시예요. 잔 하나 옆에 조각 케이크를 놓기 좋은 크기로 잡았어요.',
    heading:'작은 네모 한 칸',story:'식사 때는 반찬을 조금 덜어 놓고 차를 마실 때는 디저트를 담아요. 한쪽 모서리에 도장으로 이름을 찍었어요.',scene:'사각 접시에 담긴 딸기 케이크'
  },

  plate:{
    name:'스탠다드 접시',title:'Daily Plate',kind:'접시',price:26000,
    spec:'원형 접시 1점 · 지름 21 × 높이 2 cm',
    intro:'식빵 한 장과 달걀 하나가 나란히 놓이는 크기예요. 가장자리만 살짝 세우고 로고는 다섯 시 방향에 두었어요.',
    heading:'가운데는 넓게',story:'아침에는 크루아상을, 저녁에는 구운 채소를 담아 보세요. 그릇을 다 채워도 작은 이름이 가장자리에 남아요.',
    scene:'하늘색 테이블 위 보그리 접시에 올린 크루아상'
  },
  mug:{
    name:'스탠다드 머그',title:'Daily Mug',kind:'머그',price:28000,
    spec:'머그 1점 · 지름 8 × 높이 9 cm · 목표 용량 300 mL',
    intro:'반듯하게 올라오는 몸통에 손가락이 넉넉히 들어갈 둥근 손잡이를 붙였어요.',
    heading:'손에 쥐는 곡선',story:'손잡이 안쪽 모서리를 둥글게 다듬고 로고는 아래쪽에 작게 남겼어요. 책상 위에 두고 천천히 마시는 커피 한 잔을 생각했어요.',
    scene:'커피를 채운 머그 손잡이를 쥔 모습'
  },
  rice:{
    name:'스탠다드 밥공기',title:'Rice Bowl',kind:'볼',price:23000,
    spec:'밥공기 1점 · 지름 11 × 높이 6 cm',
    intro:'손바닥에 닿는 아래쪽은 동그랗게, 식탁에 닿는 굽은 낮게 잡았어요.',
    heading:'매일 한 공기',story:'따뜻한 밥이 한 공기 들어갈 크기예요. 저녁을 먹고 나면 같은 그릇에 작은 귤 두 개를 담아 보세요.',
    scene:'흰밥과 검은깨를 담은 밥공기'
  },
  tumbler:{
    name:'스탠다드 컵',title:'Daily Cup',kind:'컵',price:21000,
    spec:'손잡이 없는 컵 1점 · 지름 8 × 높이 9 cm · 목표 용량 250 mL',
    intro:'손이 감기는 아래쪽에만 볼륨을 살렸어요. 장식은 바닥 가까이 작은 로고 하나예요.',
    heading:'얼음이 들어갈 만큼',story:'얼음을 몇 알 넣고 차가운 커피를 부어 보세요. 입구는 살짝 좁아져도 큼직한 얼음이 들어가도록 구상했어요.',
    scene:'얼음과 커피를 담은 우윳빛 컵'
  }
}
const experiments={
  eclipse:{
    name:'한입 달 접시 세트',title:'Eclipse',kind:'접시',price:42000,
    spec:'접시 1점과 소스 종지 1점 · 접시 지름 21 cm · 종지 지름 8 cm',
    intro:'동그란 접시에서 한입 덜어낸 자리에 파란 종지가 들어가요. 따로 떼어 쓸 수도 있어요.',
    heading:'소스만 한 번 더',story:'노릇하게 구운 감자를 담고 파란 종지에 케첩을 더해 보세요. 소스를 바꿀 땐 작은 종지만 주방으로 가져가면 돼요.',
    scene:'감자와 케첩을 나눠 담은 두 조각 접시'
  },
  dew:{
    name:'이슬 열매 볼',title:'Dew Bowl',kind:'볼',price:46000,
    spec:'물 빠짐 볼 1점과 받침 1점 · 지름 15 × 높이 9 cm',
    intro:'씻은 열매를 담는 하늘색 볼과 남은 물방울을 받는 레몬색 접시를 짝지었어요.',
    heading:'씻고 바로 식탁으로',story:'싱크대에서 물기를 충분히 털고 받침에 올려 주세요. 동그란 발이 볼과 받침 사이에 틈을 만들어요. 구멍은 작은 솔로 씻어 주세요.',
    scene:'딸기를 담은 구멍이 있는 볼과 노란 물받이'
  },
  breaktime:{
    name:'한 모금 한입 세트',title:'Short Break',kind:'컵',price:39000,
    spec:'에스프레소 잔 1점과 타원 받침 1점 · 목표 용량 90 mL · 받침 길이 18 cm',
    intro:'빨간 잔을 한쪽으로 옮겼더니 마들렌 하나가 들어갈 자리가 생겼어요.',
    heading:'한 접시에 담은 휴식',story:'짧게 내린 커피 옆에 쿠키나 초콜릿을 놓아 보세요. 잔과 접시는 따로 쓸 수 있고 서로 고정되지 않아요.',
    scene:'분홍색 타원 받침 위 빨간 에스프레소 잔과 마들렌'
  },
  pour:{
    name:'새잎 밀크 피처',title:'Green Pour',kind:'다기',price:34000,
    spec:'작은 피처 1점 · 높이 9 cm · 목표 용량 180 mL',
    intro:'통통한 몸통 양쪽에 뾰족한 주둥이와 초록색 손잡이를 달았어요.',
    heading:'한 잔씩 취향대로',story:'차가운 커피 옆에 우유를 따로 내어 보세요. 주둥이를 한쪽으로 오므려 조금씩 따르는 모양을 잡았어요. 브런치에는 드레싱을 담아도 좋아요.',
    scene:'초록색 손잡이를 잡고 아이스커피에 우유를 붓는 모습'
  }
}
const signatureLine={
  pot:{name:'동그라미 찻주전자',title:'Round Pot',kind:'다기',price:68000,
    spec:'주전자와 뚜껑 각 1개 · 높이 12 cm · 목표 용량 420 mL',intro:'둥근 몸통 한쪽에 손가락이 들어갈 작은 원을 붙였어요. 뚜껑 꼭지도 같은 모양이에요.',
    heading:'한 잔씩 나란히',story:'둘이서 차를 나눠 마실 때를 생각한 크기예요. 뚜껑을 내려놓으면 주둥이와 손잡이가 한 줄에 놓여요.',scene:'작은 찻잔과 둥근 주전자',
    care:'직화에 올리지 마세요. 뚜껑을 분리하고 주둥이 안쪽을 가는 솔로 씻어 주세요.'},
  cloud:{name:'구름 타원 접시',title:'Cloud Plate',kind:'접시',price:33000,
    spec:'접시 1개 · 가로 22 × 세로 14 × 높이 2.5 cm',intro:'길쭉한 접시 가장자리에 크고 작은 곡선을 이었어요. 가운데는 넓고 평평하게 남겼어요.',
    heading:'구름 한 조각',story:'마들렌을 가장자리 곡선에 맞춰 나란히 놓아 보세요. 여름에는 얇게 썬 복숭아를 담아도 좋아요.',scene:'마들렌을 올린 구름 접시'},

  bird:{
    name:'새잠 버터 접시',title:'Bird & Butter',kind:'접시',price:48000,
    spec:'타원 받침 1점과 뚜껑 1점 · 가로 16 × 세로 11 × 높이 9 cm',
    intro:'잠깐 내려앉은 새 한 마리가 뚜껑 손잡이예요. 아침에 먹을 만큼만 버터를 잘라 담아요.',
    heading:'새를 들어 올리면',story:'접시 가장자리를 살짝 올려 둥근 뚜껑이 앉을 자리를 만들었어요. 뚜껑을 옆에 두면 작은 쿠키 접시로도 써요.',scene:'버터를 담은 타원 접시와 새 손잡이 뚜껑',
    care:'밀폐용기가 아니에요. 옮길 때는 받침을 양손으로 들어 주세요. 뚜껑은 따로 씻고 새 손잡이 아래 물기를 닦아 주세요.'
  },
  leaf:{
    name:'한 잎 수저받침',title:'Leaf Rest',kind:'오브제',price:18000,
    spec:'수저받침 1점 · 가로 11 × 세로 6 × 높이 3 cm',
    intro:'잎사귀 끝을 말아 올리고 반대쪽은 살짝 눌렀어요. 국물이 묻은 숟가락을 잠깐 내려놓는 자리예요.',
    heading:'잎맥을 따라 한 자리',story:'넓은 쪽에 숟가락 머리를 얹어 보세요. 차를 다 우리고 나면 물기가 남은 티백을 잠시 받쳐 둬도 좋아요.',scene:'나무 숟가락을 걸쳐 둔 잎 모양 받침',
    care:'잎맥을 따라 부드러운 솔로 닦고 뒤집어 말려 주세요. 올라간 잎 끝이 눌리지 않도록 따로 보관해 주세요.'
  },
  twins:{
    name:'나란히 두 송이 화병',title:'Two Stems',kind:'화병',price:42000,
    spec:'입구가 두 개인 일체형 화병 1점 · 가로 13 × 세로 7 × 높이 12 cm',
    intro:'긴 줄기 옆에 짧은 줄기도 꽂을 수 있게 두 병을 붙였어요.',
    heading:'한 뼘 차이',story:'높은 쪽에 가는 가지를, 낮은 쪽에는 작은 꽃을 꽂아 보세요. 식탁에 앉아서도 서로의 얼굴이 보이는 낮은 화병이에요.',scene:'긴 흰 꽃과 짧은 연보라 꽃을 나란히 꽂은 화병',
    care:'장식용 화병이에요. 수밀성 확인 전에는 마른 꽃으로 연출해 주세요. 가는 병솔로 양쪽 입구를 닦고 안까지 충분히 말려 주세요.'
  },
  bogripitcher:{
    name:'보그리 밀크 피처',title:'Milk Pitcher',kind:'다기',price:34000,
    spec:'피처 1점 · 목표 용량 180 mL',intro:'도톰한 테두리 한쪽을 살짝 당겨 우유를 따르는 부리를 만들었어요.',
    heading:'한 손에 쏙, 한 잔에 톡',story:'커피에 넣을 우유나 팬케이크에 곁들일 시럽을 담아 보세요. 둥근 손잡이 맞은편으로 주둥이가 길게 뻗어 있어요.',scene:'커피 옆에 우유를 담은 밀크 피처'
  },
  bogrisoup:{
    name:'보그리 양손 수프 볼',title:'Soup Bowl',kind:'볼',price:39000,
    spec:'수프 볼 1점 · 목표 용량 380 mL',intro:'머그의 동그란 손잡이를 작게 빚어 볼 양쪽에 하나씩 붙였어요.',
    heading:'두 귀를 나란히',story:'숟가락이 편하게 드나들도록 입구를 넓혔어요. 아침에는 단호박 수프를, 오후에는 요거트와 잘게 자른 과일을 담아 보세요.',scene:'단호박 수프를 담은 양손 볼'
  },
  bogrisugar:{
    name:'보그리 설탕 단지',title:'Sugar Pot',kind:'다기',price:37000,
    spec:'단지와 뚜껑 각 1점 · 지름 9 × 높이 10 cm',intro:'동그란 단지 위에 더 작은 동그라미를 얹었어요. 손끝으로 가볍게 집어 여는 뚜껑이에요.',
    heading:'커피 옆 작은 단지',story:'각설탕이나 작은 사탕을 넣어 두세요. 뚜껑을 열면 통통한 테두리 안쪽으로 숟가락이 들어갈 자리가 보여요.',scene:'뚜껑을 열어 각설탕이 보이는 설탕 단지'
  },
  puffplate:{
    name:'보그리 접시',title:'Bogri Plate',kind:'접시',price:32000,
    spec:'접시 1점 · 지름 23 × 높이 3 cm',intro:'두툼한 테두리를 한 바퀴 둘렀어요. 가운데 오목한 자리에는 빵 한 조각이나 과일을 담아 보세요.',
    heading:'한 바퀴 부푼 테두리',story:'접시를 내려다볼 때 보이는 자리에 도장으로 보그리를 눌렀어요. 유약이 글자 안쪽에 살짝 고여요.',scene:'보그리 접시에 올린 크루아상'
  },
  puffbowl:{
    name:'보그리 볼',title:'Bogri Bowl',kind:'볼',price:29000,
    spec:'볼 1점 · 지름 12 × 높이 7 cm',intro:'손바닥에 닿는 부분은 둥글게, 입구는 살짝 오므려 빚은 한 사람용 볼이에요.',
    heading:'둥근 배와 낮은 굽',story:'낮은 굽에는 흙 본연의 붉은빛이 남아요. 밥을 담아도 작은 디저트를 담아도 손에 쥐기 좋은 크기를 생각했어요.',scene:'갓 지은 밥을 담은 보그리 볼'
  },
  puffguk:{
    name:'보그리 국그릇',title:'Bogri Soup Bowl',kind:'볼',price:34000,
    spec:'국그릇 1개 · 지름 15.5 × 높이 7 cm · 목표 용량 550 mL',
    intro:'숟가락에 무 한 조각과 국물이 함께 담기도록 입구를 넉넉하게 벌렸어요.',
    heading:'같은 높이, 넓어진 입구',story:'두 그릇을 나란히 놓으면 낮은 흙빛 굽과 둥근 테두리가 같은 높이에서 만나요. 맑은 뭇국을 담으면 안쪽에 남은 작은 흙점이 국물 너머로 비쳐요.',
    scene:'파를 송송 올린 맑은 뭇국을 담은 보그리 국그릇',toneScenes:true,
    usage:'가장 넓은 몸통의 지름과 굽을 포함한 높이예요. 밥공기는 별도 상품이에요. 뜨거운 국을 담았을 때는 받침을 사용해 주세요.'
  },
  puffmug:{
    name:'보그리 머그',title:'Bogri Mug',kind:'머그',price:36000,
    spec:'머그 1점 · 목표 용량 280 mL',intro:'동그란 몸통에 같은 굵기의 둥근 손잡이를 붙였어요. 흙에 꾹 찍은 이름이 손잡이 옆에 보여요.',
    heading:'두 개의 동그라미',story:'머그 위에서 보면 입구와 손잡이가 나란히 두 개의 원을 그려요. 작은 원은 손가락에, 큰 원은 커피에 내어 주세요.',scene:'따뜻한 커피를 담은 보그리 머그'
  },
  puffcup:{
    name:'보그리 컵',title:'Bogri Cup',kind:'컵',price:30000,
    spec:'컵 1점 · 목표 용량 320 mL',intro:'입구 아래를 한 번 잘록하게 잡았어요. 컵을 쥐면 손가락이 머무는 자리예요.',
    heading:'길게 마시는 커피',story:'얼음을 넣고 천천히 마시는 날을 위해 키를 조금 더 키웠어요. 유약 사이로 보이는 작은 점들은 흙의 질감을 표현했어요.',scene:'얼음과 커피를 채운 보그리 컵'
  }
}
const signatureTones={mist:'안개 하늘',butter:'버터',sage:'세이지'}
const standardTones={ivory:'오프화이트',celadon:'청자빛',navy:'잉크 네이비',ink:'먹빛',haze:'안개 블루',clay:'테라코타'}
const colorsFor=id=>pairs[id]?pairTones:standard[id]?standardTones:signatureLine[id]?signatureTones:glazeColors[id]||null
// Keep the original off-white cart keys for returning customers.
// Keep saved bag keys tied to the original piece even after a new firing is listed first.
const legacyFirst={grip:1,duo:1,petal:1,tri:1,fan:3,coupe:4,flute:3,tulip:3,low:3}
const variantKey=(id,tone)=>pairs[id]?tone+(id==='pairmini'?'mini':''):(tone==='ivory'||(glazed[id]&&tone==='glaze'+legacyFirst[id]))?id:id+'-'+tone
const lineCopy={bogri:'둥근 손잡이와 흙빛 굽',standard:'포개잔과 은빛 테두리의 기본 식기',glaze:'무늬마다 고유 번호가 있어요. 사진 속 한 점을 골라 보세요.',lab:'형태와 쓰임을 실험하는 그릇',season:'계절마다 꺼내는 작은 장면'}
function visits(key){
  try {return Number(localStorage.getItem('bogri.views.'+key))||0} catch {return 0}
}
function tonePicker(id,preview,thumbs,views) {
  const tones=colorsFor(id)
  const names=Object.keys(tones)
  const box=main.querySelector('#configure')
  if(glazed[id]){
    const items=names.map(t=>options[variantKey(id,t)])
    box.innerHTML=`<div class="piece-head">무늬 선택 <small>${items.filter(o=>!unavailable(o)).length} / ${names.length}점 구매 가능</small></div>
      <div class="piece-grid">${items.map((o,i)=>`<button data-tone="${names[i]}" class="${unavailable(o)?'sold':''}"><img src="${o.photo}" alt="">${o.label}${unavailable(o)?'<b>품절</b>':''}</button>`).join('')}</div>`
  }else box.innerHTML=`<div class="tones">${names.map(t=>`<button data-tone="${t}"><i data-finish="${tones[t]}"></i>${tones[t]}</button>`).join('')}</div>`
  const buttons=box.querySelectorAll('button')
  let active=0
  let angle=0
  function display(step=0){
    const field=angle?'life':'photo'
    const view=views[angle]
    const photo=preview.querySelector('#photo')
    photo.src=view.src
    photo.alt=view.alt
    thumbs.forEach((button,i)=>button.setAttribute('aria-pressed',i===angle))
    preview.querySelector('span').textContent=tones[names[active]]+' · '+(active+1)+' / '+names.length
    showRail(preview,names.map(t=>options[variantKey(id,t)][field]),active,step)
  }
  const hasAngles=glazed[id]||pairs[id]||works[id].toneScenes
  if(hasAngles) thumbs.forEach((button,i)=>button.onclick=()=>{angle=i;display()})
  function choose(index,step=0){
    active=(index+names.length)%names.length
    const tone=names[active]
    const key=variantKey(id,tone)
    const choice=options[key]
    views[0].src=choice.photo
    views[0].alt=choice.name+' · '+choice.label
    if(choice.toneScenes){
      views[1]={src:choice.life,alt:choice.label+' · '+choice.scene}
      Object.assign(main.querySelector('#scene'),views[1])
      thumbs.forEach((button,i)=>button.querySelector('img').src=views[i].src)
    }
    const companion=main.querySelector('[data-companion]')
    if(companion) companion.href='?product='+companion.dataset.companion+'&tone='+tone
    if(pairs[id]){
      views[1]={src:choice.life,alt:views[0].alt+' 포갠 모습'}
      Object.assign(main.querySelector('#scene'),views[1])
      main.querySelector('.info h2').textContent=choice.label
      main.querySelector('.compare img').src=tone+'.webp'
      main.querySelector('.compare a').href='?product='+(id==='pair'?'pairmini':'pair')+'&tone='+tone
    }
    if(glazed[id]){
      views[1]={src:choice.life,alt:views[0].alt+(id==='grip'?' 네 손가락 홈':' 위에서 본 모습')}
      views[0].alt+=id==='grip'?' 엄지 홈':' 옆에서 본 모습'
      thumbs.forEach((btn,i)=>btn.querySelector('img').src=views[i].src)
      const scene=main.querySelector('#scene')
      scene.src=views[1].src
      scene.alt=views[1].alt
      main.querySelector('.info h2').textContent=choice.label
      main.querySelector('.info .feel').textContent=impressions[id]+' '+choice.intro
    }
    display(step)
    buttons.forEach((button,i)=>button.setAttribute('aria-pressed',i===active))
    const grid=box.querySelector('.piece-grid')
    if(grid){
      const tile=buttons[active]
      const offset=tile.getBoundingClientRect().top-grid.getBoundingClientRect().top
      if(offset<0 || offset+tile.offsetHeight>grid.clientHeight) grid.scrollTop+=offset-6
    }
    bindPurchase(key)
    main.querySelector('#spec').textContent=choice.label+' · '+works[id].spec
    const url=new URL(location.href)
    url.searchParams.set('tone',tone)
    history.replaceState(null,'',url)
  }
  buttons.forEach((btn,i)=>btn.onclick=()=>choose(i,Math.sign(i-active)))
  preview.querySelectorAll('button').forEach((btn,i)=>btn.setAttribute('aria-label',i?'다음 색상':'이전 색상'))
  main.querySelector('.thumbnails').hidden=!hasAngles
  if(!hasAngles) main.querySelector('#story').textContent+=' 사진은 '+Object.values(tones)[0]+' 색상이에요.'
  const requested=names.indexOf(new URLSearchParams(location.search).get('tone'))
  choose(requested>=0?requested:Math.max(0,names.findIndex(t=>!unavailable(options[variantKey(id,t)]))))
  return step=>choose(active+step,step)
}
Object.assign(works,morning,yeoul,additions,drops,experiments,standard,signatureLine,glazed,pairs,holiday,vases)
const lineLabels={bogri:'Bogri',standard:'Standard',lab:'Lab',glaze:'Glaze',season:'Season'}
const impressions={
  bluepot:'낮은 뚜껑 아래 따뜻한 한 공기.',bluetray:'네 귀를 말아 올린 우윳빛 접시예요.',bluehandle:'아침빛에 선명해지는 코발트 한 줄.',
  foldtea:'찻물 빛이 비치는 청자빛 잔이에요.',foldpour:'손바닥에 쏙 들어오는 버터빛 저그예요.',foldvase:'꽃 없이도 빛을 담는 주름이에요.',
  grip:'엄지 한 자리와 맞은편 네 손가락 홈 사이로 유약이 흘러요.',
  shore:'두 접시를 맞대면 파랑과 흰색 사이에 물길이 생겨요.',
  crest:'한쪽 끝만 파도처럼 말려 올라간 한 사람용 볼이에요.',
  stillwater:'밤에는 파란 잔이 물병의 작은 모자가 돼요.',
  "snow": "잔을 돌리면 당근 코 대신 동그란 단추가 보여요.",
  "incense": "빨간 모자 곁으로 가느다란 향 연기가 피어올라요.",
  "matcha": "연둣빛 말차 옆에 작은 눈사람이 앉아 있어요.",
  "post": "여행지 엽서 한 장이면 책상이 작은 우체국이 돼요.",
  "moon": "남색 밤하늘에 반지 하나가 달의 궤도를 그려요.",
  "dimplecup": "잔을 쥔 손의 곡선을 연보랏빛 흙에 담았어요.",
  "beak": "쪼르르 따를 때마다 작은 새가 고개를 숙여요.",
  "peanut": "동글동글 이어진 두 자리에 간식 두 가지를 담아요.",
  "arch": "남색 아치 아래로 작은 해가 지는 책장이에요.",
  "jam": "빵 한 조각 옆에 빨간 잼 한 방울이 콕 찍혀요.",
  "trio": "완두콩 세 알처럼 굽이치는 긴 접시예요.",
  "nook": "테두리가 살짝 낮아진 곳에 숟가락이 쉬어 가요.",
  "apricot": "노란 볼 양옆에 봉긋한 살구 두 알이 달렸어요.",
  "tide": "넓게 퍼진 우유 거품 아래로 허리가 쏙 들어가요.",
  "loop": "연분홍 몸통에 빨간 고리 하나가 선명해요.",
  "eclipse": "푸른 종지가 쏙 들어가면 보름달이 돼요.",
  "dew": "작은 발로 서 있는 볼에 알록달록한 열매가 어울려요.",
  "breaktime": "분홍 접시 위 빨간 잔 옆에 과자 한 조각이 어울려요.",
  "pour": "우윳빛 몸통에 싱그러운 초록 손잡이가 돋아나요.",
  "oval": "길게 뻗은 은빛 선을 따라 한입거리가 나란히 놓여요.",
  "square": "둥글린 네 귀퉁이가 네모난 선을 부드럽게 풀어 줘요.",
  "plate": "얇은 은빛 테두리 안에 아침 한 끼가 정갈하게 담겨요.",
  "mug": "반듯한 몸통과 둥근 손잡이가 차분하게 어울려요.",
  "rice": "낮은 굽 위에 따뜻한 밥 한 공기가 오롯이 담겨요.",
  "tumbler": "아래가 살짝 부푼 곡선이 손안에 포근히 들어와요.",
  "pot": "동그란 뚜껑 꼭지가 차를 따를 때마다 살짝 기울어요.",
  "cloud": "구름을 닮은 곡선이 과일 한 조각을 감싸요.",
  "bird": "버터 위에 작은 새 한 마리가 잠시 내려앉았어요.",
  "leaf": "끝이 살짝 말린 잎 한 장에 수저를 내려놓아요.",
  "twins": "키가 다른 두 송이가 어깨를 맞대고 서요.",
  "bogripitcher": "통통한 몸통에서 부리만 살짝 뾰족해요.",
  "bogrisoup": "두 귀가 달린 듯한 볼을 양손으로 감싸 보세요.",
  "bogrisugar": "큰 동그라미 위에 작은 동그라미가 올라앉았어요.",
  "puffplate": "빵처럼 부푼 테두리가 디저트를 둥글게 감싸요.",
  "puffbowl": "갓 지은 밥 한 공기를 소복하게 담아요.",
  "puffguk": "보그리 볼과 높이를 맞추고 지름은 3.5 cm 넓혔어요.",
  "puffmug": "통통한 손잡이까지 둥글어서 한결 포근한 머그예요.",
  "puffcup": "길쭉한 잔에 손가락이 머물 작은 굴곡을 남겼어요.",
  "duo": "두 번 부푼 곡선에 물감이 번진 듯해요.",
  "petal": "디저트를 한 입씩 덜어낼수록 꽃 한 송이가 피어나요.",
  "tri": "둥글게 다듬은 세 모서리 안에 작은 연못이 보여요.",
  "fan": "활짝 펼친 부채처럼 입구가 시원하게 열려요.",
  "coupe": "가는 굽 위에 올린 아이스크림 한 알이 돋보여요.",
  "flute": "잔을 돌리면 꽃잎 사이로 유약이 길게 흘러요.",
  "tulip": "봉긋한 꽃 한 송이를 닮은 머그예요.",
  "low": "잔을 따라 흐르는 띠가 먼 수평선 같아요.",
  "pair": "둥근 두 잔을 포개면 작은 달 두 개가 맞닿아요.",
  "pairmini": "한 모금씩 나누기 좋은 작은 잔 두 개예요.",
  "snowmini": "작은 찻잔 위에 당근 코가 쏙 올라왔어요.",
  "cane": "사탕 지팡이 두 개가 연말 식탁에 장난기를 더해요.",
  "cottage": "붉은 지붕 아래 네 칸 창에 따뜻한 불빛이 번져요.",
  "ribbon": "빨간 리본을 잡으면 매일 아침이 선물 같아요.",
  "fir": "별 하나를 들어 올리면 트리 속 간식이 보여요.",
  "stardish": "빨간 선을 따라가면 둥근 별 하나가 그려져요.",
  "orbit": "우윳빛 몸통을 가는 코발트 선이 감싸요.",
  "crescent": "초승달 한쪽 끝에서 가느다란 가지가 뻗어요.",
  "swell": "아래로 갈수록 커지는 파문이 꽃 한 송이를 받쳐요.",
  "fold": "잎이 겹치듯 접힌 입구에 빛과 그늘이 나뉘어요."
}
// Keep originals in their established order, then follow the release order below.
const originals={
  bogri:['puffplate','puffbowl','puffguk','puffmug','puffcup'],
  standard:[...Object.keys(pairs),'plate','mug','rice','tumbler'],
  lab:[...Object.keys(morning),...Object.keys(yeoul),'dimplecup','matcha','post','moon'],
  glaze:['grip','tulip','low'],
  season:['snow','snowmini','incense']
}
const newest={
  bogri:Object.keys(signatureLine),
  standard:[...Object.keys(pairs),...Object.keys(standard)],
  lab:[...Object.keys(morning),...Object.keys(yeoul),...Object.keys(additions),...Object.keys(vases),...Object.keys(experiments),...Object.keys(drops),'matcha','post','moon'],
  glaze:Object.keys(glazed),
  season:[...Object.keys(holiday),'snow','snowmini','incense']
}
const lines=Object.fromEntries(Object.entries(newest).map(([line,ids])=>
  [line,[...originals[line],...ids.filter(id=>!originals[line].includes(id))]]
))
const lineOf=id=>Object.keys(lines).find(line=>lines[line].includes(id))
const lineName=id=>lineLabels[lineOf(id)]

const options = {}
for (const [id, work] of Object.entries(works)) {
  work.photo ??= id + '.webp'
  work.life ??= id + '-life.webp'
  const tones=colorsFor(id)
  if (tones) {
    for (const [tone,label] of Object.entries(tones)){
      if(work.pair){
        const key=variantKey(id,tone)
        options[key]={...work,label:label+' · 2개 한 세트',photo:'pair-'+key+'.webp',life:tone+'-life.webp'}
        continue
      }
      if(glazed[id]){
        const [n,,intro,sold=false]=glazeMenu[id][3].find(([n])=>tone==='glaze'+n)
        options[variantKey(id,tone)]={...work,label,intro,sold,code:pieceCode(id,n),photo:id+n+'.webp',life:id+n+'-life.webp'}
        continue
      }
      const photo=tone===Object.keys(tones)[0]?work.photo:id+'-'+tone+'.webp'
      const life=work.toneScenes?photo.replace('.webp','-life.webp'):work.life
      options[variantKey(id,tone)]={...work,label,photo,life}
    }
    continue
  }
  const key=work.snow?'snow-set-'+work.size:id
  options[key]={...work,label:work.snow?work.title:work.pack||''}
}

const cart = Object.fromEntries(Object.keys(options).map(key => [key,0]))
Object.assign(options,formerGlaze)
for(const key of Object.keys(formerGlaze)) cart[key]=0
const storageKey = 'bogri.bag.v4'
try {
  const saved = JSON.parse(localStorage.getItem(storageKey) || localStorage.getItem('bogri.bag.v3') || localStorage.getItem('bogri.bag.v2') || 'null')
  if (saved) {
    for (const key in cart) {
      if (Number.isInteger(saved[key]) && saved[key] >= 0 && saved[key] <= 99) cart[key] = saved[key]
    }
    if (['pedestal','pedestal-mist','pedestal-butter','pedestal-sage'].some(key=>saved[key]>0)){
      cart.pedestal=1
      options.pedestal={name:'이전 상품',label:'판매 종료 · 장바구니에서 삭제해 주세요',photo:'pedestal.webp',price:0,retired:true}
    }
    for(const key of retiredLab){
      if(!Number.isInteger(saved[key])||saved[key]<1) continue
      cart[key]=1
      options[key]={name:'이전 Lab 상품',label:'판매 종료 · 장바구니에서 삭제해 주세요',photo:key+'.webp',price:0,retired:true}
    }
    // Each former pairing contained one Mini above one Basic.
    for (const [key,n] of Object.entries(saved)) {
      if (!Number.isInteger(n) || n<1 || n>99) continue
      if (archivedCups.includes(key)){
        const size=key.endsWith('1')||key.endsWith('2')?'basic':'mini'
        options[key]={name:'이전 잔 · 판매 종료',label:'장바구니에서 삭제해 주세요',price:0,photo:key.slice(0,2).toLowerCase()+(Number(key.at(-1))%2||2)+'-'+size+'.webp',retired:true}
        cart[key]=1
        continue
      }
      const oldSet=key.match(/^(red|white)-(Basic|Mini) × 2$/)
      if(oldSet){
        const target=oldSet[1]+(oldSet[2]==='Mini'?'mini':'')
        cart[target]=Math.min(99,cart[target]+n)
        continue
      }
      if(/^(red|white)-(Basic|Mini)( \+ Mini)?$/.test(key)||key.startsWith('palette-')){
        options[key]={name:'이전 잔 구성',label:'판매 종료 · 2개 세트를 다시 선택해 주세요',price:0,photo:'palette.webp',retired:true}
        cart[key]=n
        continue
      }
      const glaze = key.match(/^glaze-(glaze|cookie)-(Basic|Mini)$/)
      if (glaze) {
        options[key] = {
          name:'이전 시유 · 작품 선택 필요',
          label:'판매 종료',
          price:0,
          photo:glaze[1]+'.webp', retired:true
        }
        cart[key] = n
      } else if(['snow','snow-Basic','snow-Mini'].includes(key)) {
        options[key]={name:'이전 눈사람 잔 구성',label:'단품 판매 종료 · 세트를 다시 선택해 주세요',price:0,photo:key==='snow-Mini'?'snowmini-face.webp':'snow-face.webp',retired:true}
        cart[key]=1
      }
    }
  } else {
    const old = JSON.parse(localStorage.getItem('bogri.winter.cart'))
    for (const [i,key] of ['berry','cherry'].entries()) {
      const n = old?.[i]
      if (Number.isInteger(n) && n>0 && n<=99) cart[key] = Math.min(n,1)
    }
  }
} catch {}
const stockKey=item=>'bogri.demo.sold.'+item.code
function unavailable(item){
  if(!item.code) return false
  if(item.sold) return true
  try{return localStorage.getItem(stockKey(item))==='sold'}catch{return false}
}
window.addEventListener('storage',event=>{
  if(event.key?.startsWith('bogri.demo.sold.')) location.reload()
})
window.addEventListener('pageshow',event=>{if(event.persisted)location.reload()})
for(const key of Object.keys(cart)){
  if(options[key].code) cart[key]=unavailable(options[key])?0:Math.min(cart[key],1)
}
function countItems() {
  document.querySelector('#count').textContent = Object.values(cart).reduce((sum,n) => sum+n,0)
}
function change(key,delta) {
  if(delta>0&&unavailable(options[key])) return location.reload()
  cart[key] = Math.max(0, Math.min(options[key].code?1:99,cart[key]+delta))
  try {localStorage.setItem(storageKey,JSON.stringify(cart))} catch {}
  countItems()
  const add=main.querySelector("#add")
  if (add?.dataset.key===key) bindPurchase(key)
  basket()
}
function basket() {
  const keys = Object.keys(cart).filter(key => cart[key])
  if (!keys.length) return show('장바구니','<p class="empty">아직 담은 상품이 없어요.</p><a href="./#catalog" class="keep" onclick="panel.close()">상품 둘러보기　↗</a>')
  const total = keys.reduce((sum,key) => sum + options[key].price * cart[key],0)
  const rows = keys.map(key => {
    const item = options[key]
    const label = formerGlaze[key] ? `<a href="?product=${item.id}">${item.label} ↗</a>` : item.label
    return `<div class="line"><img src="${item.photo}" alt=""><div>${item.name}<br>
      <small>${label}</small><br>${money(item.price*cart[key])}</div>
      <button aria-label="수량 줄이기" onclick="change('${key}',-1)">−</button>${cart[key]}
      <button aria-label="수량 늘리기" onclick="change('${key}',1)" ${cart[key]===99 || item.code || item.retired?'disabled':''}>+</button></div>`
  }).join('')
  if (keys.some(key => options[key].retired)) {
    return show('장바구니', rows+'<p>이전 옵션을 빼고 진행해 주세요. </p><p><a href="./#catalog" onclick="panel.close()">상품 다시 보기 ↗</a></p>')
  }
  show('장바구니',rows+`<div class="checkout-total">상품 합계 <strong>${money(total)}</strong></div><button class="action" onclick="payment(${total})">결제 수단 선택</button>`)
}
countItems()

const main = document.querySelector('main')
function chipKeys(keys,active){
  return keys.slice(0,3).includes(active)?keys.slice(0,3):[...keys.slice(0,2),active]
}
function card(id) {
  const item=works[id]
  const tones=colorsFor(id)
  const first=(glazed[id]&&Object.keys(tones).find(t=>!unavailable(options[variantKey(id,t)])))||({pot:'butter',cloud:'sage',rice:'navy',tumbler:'celadon',square:'ink',plate:'clay',mug:'haze',bogrisoup:'butter',leaf:'sage',puffplate:'sage',puffcup:'butter'})[id]||Object.keys(tones||{})[0]
  const choice=tones && options[variantKey(id,first)]
  const href='?product='+id+(tones?'&tone='+first:'')
  const description=choice ? choice.label+(unavailable(choice)?' · 품절':'') : (item.snow?item.title:item.pack||'')
  const photo=choice?.photo||item.photo
  const keys=Object.keys(tones||{})
  const visible=chipKeys(keys,first)
  const chips=tones?`<div class="chips" role="group" aria-label="${item.name} 색상">
    ${Object.entries(tones).map(([key,label])=>`<button data-shade="${key}" ${visible.includes(key)?'':'hidden'} class="${unavailable(options[variantKey(id,key)])?'sold':''}" aria-label="${label}" title="${label}" aria-pressed="${key===first}"><i data-finish="${label}" ${glazed[id]?`style="background:center/230% url(${options[variantKey(id,key)].photo})"`:''}></i></button>`).join('')}${keys.length>3?`<a class="more-tones" href="${href}" aria-label="${item.name} 옵션 ${keys.length-3}개 더 보기">+${keys.length-3}</a>`:''}</div>`:''
  return `<div class="card ${tones?'color-card':''}" data-id="${id}">
    <div class="photos"><a href="${href}"><img src="${photo}" alt="${item.name} ${description}" loading="lazy">
    ${tones?'':`<img class="alternate" loading="lazy" src="${item.life}" alt="">`}</a>${chips}</div>
    <a href="${href}" class="caption"><h3>${item.name}</h3><p class="feel">${impressions[id]}</p>
    ${description?`<small aria-live="polite">${description}</small>`:''}
    <span>${money(item.price)}</span></a>
    </div>`
}
main.addEventListener('click',event=>{
  const button=event.target.closest('[data-shade]')
  if (!button) return
  const card=button.closest('.color-card')
  const id=card.dataset.id
  const tone=button.dataset.shade
  const choice=options[variantKey(id,tone)]
  const image=card.querySelector('img')
  image.src=choice.photo
  image.alt=choice.name+' · '+choice.label
  card.querySelector('small').textContent=choice.label+(unavailable(choice)?' · 품절':'')
  const visible=chipKeys(Object.keys(colorsFor(id)),tone)
  card.querySelectorAll('[data-shade]').forEach(el=>el.hidden=!visible.includes(el.dataset.shade))
  card.querySelectorAll('a').forEach(link=>link.href='?product='+id+'&tone='+tone)
  card.querySelectorAll('button').forEach(el=>el.setAttribute('aria-pressed',el===button))
})
function startSlides() {
  const hero = main.querySelector('.hero')
  const photos = hero.querySelectorAll('.slides img')
  const motion = matchMedia('(prefers-reduced-motion: reduce)')
  const toggle = hero.querySelector('.pause')
  let paused = motion.matches
  let index = 0
  let timer
  function schedule() {
    clearInterval(timer)
    if (!paused && !document.hidden) timer = setInterval(()=>advance(1),7000)
    toggle.textContent = paused ? '▷' : 'Ⅱ'
    toggle.setAttribute('aria-label',paused ? '자동 재생 시작' : '자동 재생 멈추기')
    hero.classList.toggle('paused',paused)
  }
  function advance(step) {
    index = (index+step+photos.length)%photos.length
    photos.forEach((photo,i)=>{
      photo.classList.toggle('active',index===i)
      photo.setAttribute('aria-hidden',index!==i)
    })
    const line=photos[index].dataset.collection
    const link=hero.querySelector('.hero-copy a')
    link.href='#'+line
    link.textContent='Shop '+lineLabels[line]+'　↓'
    hero.querySelector('.slidebar span').textContent = String(index+1).padStart(2,'0')
  }
  hero.querySelectorAll('[data-step]').forEach(button => {
    button.onclick = () => {
      advance(Number(button.dataset.step))
      schedule()
    }
  })
  toggle.onclick = () => {
    paused = !paused
    schedule()
  }
  swipe(hero,step=>{advance(step); schedule()})
  motion.onchange = () => {
    paused = motion.matches
    schedule()
  }
  hero.querySelector('.hero-copy a').onclick=e=>{
    if(e.currentTarget.hash===location.hash) main.querySelector('#catalog').scrollIntoView()
  }
  document.addEventListener('visibilitychange',schedule)
  schedule()
}

// Use the same horizontal gesture for touch, pen and mouse. Leave vertical scrolling to the browser.
function swipe(element, move) {
  let start=null, suppressClick=false
  element.addEventListener('dragstart',event=>event.preventDefault())
  element.addEventListener('pointerdown',e=>{
    suppressClick=false
    start=null
    if(!e.isPrimary || e.button!==0 || e.target.closest('[data-step],.pause,.preview button')) return
    start={id:e.pointerId,x:e.clientX,y:e.clientY}
    e.target.setPointerCapture(e.pointerId)
  })
  element.addEventListener('pointercancel',()=>{start=null})
  element.addEventListener('pointerup',e=>{
    if(!start || e.pointerId!==start.id) return
    const dx=start.x-e.clientX, dy=start.y-e.clientY
    start=null
    if(Math.abs(dx)<Math.max(24,Math.min(44,element.clientWidth*.15)) || Math.abs(dx)<Math.abs(dy)*1.25) return
    suppressClick=true
    move(Math.sign(dx))
  })
  element.addEventListener('click',e=>{
    if(!suppressClick || e.detail===0) return
    suppressClick=false
    e.preventDefault()
    e.stopImmediatePropagation()
  },true)
}
function bindCardSwipes(container){
  container.querySelectorAll('.card').forEach(card=>{
    if(!card.classList.contains('color-card')) return
    const link=card.querySelector('.photos a')
    const buttons=[...card.querySelectorAll('[data-shade]')]
    swipe(link,step=>{
      const active=buttons.findIndex(b=>b.getAttribute('aria-pressed')==='true')
      buttons[(active+step+buttons.length)%buttons.length].click()
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const img=link.querySelector('img')
        img.getAnimations().forEach(a=>a.cancel())
        img.animate([{transform:'translateX('+step*18+'%)',opacity:.55},{transform:'none',opacity:1}],{duration:210})
      }
    })
  })
}
// Keep the two neighbouring works visible at both ends of a collection.
function showRail(viewer, images, index, direction=0) {
  let track=viewer.querySelector('.track')
  if (!track) {
    const center=viewer.querySelector('img')
    track=document.createElement('div')
    track.className='track'
    center.before(track)
    track.append(new Image(),center,new Image())
    viewer.classList.add('carousel')
  }
  for (const side of [-1,1]) {
    const neighbour=track.children[side+1]
    neighbour.alt=''
    neighbour.src=images[(index+side+images.length)%images.length]
  }
  if (direction && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    track.getAnimations().forEach(animation=>animation.cancel())
    track.animate([{transform:'translateX('+direction*81+'%)'},{transform:'translateX(0)'}],
      {duration:340,easing:'cubic-bezier(.2,.7,.25,1)'})
  }
}

function setWordmark(line) {
  const isStandard=line==='standard'
  document.body.classList.toggle('standard-line',isStandard)
  document.querySelector('header .logo img').src=isStandard?'bogri-standard.svg':'bogri.svg?v=studio24'
}
function home() {
  document.body.classList.add('home')
  main.innerHTML = `<section class="hero" aria-label="보그리 이야기" aria-roledescription="슬라이드">
    <div class="slides">
      ${Object.keys(lines).map((line,i)=>{
        const file=line==='standard'?'blue':'cover-'+line
        const alt={bogri:'둥근 머그와 버터색 볼, 세이지 접시',standard:'체리 레드와 밀크 화이트 포개잔',glaze:'쪽빛 두마디 컵과 분홍빛 꽃잎 접시',lab:'살구 옆 연보랏빛 딤플 컵의 앞면과 뒷면',season:'눈사람 잔과 빨간 모자 향꽂이'}
        return `<picture><source media="(max-width:700px)" srcset="${file}-m.webp">
          <img data-collection="${line}" class="${i?'':'active'}" src="${file}.webp" alt="${alt[line]}" aria-hidden="${!!i}"></picture>`
      }).join('')}
    </div>
    <div class="hero-copy">
      <div class="brand"><h1 aria-label="bogri"></h1></div>
      <p>좋아하는 것을 담으면, 행복이 보글보글 .ᐟ</p>
      <a href="#bogri">Shop Bogri　↓</a>
    </div>
    <div class="slidebar">
      <button data-step="-1" aria-label="이전 사진">←</button>
      <span>01</span><i></i>05
      <button data-step="1" aria-label="다음 사진">→</button>
      <button class="pause" aria-label="자동 재생 멈추기">Ⅱ</button>
    </div>

  </section>
  <section id="catalog">
    <div class="lines">
      <button data-line="bogri"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="10" cy="6" rx="7" ry="2.5"/><path d="M3 6C3 9 1 10 1 14C1 22 19 22 19 14C19 10 17 9 17 6M18 10C24 7 25 17 19 16"/></svg>Bogri</button>
      <button data-line="standard"><svg viewBox="0 0 24 24" aria-hidden="true"><ellipse cx="12" cy="10" rx="10" ry="4"/><path d="M2 10Q3 18 12 18T22 10"/></svg>Standard</button>
      <button data-line="lab"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2Q13 11 22 12Q13 13 12 22Q11 13 2 12Q11 11 12 2Z"/></svg>Lab</button>
      <button data-line="glaze"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2C10 6 4 11 4 15a8 8 0 0 0 16 0C20 11 14 6 12 2Z M5 13Q9 10 12 14T19 13"/></svg>Glaze</button>
      <button data-line="season"><svg viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" d="M12 2v20M3.34 7l17.32 10M3.34 17L20.66 7M9 4l3 3 3-3M9 20l3-3 3 3M4 11l4-1-1-4M17 18l-1-4 4-1M4 13l4 1-1 4M17 6l-1 4 4 1"/></svg>Season</button>
    </div>
    <p class="line-copy"></p>
    <div class="catalog-tools">
      <nav aria-label="품목"></nav>
      <div class="row"><span class="results" aria-live="polite"></span>
        <select aria-label="상품 정렬"><option value="base">기본순</option><option value="new">최신순</option><option value="popular">인기순</option><option value="low">가격 낮은순</option><option value="high">가격 높은순</option></select>
      </div>
    </div>
    <div class="grid listing"></div>
    <p class="note">AI 연출 이미지 · 가격과 규격은 기획안입니다.</p>
  </section>`
  startSlides()
  const header=document.querySelector('header')
  const syncHeader=()=>header.classList.toggle("solid",scrollY>32)
  window.addEventListener("scroll",syncHeader,{passive:true})
  syncHeader()
  const section=main.querySelector('#catalog')
  const nav=section.querySelector('nav')
  const sort=section.querySelector('select')
  let line,kind
  function render() {
    setWordmark(line)
    const ids=sort.value==='new'?newest[line]:lines[line]
    nav.classList.toggle('many',line==='lab'||line==='bogri')
    nav.setAttribute('aria-label','품목')
    const types=line==='glaze'?['전체','접시','머그','볼','컵']:['전체',...new Set(lines[line].map(id=>works[id].kind))]
    if (!types.includes(kind)) kind='전체'
    section.querySelectorAll('[data-line]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.line===line))
    section.querySelector(".line-copy").textContent=lineCopy[line]
    nav.innerHTML=types.map(t=>`<button aria-pressed="${kind===t}">${t}</button>`).join('')
    const list=ids.filter(id=>kind==='전체'||works[id].kind===kind)
    const price=id=>works[id].price
    if(sort.value==='popular') list.sort((a,b)=>visits(b)-visits(a))
    if(['low','high'].includes(sort.value)) list.sort((a,b)=>(price(a)-price(b))*(sort.value==='low'?1:-1))
    section.querySelector('.results').textContent=lineLabels[line]+' · '+list.length+(line==='glaze'?'종 · '+list.reduce((n,id)=>n+Object.keys(glazeColors[id]).filter(t=>!unavailable(options[variantKey(id,t)])).length,0)+'점 선택 가능':'개')+(sort.value==='popular'?' · 이 기기 조회 기준':'')
    section.querySelector('.listing').innerHTML=list.map(card).join('')
    bindCardSwipes(section)
  }
  function readRoute() {
    const [slug,type,order]=location.hash.slice(1).split('/')
    line=Object.hasOwn(lines,slug)?slug:'bogri'
    kind=lines[line].map(id=>works[id].kind).find(t=>encodeURIComponent(t)===type)||'전체'
    sort.value=['low','high','popular','new'].includes(order)?order:'base'
    render()
    if ([...Object.keys(lines),'drops','collection','catalog'].includes(slug)) section.scrollIntoView()
  }
  function update(){
    history.replaceState(null,'','#'+line+'/'+encodeURIComponent(kind)+'/'+sort.value)
    render()
  }
  section.querySelectorAll('[data-line]').forEach(el=>el.onclick=()=>{
    line=el.dataset.line
    sort.value='base'
    kind='전체'
    update()
    if(section.getBoundingClientRect().top<0) section.scrollIntoView()
  })
  nav.onclick=e=>{
    if(e.target.tagName!=='BUTTON') return
    kind=e.target.textContent
    update()
    if(section.getBoundingClientRect().top<0) section.scrollIntoView()
    nav.querySelector('[aria-pressed=true]').focus({preventScroll:true})
  }
  sort.onchange=update
  window.addEventListener('hashchange',readRoute)
  readRoute()
}
function rotationDemo() {
  return `<div class="demo"><div class="model" role="img">
    <div class="cup top"><b class="face"></b></div><div class="cup bottom"><b class="dots"></b></div>
  </div><div class="choices"><strong>같은 크기 2개 한 세트</strong>
    ${['위쪽','아래쪽'].map(size => `<div><span>${size}</span><button class="turn">반 바퀴 돌리기 ↻</button></div>`).join('')}
    <small aria-live="polite"></small></div></div>`
}
function bindRotation() {
  const model = main.querySelector('.model')
  const sides = [...model.querySelectorAll('b')]
  function describe() {
    const label = sides.map((side,i) => (i?'아래 ':'위 ')+(side.className==='face'?'얼굴':'단추')).join(' · ')
    model.setAttribute('aria-label',label)
    main.querySelector('.choices small').textContent = label
  }
  main.querySelectorAll('.turn').forEach((button,i) => {
    button.setAttribute('aria-label',(i?'아래쪽':'위쪽')+' 반 바퀴 돌리기')
    button.onclick = () => {
      sides[i].className = sides[i].className==='face' ? 'dots' : 'face'
      describe()
    }
  })
  describe()
}

function bindPurchase(key) {
  const item=options[key]
  const add=main.querySelector('#add')
  const buy=main.querySelector('#buy')
  const sold=unavailable(item)
  buy.disabled=sold
  buy.textContent=sold?'품절':'구매하기'
  add.disabled=sold||Boolean(item.code&&cart[key])
  add.textContent=item.code&&cart[key]?'이미 담았어요':'장바구니에 추가'
  main.querySelector('#restore')?.remove()
  if(sold&&!item.sold){
    buy.parentElement.insertAdjacentHTML('afterend','<button id="restore">품절 체험 취소</button>')
    main.querySelector('#restore').onclick=()=>{localStorage.removeItem(stockKey(item));location.reload()}
  }
  add.dataset.key=key
  add.onclick=()=>change(key,1)
  main.querySelector('#buy').onclick=()=>payment(item.price,item)
}
const bowlWidths={puffbowl:12,puffguk:15.5}
function sizeGuide(id,edition){
  if(bowlWidths[id]){
    const other=id==='puffbowl'?'puffguk':'puffbowl'
    return `<details class="compare" name="product-guide"><summary>보그리 볼과 국그릇 크기 비교</summary>
      <table><caption>한 개 기준 · 제작 목표치</caption>
        <thead><tr><th>제품</th><th>최대 지름</th><th>높이</th></tr></thead>
        <tbody>${Object.entries(bowlWidths).map(([key,width])=>`<tr class="${key===id?'current':''}"><th scope="row">${works[key].name}</th><td>${width} cm</td><td>7 cm</td></tr>`).join('')}</tbody>
      </table>
      <p>두 그릇은 각각 한 개씩 판매해요.</p>
      <a href="?product=${other}" data-companion="${other}">같은 색 ${works[other].name} 보기　↗</a>
    </details>`
  }
  const item=works[id]
  const sizes=item.snow?[[8,8,180],[6,6,80]]:item.size?[[8,7.5,180],[6,5.5,80]]:null
  if(!sizes) return ''
  const photo=item.pair?'white':'snow-life'
  const order=item.snow?'왼쪽 Mini · 오른쪽 Basic':'왼쪽 Basic · 오른쪽 Mini'
  const names=['Basic','Mini']
  const [diameter,height,capacity]=sizes[names.indexOf(edition)]
  const other=edition==='Mini'?'Basic':'Mini'
  const url='?product='+(item.pair?'pair':'snow')+(other==='Mini'?'mini':'')
  return `<div class="dimensions">잔 1개 기준 · 제작 목표<br><b>지름 ${diameter} cm　높이 ${height} cm　${capacity} mL</b></div>
    <details class="compare" name="product-guide"><summary>Basic · Mini 크기 비교</summary>
    <img src="${photo}.webp" alt="${order}"><p>${order} · 비교용 사진</p>
    <table><caption>잔 1개 기준 · 제작 목표치</caption><thead><tr><th>사이즈</th><th>최대 지름</th><th>높이</th><th>용량</th></tr></thead>
    <tbody>${sizes.map(([d,h,v],i)=>`<tr class="${names[i]===edition?'current':''}"><th scope="row">${names[i]}</th><td>${d} cm</td><td>${h} cm</td><td>${v} mL</td></tr>`).join('')}</tbody></table>
    <p>같은 크기 2개가 한 세트예요. 두 크기를 섞어 판매하지 않아요.</p><a href="${url}">${other} 상품 보기　↗</a></details>`
}
const sampleQuotes={
  bluepot:['아침에 밥을 퍼 놓고 국을 데울 때 덮어 둬요.','낮은 의자에 앉으면 파란 굽이 딱 보여요.'],
  bluetray:['잼이랑 버터를 빵 옆에 조금씩 덜어 놔요.','주말엔 반으로 자른 샌드위치를 놓아요.'],
  bluehandle:['찬장에서 파란 손잡이가 먼저 눈에 들어와요.','우유를 넉넉히 부어 마실 때 골라요.'],
  foldtea:['햇빛 드는 쪽에 두면 그림자가 참 예뻐요.','차가 식어 가는 동안 잔을 자꾸 돌려 보게 돼요.'],
  foldpour:['둘이 먹을 샐러드에 레몬 소스를 나눠 부어요.','팬케이크를 굽는 날엔 시럽을 담아요.'],
  foldvase:['말린 꽃 두 송이로 책장 한 칸을 꾸몄어요.','빛이 약한 날엔 분홍이 더 포근해 보여요.'],
  grip:['쪽빛 두 잔을 골랐는데 물결 방향이 달라서 제 잔을 알아봐요.','엄지가 닿는 데만 크림색이 남은 게 마음에 들어요.'],
  shore:['둘이서 빵을 한 조각씩 먹고 빈 접시를 모아 봤어요. 사이에 생긴 선이 재밌어서 자꾸 맞춰 보게 돼요.','한쪽엔 김밥, 다른 쪽엔 단무지를 담아요. 혼자 먹을 때는 흰 것만 꺼내고요.'],
  crest:['왼손으로 밥을 먹어서 높은 쪽을 오른쪽에 두고 써요.','다른 밥공기랑 포개기 어려워서 선반에 따로 자리를 냈어요. 옆모습이 제일 예뻐요.'],
  stillwater:['침대 옆 작은 탁자에 책 한 권 놓고 물병이랑 컵까지 둘 자리가 생겼어요.','밤에는 잔을 옆에 내려놓고 낮에만 포개 둬요. 햇빛에 비친 파란색이 마음에 들어요.'],
  snowmini:["에스프레소 한 잔을 따르니 작은 당근 코가 더 귀여워요.","미니 두 잔을 포개서 커피 도구 옆에 세워 뒀어요."],
  snow:["두 잔을 포개 놓으니까 아침에 부엌에 들어올 때 제일 먼저 보여요.", "혼자 한 잔씩 쓰다 보니 눈사람이 되는 건 설거지 끝났을 때뿐이에요."],
  incense:["겨울마다 꺼내는 향이 있는데 올해는 눈사람 옆에 같이 뒀어요.", "재가 떨어질 자리가 필요해서 집에 있던 긴 접시를 받쳤어요."],
  matcha:["말차를 다 풀고 나서 차선을 어디 둘지 고민했는데 받침이 제일 반가웠어요.", "저는 가루가 남은 게 잘 보여서 밝은 안쪽이 마음에 들었어요."],
  post:["여행 가서 사 온 엽서를 한 달에 한 번씩 바꿔 꽂아요.", "책상 위에 두고 내일 꼭 부쳐야 할 편지를 꽂아 뒀어요."],
  moon:["현관에서 열쇠 내려놓듯이 밤에 반지를 빼면 여기부터 찾아요.", "귀걸이 한 쌍만 올려놔야 달 모양이 다 보여서 예뻐요."],
  dimplecup:["아침에 창가에서 보면 파란색인데 저녁 식탁에선 연보라로 보여요.","얼음 넣고 보리차 따라 마셔요. 컵 집을 때 엄지가 꼭 가운데 홈을 찾아가네요."],
  beak:["김밥 먹는 날 간장을 조금씩 따라서 먹으니 식탁이 한결 단정해 보여요.", "작은 꼬리가 뒤에서 봐야 보여서 손님 쪽으로 돌려놨어요."],
  peanut:["저는 아몬드, 짝꿍은 건포도. 각자 좋아하는 걸 양쪽에 조금씩 덜어요.", "영화 한 편 보는 동안 두 번은 더 채워 왔어요."],
  arch:["읽다 만 책 몇 권만 책상 위에 따로 세워 뒀어요.", "책을 빼고 나면 아치가 더 잘 보여서 일부러 옆을 비워 둬요."],
  jam:["식빵 끝을 빨간 홈에 콕 찍어 먹어요. 잼 종지 하나 덜 꺼내는 게 좋네요.", "잼을 산처럼 담는 편이라 중간에 한 번 더 덜어 먹었어요."],
  trio:["달걀말이 한 줄 썰어 놓으면 굽이마다 노란 동그라미가 보여요.", "둘이 마주 앉는 좁은 식탁에 가로로 놓기 딱 좋은 모양이에요."],
  nook:["요거트에 과일 더 얹을 때 숟가락을 내려놓는 자리가 은근히 편해요.", "처음엔 어디가 앞인가 했는데 이제는 늘 홈을 오른쪽에 두고 먹어요."],
  apricot:["토마토 파스타 담으니까 노란색이 더 선명해 보여요.", "접시 옆에 살구 두 알이 보이게 면을 가운데에 돌돌 말아 놓아요."],
  tide:["거품을 동그랗게 올리기 좋아서 주말 라테는 이 잔에 마셔요.", "손잡이 없는 잔이라 저는 얼음 띄운 라테 마실 때 더 자주 써요."],
  loop:["커피를 다 마시고 나면 안쪽까지 빨개서 그때가 제일 귀여워요.", "흰 컵들 사이에 두니까 선반에서도 손잡이가 먼저 보여요."],
  eclipse:["초승달 쪽에는 만두를, 작은 종지에는 초간장을 담아요.", "종지만 따로 빼서 올리브 씨 담는 그릇으로도 썼어요."],
  dew:["아침에 씻은 딸기를 그대로 식탁에 올려요. 아래 받침 색도 마음에 들어요.", "포도 먹고 나면 작은 구멍까지 솔로 한 번 더 씻어 줘요."],
  breaktime:["오후 세 시에 커피랑 초콜릿 두 조각 올려서 책상으로 가져와요.", "빵보다는 작은 쿠키가 잔 옆에 놓기 좋더라고요."],
  pour:["한 사람은 블랙, 한 사람은 라테를 마셔서 우유는 늘 따로 내요.", "식탁에 올려놓으면 동그란 손잡이가 꼭 작은 잎처럼 보여요."],
  oval:["구운 아스파라거스를 자르지 않고 쭉 놓을 수 있어서 좋아요.", "저희 집에선 생선 접시보다 김밥 접시로 더 자주 써요."],
  square:["식빵 한 장에 달걀 올려 먹는 아침에 제일 먼저 꺼내요.", "모서리가 둥글어서 원형 그릇들 사이에도 자연스럽게 섞여요."],
  plate:["오일 파스타를 조금만 담으면 은빛 선이 한 바퀴 다 보여요.", "저녁엔 메인 접시로 쓰고 다음 날 아침엔 크루아상을 올렸어요."],
  mug:["아침에 드립백 하나 걸쳐서 커피 내려 마시는 잔이에요.", "창가 자리에서 보면 컵 가장자리에 가느다랗게 빛이 돌아요."],
  rice:["콩밥 위에 깨를 솔솔 뿌리면 얇은 테두리랑 잘 어울려요.", "밥공기로 골랐는데 요즘은 저녁에 아이스크림도 여기 퍼 먹어요."],
  tumbler:["물 한 잔 마시려고 꺼냈다가 하루 종일 책상에 두고 써요.", "손잡이가 없어서 작은 쟁반에 두 개를 나란히 놓기 좋아요."],
  pot:["저녁 먹고 둘이 차 한 잔씩 나누는 시간이 생겼어요.", "주둥이 씻을 작은 솔을 하나 마련해 두니 편하네요."],
  cloud:["납작복숭아를 얇게 썰어서 곡선을 따라 늘어놓았어요.", "사진 찍을 때 접시를 조금씩 돌려 보게 돼요. 양쪽 끝 모양이 달라요."],
  bird:["버터 먹는 날엔 제가 먼저 작은 새를 들어 올려요.", "뚜껑을 옆에 내려놓고 비스킷 몇 개 올리면 또 다른 접시 같아요."],
  leaf:["찌개 먹을 때마다 숟가락 내려놓을 자리가 생겼어요.", "찻잔 옆에 뒀다가 젖은 티백을 올려두기도 해요."],
  twins:["길이가 어중간하게 남은 마른 꽃 두 줄기가 여기에 딱이었어요.", "높은 쪽을 왼쪽에 둘 때랑 오른쪽에 둘 때 느낌이 꽤 달라요."],
  bogripitcher:["팬케이크 먹을 땐 우유 대신 메이플 시럽을 조금 담아요.", "혼자 커피 마실 때 쓸 만큼만 우유를 덜어 두니 좋네요."],
  bogrisoup:["양쪽 고리에 손가락을 걸고 단호박 수프를 떠먹었어요.", "손잡이 자리까지 생각하면 찬장에서 일반 볼보다 자리를 조금 더 차지해요."],
  bogrisugar:["아침마다 뚜껑을 열고 각설탕을 하나씩 집는 재미가 있어요.", "커피 도구 옆에 두니 뚜껑 위 동그라미만 빼꼼 보여요."],
  puffplate:["베이글 반쪽에 크림치즈 바르고 올렸더니 접시랑 모양이 닮았어요.", "두툼한 테두리만큼 가운데는 아담해서 한 사람 간식용으로 써요."],
  puffguk:['아침에 밥이랑 미역국을 나란히 놓으니 굽의 붉은빛이 한 줄처럼 이어져요.','파가 동동 뜬 맑은 국을 담을 때 안개 하늘 색이 은은하게 비쳐요.'],
  puffbowl:["아침마다 바나나 반 개 썰고 요거트 한 국자 담아요.", "밥상에선 나물 한 가지 담아 둘 때 제일 자주 꺼내요."],
  puffmug:["둥근 손잡이 옆에 작게 찍힌 이름을 설거지할 때 처음 발견했어요.", "아침에 마실 커피를 한 잔만 내리는 날 손이 가요. 얼음을 많이 넣기엔 아담해요."],
  puffcup:["컵을 집으면 손이 잘록한 쪽으로 자연스럽게 가요.", "얼음 서너 알 넣고 보리차 따라 놓는 게 요즘 제 여름 루틴이에요."],
  duo:["아이스티를 따를 때마다 가운데 잘록한 부분을 잡게 돼요.", "두 잔을 나란히 놓으니 유약이 더 길게 내려온 쪽이 제 잔이 됐어요."],
  petal:["딸기 세 알만 올려도 꽃 한 송이가 다 피는 것 같아요.", "가운데 물든 색이 예뻐서 쿠키를 한쪽에만 놓게 되네요."],
  tri:["오이무침을 담으니까 초록색 사이로 유약이 살짝 올라와요.", "모서리 쪽으로 그래놀라를 모아서 한 숟갈씩 떠먹어요."],
  fan:["우유 거품 위에 시나몬을 넓게 뿌려 마시는 날 꺼내요.", "잔 안쪽까지 색이 이어져서 커피를 따르기 전에 한 번씩 들여다봐요."],
  coupe:["아이스크림 한 스쿱에 올리브유 몇 방울. 집에서도 디저트 가게 기분이 나요.", "굽 아래로 흐른 무늬가 예뻐서 아포가토 잔으로 골랐어요."],
  flute:["위를 내려다보면 입구가 꽃 같아요. 탄산수에 레몬 한 조각 띄워 마셔요.", "사진보다 제 잔은 유약이 길게 내려와 있어요. 돌려 보면 한쪽은 거의 흰색이에요."],
  tulip:["색이 진하게 모인 쪽을 앞으로 두고 아침마다 홍차를 마셔요.", "같이 고른 두 개 중에 작은 방울이 손잡이 옆에 맺힌 쪽이 제 거예요."],
  low:["낮은 잔에 커피를 따르니 유약의 띠가 눈에 더 잘 들어와요.", "잔 입구가 넓어서 저는 커피보다 수프를 조금씩 담을 때 더 좋아요."],
  pair:["친구가 놀러 오면 포개 둔 잔을 나눠서 보리차를 따라요.", "두 잔이 한 세트라 신혼집 선물로 골랐어요. 포개는 방법도 카드에 그려 줬어요."],
  pairmini:["떡 한 조각 옆에 작은 잔 두 개를 놓고 차를 나눴어요.", "베이직이랑 고민하다 미니로 골랐는데 여러 번 우려 마시는 차에 잘 맞아요."],
  cane:["둘이 먹는 저녁에 젓가락 옆으로 빨간 줄이 하나씩 보이니 연말 같아요.", "큰 장식 없이도 식탁이 달라 보여서 올해는 트리보다 먼저 꺼냈어요."],
  cottage:["작은 LED 등을 넣어 두니 저녁마다 창문이 먼저 보여요.", "책장에 올려두려고 굴뚝까지 높이를 재 보고 자리를 정했어요."],
  ribbon:["코코아 위에 마시멜로 두 개를 띄웠더니 선물 상자 같았어요.", "크리스마스 지나면 넣어 둘 줄 알았는데 생일 아침에도 꼭 꺼내요."],
  fir:["별을 살짝 들어 올리면 안에 사탕이 있어서 조카가 좋아해요.", "밀폐되는 단지는 아니라서 개별 포장된 초콜릿만 조금씩 담아 둬요."],
  stardish:["진저 쿠키를 몇 개 구워서 별 모양이 보이게 올려놨어요.", "아침에는 귤 한 개를 까서 별 끝까지 나눠 놓고 먹어요."],
  orbit:["파란 선이 잘 보이게 흰 벽 앞에 두고 마른 풀 한 줄기만 꽂았어요.", "꽃이 없는 날에도 둥근 어깨에 햇빛이 닿는 모습이 예뻐요."],
  crescent:["한쪽에만 줄기가 올라오는 모양이 좋아서 마른 가지 하나만 골랐어요.", "책 옆에 두면 달 끝이 가려져서 선반 한 칸을 비워 줬어요."],
  swell:["옆에서 보이는 세 겹의 그림자가 좋아서 낮은 선반에 뒀어요.", "꽃 없이 놓아도 마음에 들어요. 요즘은 짧은 유칼립투스 한 줄기만 꽂아 뒀어요."],
  fold:["접힌 부분이 보이게 창가에 세워 두니 오후에 그림자가 길어져요.", "옆으로 뻗는 가지보다 길게 마른 보리 한 줄기가 더 잘 어울렸어요."]
}

function detail(id,angle=0,direction=0) {
  setWordmark(lineOf(id))
  try {localStorage.setItem('bogri.views.'+id,visits(id)+1)} catch {}
  const item = works[id]
  const edition=item.size
  document.title = item.name+' · bogri'
  const care = standard[id] ? '은빛 테두리는 디자인 시안입니다. 금속 성분이 포함된 경우 전자레인지에 넣지 마세요. 부드러운 수세미로 손세척해 주세요.' : item.care ?? (id==='incense' ?
    '불이 붙은 향은 자리를 비우지 말고 환기해 주세요. 가연물과 어린이, 반려동물에게서 떨어진 평평한 곳에서 사용하고 재가 완전히 식은 뒤 치워 주세요.' :
    '부드러운 수세미로 하나씩 씻고 급격한 온도 변화를 피해주세요.' +
    (item.kind==='컵' && item.snow ? ' 포갤 때는 물기를 닦고 평평한 곳에서 같은 크기끼리 맞대세요. 옮길 때는 한 점씩 들어주세요.' : ''))
  const decorative=item.kind==='화병'||['arch','cottage','twins','incense','post','moon'].includes(id)
  const material=standard[id]?'도자기 · 얇은 은빛 테두리와 눌러 찍은 로고. 테두리의 금속 성분은 아직 확정되지 않았어요.':
    signatureLine[id]?'도자기 · 잔점이 비치는 유약과 흙빛 굽. 보그리 도장을 눌러 찍은 자리는 유약이 살짝 더 진해 보여요.':
    glazed[id]?'도자기 · 겹쳐 바른 유약이 굴곡을 따라 흐르면서 색이 짙어지거나 옅어져요.':'도자기 · 손으로 다듬은 가장자리와 유약이 고인 부분은 빛에 따라 색과 광택이 달라 보여요.'
  const usage=item.usage|| (item.pair?'수량 1은 잔 2개, 수량 2는 잔 4개예요. 두 잔의 입구를 맞대어 포갤 수 있어요.':
    glazed[id]?'사진 한 장의 무늬마다 고유 코드가 있어요. 코드당 수량은 1개예요.':{
    pot:'높이는 뚜껑을 포함해요. 물을 따를 때는 뚜껑을 잡고 천천히 기울여 주세요.',
    cloud:'가장 넓은 두 곳을 기준으로 잡은 길이예요. 가장자리 굴곡만큼 안쪽은 작아요.',
    beak:'입구가 열려 있는 소스병이에요. 한 끼 분량을 덜어 쓰고 남은 소스는 따로 보관해 주세요.',
    peanut:'양쪽 공간이 낮게 이어져 액체는 섞일 수 있어요.',
    arch:'노란 구와 파란 아치가 한 몸이에요. 한 쌍으로 놓으려면 두 개가 필요해요.',
    orbit:'가느다란 줄기 한두 대를 꽂기 좋은 좁은 입구예요. 옮길 때는 화병 아래를 받쳐 주세요.',
    cane:'두 사람의 식탁에 하나씩 놓는 구성이에요. 젓가락은 포함되지 않아요.',
    cottage:'높이는 굴뚝 끝까지의 치수예요. 조명은 포함되지 않아요.',
    leaf:'숟가락 한 개를 받치는 크기예요. 길이는 잎의 양 끝을 잰 값이고, 높이는 말려 올라간 끝까지예요.',
    bogripitcher:'300 mL 머그의 절반보다 조금 더 담기는 크기로 잡았어요. 우유를 따를 땐 물코 아래까지 여유를 남겨 주세요.',
    puffplate:'가장 바깥쪽 지름이 23 cm예요. 둥근 테두리가 넓어 음식을 놓는 평평한 부분은 그보다 작아요.',
    puffbowl:'입구가 살짝 오므라들어 가장 넓은 몸통을 기준으로 지름을 표시했어요. 높이는 굽을 포함해요.',
    puffmug:'커피 200 mL에 우유를 조금 더할 여유를 생각한 크기예요. 큰 얼음을 많이 넣을 때는 같은 라인의 키 큰 컵을 추천해요.',
    puffcup:'얼음이나 음료를 넣기 전 빈 잔 기준이에요. 같은 라인 머그보다 40 mL 더 넉넉하게 잡았어요.',
    plate:'테두리까지 포함한 지름이에요. 15 cm 사각 접시보다 폭이 6 cm 넓어 토스트와 과일을 함께 놓기 좋아요.',
    square:'가로와 세로는 가장 긴 부분을 잰 값이에요. 모서리가 둥글어 같은 크기의 네모난 빵은 가장자리가 닿을 수 있어요.',
    rice:'높이는 굽을 포함하고 지름은 입구 바깥쪽 기준이에요. 한 사람의 밥이나 작은 곁들임 국을 생각한 크기예요.',
    tumbler:'머그와 같은 높이지만 위가 좁아져 목표 용량은 50 mL 작아요. 얼음을 넣으면 실제로 담기는 음료 양은 줄어요.',
    eclipse:'작은 종지를 분리해 쓰는 구성이에요. 종지를 끼워도 고정되지는 않으니 옮길 때는 따로 들어 주세요.',
    dew:'볼 아래 받침은 분리돼요. 식탁으로 옮기기 전에 받침에 모인 물을 한 번 비워 주세요.',
    breaktime:'잔은 짧게 내린 커피 한 잔 분량이에요. 받침 위 남는 자리는 작은 과자 한 개를 올릴 정도로 잡았어요.',
    pour:'저그 한 개에 두 잔의 커피에 나눠 넣을 우유를 담는 용도예요. 높이는 바닥부터 물코까지예요.',
    jam:'소스를 넣는 부분까지 포함한 폭이에요. 종지가 따로 떨어지지 않아 접시 하나만 들고 옮길 수 있어요.',
    trio:'세 개의 굴곡은 접시 바깥 윤곽이에요. 안쪽은 이어져 있어서 소스가 있는 반찬은 서로 섞일 수 있어요.',
    nook:'숟가락을 걸치는 홈이 있는 쪽으로 내용물이 넘치지 않게 홈보다 낮게 담아 주세요.',
    apricot:'손잡이처럼 보이는 둥근 장식까지 포함한 폭이에요. 들어 올릴 때는 볼 아래를 양손으로 받쳐 주세요.',
    tide:'잔 높이에는 굽이 포함돼요. 입구가 넓고 굽이 높아 나란히 세워 보관해 주세요.',
    loop:'손잡이까지 포함한 가로 폭이에요. 높이가 낮아 낮은 선반에 두고 쓰기 좋아요.',
    matcha:'볼과 차선 받침을 한 쌍으로 제안해요. 차선의 굵기에 따라 받침과 맞는 정도가 달라질 수 있어요.',
    post:'한 장씩 세우는 용도예요. 종이 두께와 가로세로 비율에 따라 기울기가 달라질 수 있어요.',
    moon:'달과 접시는 분리되지 않아요. 폭이 넓은 반지는 달에 끼우지 않고 편평한 곳에 놓아 주세요.',
    incense:'스틱 향 전용으로 구상했어요. 향의 지름과 길이에 맞는지, 재가 받침 안으로 떨어지는지 먼저 확인해 주세요.',
    ribbon:'고리 안에 손가락을 넣어 들어 주세요. 가는 리본 끝은 장식이에요.',
    fir:'별 손잡이까지 포함한 높이예요. 밀폐 기능이 없는 테이블용 단지예요.',
    stardish:'별 끝에서 반대편 끝까지 잰 크기예요. 쿠키를 놓는 가운데 부분은 더 작아요.',
    crescent:'높이는 왼쪽 입구까지예요. 가는 꽃가지 한 줄기를 위한 작은 화병이에요.',
    swell:'세 층이 하나로 이어져 있어요. 지름은 가장 넓은 아래쪽 기준이에요.',
    fold:'높이는 잎이 가장 높이 올라온 쪽을 기준으로 잡았어요.',
    bird:'접시의 바깥 치수예요. 뚜껑 안쪽에는 버터 한 덩이를 잘라 소분해 두세요.',
    twins:'두 입구는 하나로 이어진 형태예요. 따로 분리되지 않아요.',
    bogrisugar:'뚜껑을 포함한 높이예요. 밀폐 기능은 없어요. 식탁에서 조금씩 덜어 쓰세요.',
    bogrisoup:'한 사람분 수프에 빵 조각을 얹을 여유를 두고 잡은 용량이에요. 뜨거운 음식을 옮길 땐 바닥을 받쳐 주세요.',
    oval:'두 사람 사이에 두기 좋은 긴 형태예요. 가로 길이는 양 끝을 잰 바깥 치수예요.',
    mug:'지름은 손잡이를 뺀 몸통 기준이에요. 손잡이까지 포함한 폭은 제작 후 안내할게요.'
  }[id])
  const planned={
    berry:'지름 9 × 높이 9 cm · 280 mL',cherry:'지름 10 × 높이 7 cm · 260 mL',
    puffmug:'지름 9 × 높이 8 cm',puffcup:'지름 8 × 높이 12 cm',bogripitcher:'지름 7 × 높이 8 cm',
    bogrisoup:'지름 13 × 높이 7 cm',matcha:'볼 지름 12 × 높이 8 cm',incense:'폭 7 × 높이 11 cm',post:'폭 5 × 높이 6 cm',moon:'지름 11 × 높이 6 cm'
  }
  const glazeSizes={'두마디 컵':'지름 8 × 높이 11 cm · 260 mL','부채 머그':'지름 11 × 높이 8 cm · 240 mL','세모 볼':'폭 12 × 높이 7 cm · 310 mL','꽃잎 접시':'지름 17 × 높이 2.5 cm','높은 굽잔':'지름 11 × 높이 10 cm · 160 mL','꽃결 컵':'지름 7 × 높이 12 cm · 290 mL','튤립 머그':planned.berry,'낮은 머그':planned.cherry}
  const measures=glazeSizes[item.name]||planned[id]
  const designNote={
    '꽃잎 접시':'완만하게 접어 올린 여섯 갈래가 과일이나 한입 디저트를 받쳐 줘요.',
    '세모 볼':'세 모서리를 부드럽게 눌러, 손바닥에 닿는 면을 넓혔어요.',
    '두마디 컵':'두 원이 만나는 잘록한 자리에 손가락을 가볍게 걸어 보세요.',
    '부채 머그':'입구가 넓게 펼쳐져 커피 위에 올린 우유 거품까지 한눈에 보여요.',
    '튤립 머그':'부푼 몸통 위로 입구가 살짝 벌어져요. 손잡이 쪽까지 이어지는 색을 살펴보세요.',
    '낮은 머그':'낮고 넓은 몸통을 따라 유약이 한 바퀴 돌아요.',
    '높은 굽잔':'잔 아래를 잘록하게 빚어 아이스크림 한 스쿱을 눈높이 가까이 올렸어요.',
    '꽃결 컵':'길게 이어진 세로 골이 손에 닿고, 위에서 보면 잔의 입구가 꽃처럼 보여요.'
  }[item.name]
  const views = [
    {src:item.photo, alt:item.alt || item.name+' 옆면'},
    {src:item.life, alt:item.scene || item.name+' 안쪽'}
  ]
  const gripView=id==='dimplecup'
  if(gripView) views.splice(1,0,{src:id+'-back.webp',alt:item.name+' 네 손가락 홈'})
  if (item.mark) views.push({src:item.base || id+'-base.webp', alt:item.name+' 바닥의 작은 bogri 각인'})
  main.innerHTML = `<article>
    <div class="crumb"><a href="./#catalog">Shop</a><i>/</i><a href="./#${lineOf(id)}">${lineName(id)}</a><i>/</i><a href="./#${lineOf(id)}/${encodeURIComponent(item.kind)}">${item.kind}</a></div>
    <section class="product">
      <div class="gallery"><div class="preview"><img id="photo" src="${item.photo}" alt="${views[0].alt}">
        <button aria-label="이전 사진">←</button><button aria-label="다음 사진">→</button>
        <span aria-live="polite">1 / ${views.length}</span></div>
        <button class="enlarge" aria-label="사진 크게 보기"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 10V4h6m4 0h6v6M4 14v6h6m4 0h6v-6"/></svg></button>
        <div class="thumbnails">${views.map(({src,alt},i)=>`<button aria-pressed="${i===0}"><img src="${src}" alt="${alt}"></button>`).join('')}</div>
      </div>
      <div class="info${item.pair?" pair-info":""}">
        <h1>${item.name}</h1>
        <div class="row"><h2>${item.pair?"2개 한 세트":item.pack||item.title}</h2><span id="price" aria-live="polite">${money(item.price)}</span></div>
        <p class="feel">${impressions[id]}${item.pair?'': ' '+item.intro}</p>
        <div id="configure"></div>
        <div class="purchase">
          <button id="buy">구매하기</button>
          <button id="add">장바구니에 추가</button>
        </div>
        <nav class="detail-links" aria-label="상세 정보 바로가기">
          <a href="#guide">상품 안내${item.size||bowlWidths[id]?' · 크기':glazed[id]?' · 유약':''}</a><a href="#samples">가상 사용 후기</a>
        </nav>
      </div>
    </section>
    <section class="story">
      <div><h2>${designNote?item.name:item.heading}</h2><p id="story">${designNote||item.story}</p>${item.snow?rotationDemo():''}</div>
      <img id="scene" src="${item.life}" alt="${item.scene||views[1].alt}">
    </section>
    ${item.mark ? `<section class="signature">
      <img src="${views[2].src}" alt="${views[2].alt}">
      <div><h2>바닥에 남긴 작은 서명</h2><p>${item.mark}</p></div>
    </section>` : ''}
    <section class="product-guide" id="guide" aria-labelledby="guide-title">
      <h2 id="guide-title">상품 안내</h2>
      <p id="spec">${item.spec || item.name+' 1점'}</p>
      ${measures?`<div class="metric">${measures}</div>`:''}
      ${sizeGuide(id,edition)}
      ${glazed[id]?'<div class="glaze-note"><strong>같은 색, 저마다 다른 무늬</strong><p>가마 안에서 유약이 흐르는 길은 매번 조금씩 달라요. 같은 색도 번진 자리가 달라 한 점씩 번호를 붙여요.</p><p>선택한 번호가 판매되면 그 번호만 품절돼요. 현재 사진은 판매 방식 확인용 AI 시안이에요.</p></div>':''}
      <details name="product-guide"><summary>구성과 크기</summary><p>${usage||item.heading}</p>
      <p>표시된 크기와 용량은 제작 목표치예요. 사진 속 연출 소품은 포함되지 않아요.</p></details>
      <details name="product-guide"><summary>소재와 마감</summary><p>${material}</p>
        <p>${decorative?'장식용으로 기획한 제품이에요. 음식을 담거나 조리하는 용도로 사용하지 마세요.':'식품용 적합성은 확인 전이며, 판매 전 검사 결과를 안내할 예정이에요.'}</p></details>
      <details name="product-guide"><summary>사용과 세척</summary><p>${care}</p>
        ${decorative?'':'<p>전자레인지·오븐·식기세척기 사용은 검증 전이에요. 직화는 피하고, 금이 가거나 깨진 그릇은 사용을 멈춰 주세요.</p>'}</details>
      <details name="product-guide"><summary>배송 및 교환</summary><p>현재 실제 주문과 배송은 진행되지 않아요. 배송비, 출고 일정, 교환 및 반품 기준은 판매 전에 안내할게요.</p></details>
      <p class="note">AI 연출 이미지 · 출시 전 예상 가격과 규격입니다.</p>
    </section>
    <section class="samples" id="samples" aria-labelledby="samples-title">
      <h2 id="samples-title">가상 사용 후기</h2>
      <p>제품을 쓰는 장면을 상상해 쓴 예시예요. 실제 구매자가 작성한 후기가 아닙니다.</p>
      <div class="sample-list">${sampleQuotes[id].map(text=>`<blockquote><p>“${text}”</p><small>가상 후기 · ${item.name}</small></blockquote>`).join('')}</div>
    </section>
    <section class="related"><h2>${glazed[id]?"같은 유약 라인의 다른 모양":"함께 쓰기 좋은 작품"}</h2>
      <div class="grid">${lines[lineOf(id)].filter(key=>key!==id)
        .sort((a,b)=>yeoul[id] && !!yeoul[a]!==!!yeoul[b] ? Number(!!yeoul[b])-Number(!!yeoul[a]) : Number(works[b].kind===item.kind)-Number(works[a].kind===item.kind))
        .slice(0,4).map(card).join('')}</div></section>
    <a class="back" href="./#${lineOf(id)}">←　다른 작품 보기</a>
  </article>`
  bindCardSwipes(main.querySelector('.related'))
  const photo = main.querySelector('#photo')
  const thumbs = main.querySelectorAll('.thumbnails button')
  const preview=main.querySelector('.preview')
  let current=0
  let move=step=>thumbs[(current+step+views.length)%views.length].click()
  swipe(preview,step=>move(step))
  preview.querySelectorAll('button').forEach((button,i)=>button.onclick=()=>move(i?1:-1))
  thumbs.forEach((button,i) => {
    button.onclick = () => {
      current=i
      preview.querySelector('span').textContent=(i+1)+' / '+views.length
      photo.src = views[i].src
      photo.alt = views[i].alt
      thumbs.forEach(other=>other.setAttribute('aria-pressed',button===other))
    }
  })
  thumbs.forEach((button,i)=>{
    button.querySelector('img').alt=''
    button.append(gripView||id==='grip'?['엄지 쪽','네 손가락 쪽','사용 모습'][i]:item.snow?['나란히','포개서','바닥'][i]:item.pair?['나란히','포개서'][i]:glazed[id]?['옆에서','위에서'][i]:['제품','사용 모습','바닥'][i])
  })
  if(item.snow){
    bindRotation()
    main.querySelector('.choices strong').textContent=edition+' 2개 한 세트'
    main.querySelector('.model').classList.toggle('mini',edition==='Mini')
  }
  if(colorsFor(id)) move=tonePicker(id,preview,thumbs,views)
  else bindPurchase(item.snow?'snow-set-'+edition:id)
  function zoom(){
    show(photo.alt,`<button class="zoom-view" aria-label="사진 확대 또는 축소"><img src="${photo.getAttribute('src')}" alt="${photo.alt}"></button>`)
    const zoomer=panel.querySelector('.zoom-view')
    swipe(zoomer,step=>{
      if(zoomer.classList.contains('closer')) return
      main.querySelectorAll('.preview button')[step>0?1:0].click()
      const activePhoto=main.querySelector('#photo')
      zoomer.firstChild.src=activePhoto.src
      zoomer.firstChild.alt=activePhoto.alt
      panel.querySelector('#title').textContent=activePhoto.alt
    })
    zoomer.onclick=e=>{
      const rect=zoomer.getBoundingClientRect()
      zoomer.firstChild.style.transformOrigin=(100*(e.clientX-rect.left)/rect.width)+'% '+(100*(e.clientY-rect.top)/rect.height)+'%'
      zoomer.classList.toggle('closer')
    }
  }
  main.querySelector('.enlarge').onclick=zoom
  photo.onclick=zoom
}
const route=new URL(location.href)
let product=route.searchParams.get('product')
if(product==='glaze'){
  const piece=route.searchParams.get('piece')
  product=Object.hasOwn(formerGlaze,piece)?piece:'palette'
  route.searchParams.delete('piece')
  route.searchParams.delete('size')
  route.searchParams.set('product',product)
  history.replaceState(null,'',route)
}
// Keep shared links from the old color pages and size selector working.
const oldPair=/^(white|red|brown|green)(mini)?$/.exec(product)
if(oldPair||product==='snow'&&route.searchParams.has('size')){
  const mini=oldPair?.[2]||route.searchParams.get('size')==='Mini'
  product=(oldPair?'pair':'snow')+(mini?'mini':'')
  if(oldPair) route.searchParams.set('tone',oldPair[1])
  route.searchParams.delete('size')
  route.searchParams.set('product',product)
  history.replaceState(null,'',route)
}
if(retiredLab.includes(product)) location.replace('./#lab')
else if(product==='pedestal') location.replace('./#bogri')
else if(Object.hasOwn(formerGlaze,product)) location.replace('?product='+formerGlaze[product].id)
else if (product==='palette'||archivedCups.includes(product)) location.replace('./#glaze')
else if (Object.hasOwn(works,product)) detail(product)
else if (route.searchParams.has('about')) about()
else home()
