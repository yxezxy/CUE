// CUE! AI 분류 모듈 — Gemini(기본) 또는 OpenAI 를 브라우저에서 직접 호출합니다.
// API 키는 이 기기의 브라우저(localStorage)에만 저장되고, 코드·깃허브에는 올라가지 않습니다.
(function () {
  const GEMINI_FALLBACKS = ['gemini-flash-latest', 'gemini-3.5-flash-lite', 'gemini-3.5-flash', 'gemini-2.5-flash'];

  function settings() {
    try { return JSON.parse(localStorage.getItem('cue_settings') || '{}'); } catch (e) { return {}; }
  }

  function buildPrompt(ctx) {
    const rules = (ctx.rules || []).map(r => `- "${r.hint}" 같은 캡처는 "${r.cat}"로 보낸다`).join('\n') || '- (아직 없음)';
    return `너는 스크린샷 정리 앱 "CUE!"의 분류 엔진이야. 사용자가 저장한 스크린샷 1장을 보고 아래 JSON 하나만 돌려줘. 모든 글은 한국어, 짧고 담백하게.

오늘 날짜: ${ctx.today} (연도가 없는 날짜는 오늘 이후 가장 가까운 날짜로 해석)

사용자의 관심사(상위 분류) 목록: ${ctx.categories.join(', ')}
- 패션=옷·신발·가방·액세서리, 뷰티=메이크업·네일·헤어·스킨케어, 음식·카페=맛집·메뉴·레시피·디저트, 생활·정보=기사·정보·주문·일정·글, 공간·인테리어=가구·소품·인테리어, 취미·추천=취미·선물·앱·추천, 장소·여행=여행·가볼 곳
- category는 반드시 위 목록 중 하나. 정말 맞는 게 없을 때만 새 이름을 만들되 "단어·단어" 형식(예: 반려·동물)으로.
- subcategory는 관심사 안의 작은 컬렉션 이름(2~6자). 기존 컬렉션이 맞으면 그대로 써: ${ctx.subs.join(', ') || '(없음)'}

사용자가 직접 고른 규칙:
${rules}

JSON 형식:
{
  "title": "이 캡처를 부를 짧은 이름 (16자 이내, 예: 피자 메뉴 비교, 음료 1+1 쿠폰)",
  "summary": "인식한 내용 한 줄 (출처 · 핵심, 40자 이내)",
  "category": "관심사",
  "subcategory": "컬렉션",
  "sourceApp": "캡처한 앱 추정 (인스타그램, 네이버, 카카오톡, 쿠팡, 배달앱, 유튜브, 메일, 지도, 기타 중)",
  "screenType": "상품 | 메뉴·가격 | 지도·장소 | 대화 | 쿠폰 | 기사 | 일정 | 사진 | 기타",
  "ocrText": "화면 속 주요 글자를 그대로 (최대 300자)",
  "textBlocks": [{"text": "화면 속 글자 덩어리", "box": [ymin, xmin, ymax, xmax]}],
  "colors": ["화면을 대표하는 색 3~4개 #hex"],
  "styleKeywords": ["분위기·스타일 키워드 0~3개 (예: 우드톤, 미니멀, 웜톤)"],
  "deadline": null 또는 {"date": "YYYY-MM-DD", "time": "HH:MM" 또는 null, "label": "무엇의 기한인지 (예: 음료 1+1 쿠폰)", "kind": "쿠폰 | 예약 | 출시 | 일정 | 마감"},
  "tags": ["#짧은태그 0~3개"],
  "sensitive": 계좌번호·주민번호·카드번호·금융 앱 잔액 화면이면 true,
  "confidence": 0~1 사이 분류 확신도 (애매하면 0.8 미만)
}
textBlocks는 최대 8개, box는 이미지 크기를 0~1000으로 정규화한 좌표. 쿠폰·예약·출시·마감처럼 '쓸 날짜'가 있을 때만 deadline을 채워. JSON 외의 말은 쓰지 마.`;
  }

  function parseJSON(text) {
    if (!text) throw new Error('빈 응답');
    const m = text.match(/\{[\s\S]*\}/);
    return JSON.parse(m ? m[0] : text);
  }

  async function callGemini(key, model, b64, mime, prompt) {
    const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`;
    const res = await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify({
        contents: [{ role: 'user', parts: [{ inline_data: { mime_type: mime, data: b64 } }, { text: prompt }] }],
        generationConfig: { responseMimeType: 'application/json', temperature: 0.2 }
      })
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(body?.error?.message || ('HTTP ' + res.status));
      err.status = res.status; throw err;
    }
    const parts = body?.candidates?.[0]?.content?.parts || [];
    return parseJSON(parts.map(p => p.text || '').join(''));
  }

  async function callOpenAI(key, model, b64, mime, prompt) {
    const res = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({
        model,
        response_format: { type: 'json_object' },
        messages: [{ role: 'user', content: [
          { type: 'text', text: prompt },
          { type: 'image_url', image_url: { url: `data:${mime};base64,${b64}`, detail: 'high' } }
        ] }]
      })
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) {
      const err = new Error(body?.error?.message || ('HTTP ' + res.status));
      err.status = res.status; throw err;
    }
    return parseJSON(body?.choices?.[0]?.message?.content);
  }

  const sleep = ms => new Promise(r => setTimeout(r, ms));

  async function classify(dataUrl, ctx) {
    const s = settings();
    const provider = s.provider || 'gemini';
    const key = (provider === 'openai' ? s.openaiKey : s.geminiKey) || '';
    if (!key) { const e = new Error('API 키가 없어요'); e.code = 'NO_KEY'; throw e; }
    const [head, b64] = dataUrl.split(',');
    const mime = (head.match(/data:(.*?);/) || [])[1] || 'image/jpeg';
    const prompt = buildPrompt(ctx);

    if (provider === 'openai') {
      const model = s.openaiModel || 'gpt-4.1-mini';
      for (let i = 0; ; i++) {
        try { return await callOpenAI(key, model, b64, mime, prompt); }
        catch (e) { if (e.status === 429 && i < 3) { await sleep(2000 * (i + 1)); continue; } throw e; }
      }
    }

    const models = s.geminiModel ? [s.geminiModel, ...GEMINI_FALLBACKS.filter(m => m !== s.geminiModel)] : GEMINI_FALLBACKS;
    let lastErr;
    for (const model of models) {
      for (let i = 0; i < 4; i++) {
        try {
          const out = await callGemini(key, model, b64, mime, prompt);
          if (!s.geminiModel) { s.geminiModel = model; localStorage.setItem('cue_settings', JSON.stringify(s)); }
          return out;
        } catch (e) {
          lastErr = e;
          if (e.status === 429 || e.status === 503 || e.status === 500) { await sleep(2500 * (i + 1)); continue; }
          break; // 404(모델 없음) 등은 다음 모델로
        }
      }
      if (lastErr && (lastErr.status === 400 || lastErr.status === 401 || lastErr.status === 403)) {
        // 키 문제는 다른 모델로 바꿔도 같음 (단, 모델 미지원 400은 다음 모델 시도)
        if (!/model|not found|not supported/i.test(lastErr.message)) throw lastErr;
      }
    }
    throw lastErr || new Error('분류 실패');
  }

  async function testKey() {
    // 작은 테스트 이미지(글자가 들어간 쿠폰 모양)로 연결 확인
    const c = document.createElement('canvas'); c.width = 360; c.height = 640;
    const g = c.getContext('2d');
    g.fillStyle = '#ffede5'; g.fillRect(0, 0, 360, 640);
    g.fillStyle = '#ff4d12'; g.font = 'bold 36px sans-serif'; g.fillText('음료 1+1 쿠폰', 40, 280);
    g.fillStyle = '#121214'; g.font = '24px sans-serif'; g.fillText('12월 31일까지', 40, 330);
    const img = c.toDataURL('image/jpeg', 0.9);
    return classify(img, { today: new Date().toISOString().slice(0, 10), categories: ['음식·카페', '생활·정보'], subs: [], rules: [] });
  }

  window.CueAI = { classify, testKey, settings };
})();
