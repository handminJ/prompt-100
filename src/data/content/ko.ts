import type { ContentDict } from './types'

export const ko: ContentDict = {
  chatgpt: {
    tagline: '대부분이 여기서 시작하는 만능형',
    description:
      'OpenAI의 어시스턴트로 글쓰기, 분석, 이미지, 코드를 한 대화에서 다룹니다. 유료 요금제에서는 추론 특화 모델, 파일 업로드, 업로드한 데이터에 파이썬을 돌리는 샌드박스를 함께 씁니다.',
    strengths: [
      '엉킨 메모를 읽을 만한 초안으로 정리하기',
      '업로드한 스프레드시트에 파이썬 실행하기',
      '상황에 따라 추론 깊이와 속도를 바꿔가며 쓰기',
    ],
    tips: [
      '무엇을 쓸지보다 누가 읽을지를 먼저 알려주세요. 형용사보다 독자 설정이 결과를 훨씬 크게 바꿉니다.',
      '답이 거의 맞았는데 어긋날 때는 전체 재작성을 요구하지 말고 마음에 안 드는 문장을 그대로 인용해서 지적하세요.',
    ],
    prompt: {
      title: '특정 독자에 맞춰 초안 다시 쓰기',
      role: '당신은 기업 문서에서 실제로 읽히는 부분만 남기는 일을 10년 해온 에디터입니다.',
      context:
        '아래는 [독자, 예를 들면 바쁜 채용 담당자]를 위해 쓴 초안입니다. 30초 훑어보기를 견뎌야 합니다. 사실은 모두 남기고, 글쓴이를 돋보이게 하는 문장만 덜어내세요.\n\n초안: [붙여넣기]',
      format: '수정된 초안을 먼저 주고, 그 뒤에 무엇을 왜 덜어냈는지 짧게 목록으로 정리하세요. 서두는 붙이지 마세요.',
    },
  },
  claude: {
    tagline: '긴 문서와 차분한 추론',
    description:
      'Anthropic의 어시스턴트로 아주 긴 입력을 읽으면서도 맥락을 놓치지 않습니다. 계약서, 논문, 큰 코드베이스에 잘 맞습니다. Artifacts가 코드와 문서를 옆 패널에 띄워주어 계속 다듬어가기 좋습니다.',
    strengths: [
      '200페이지짜리 문서를 한 대화에서 붙들고 있기',
      '여러 단계 지시를 도중에 흘리지 않고 따라가기',
      '템플릿 같지 않고 사람이 쓴 것처럼 읽히는 문장',
    ],
    tips: [
      '긴 문서를 먼저 넣고 질문을 마지막에 두세요. 자료 뒤에 놓인 지시를 더 정확히 따릅니다.',
      '<rules>, <draft> 같은 태그로 구역을 나누세요. 구조를 명시할수록 응답이 안정적입니다.',
    ],
    prompt: {
      title: '체크리스트로 긴 문서 감사하기',
      role: '당신은 문서에 적힌 내용만 보고하는 리뷰어입니다. 아마 이런 뜻이었을 것이라는 추측은 하지 않습니다.',
      context:
        '<rules>[체크리스트 붙여넣기]</rules>\n<document>[문서 붙여넣기]</document>\n\n모든 항목에 대해 문서를 대조하세요. 문서가 아무 말도 하지 않은 항목은 추측하지 말고 언급 없음으로 표시하세요.',
      format: '표 세 칸으로 주세요. 항목, 판정(충족 / 미충족 / 언급 없음), 그리고 판정 근거가 된 원문 한 줄 그대로.',
    },
  },
  gemini: {
    tagline: '구글 검색과 워크스페이스에 붙어 있는 모델',
    description:
      '실시간 검색 결과를 붙여서 답하고, 연결해두면 Gmail, Docs, Drive까지 들여다봅니다. 컨텍스트 창이 매우 커서 영상, 긴 PDF, 폴더 단위 자료에 유리합니다.',
    strengths: [
      '최신 검색 결과를 근거로 붙여서 답하기',
      '영상이나 긴 PDF를 읽고 핵심만 뽑아내기',
      '탭을 옮기지 않고 Docs와 Gmail 안에서 초안 쓰기',
    ],
    tips: [
      '출처와 발행일을 함께 말하게 하세요. 최신성이 이 도구를 쓰는 이유이니 날짜로 증명하게 만드는 편이 좋습니다.',
      '워크스페이스 작업에서는 파일명을 Drive에 보이는 그대로 적으세요. 모호하게 부르면 엉뚱한 문서를 가져옵니다.',
    ],
    prompt: {
      title: '날짜가 붙은 출처로 주장 검증하기',
      role: '당신은 문서로 확인된 것과 그저 반복되는 말을 구분하는 리서치 어시스턴트입니다.',
      context:
        '검증할 주장: [주장]. 최근 12개월 안에 나온 1차 자료를 찾으세요. 자료끼리 엇갈리면 평균 내지 말고 엇갈린다는 사실을 그대로 보여주세요.',
      format: '한 줄 판정을 먼저 주고, 그다음 번호 목록으로 발행처, 발행일, 판정 근거가 되는 문장 하나씩 정리하세요.',
    },
  },
  deepseek: {
    tagline: '싼값에 뽑아내는 단단한 추론',
    description:
      '오픈 웨이트로 공개되며 수학과 코드에서 상위권 성능을 내면서도 API 비용이 훨씬 낮습니다. 추론 모드를 켜면 답을 확정하기 전에 풀이 과정을 먼저 보여줍니다.',
    strengths: [
      '정답이 정해져 있고 풀이가 보여야 하는 문제',
      '예산이 빠듯한 대량 API 작업',
      '오픈 웨이트를 직접 서버에 올려 돌리기',
    ],
    tips: [
      '정답이 있는 작업에는 추론 모드를 켜고, 열린 글쓰기에는 끄세요. 후자에서는 속도만 잡아먹습니다.',
      '답이 틀렸다면 풀이 과정을 읽어보세요. 접근 전체가 아니라 특정 한 단계에서 어긋난 경우가 대부분입니다.',
    ],
    prompt: {
      title: '풀이 과정까지 드러내며 풀기',
      role: '당신은 답의 속도가 아니라 풀이의 명료함으로 평가받는 조교입니다.',
      context:
        '문제: [문제]. 단계별로 푸세요. 풀이가 끝나면 엣지 케이스 하나를 잡아서 스스로의 답을 깨보려 시도하세요.',
      format:
        '풀이는 번호 목록, 최종 답은 ANSWER를 앞에 붙여 한 줄로, 그 뒤에 엣지 케이스 검증과 그 결과를 적으세요.',
    },
  },
  llama: {
    tagline: '직접 호스팅할 수 있는 오픈 웨이트',
    description:
      'Meta가 상업적 이용을 허용하는 라이선스로 가중치를 공개해, 사내망 안에서 돌릴 수 있습니다. 데이터가 밖으로 나가면 안 되는 상황에서 이 점이 결정적입니다.',
    strengths: [
      '민감한 데이터를 자체 서버 안에 붙들어두기',
      '좁은 도메인에 맞춘 파인튜닝',
      '하드웨어 값을 치르고 나면 예측 가능한 비용',
    ],
    tips: [
      '품질을 탓하기 전에 양자화 수준이 GPU 메모리에 맞는지 확인하세요. 잘못 양자화된 모델은 잘못 학습된 모델과 똑같아 보입니다.',
      '시스템 프롬프트를 매번 넣으세요. 오픈 웨이트 모델은 그것이 없을 때 훨씬 크게 흔들립니다.',
    ],
    prompt: {
      title: '자유 텍스트에서 구조화된 레코드 뽑기',
      role: '당신은 파서입니다. 데이터만 출력하고 설명은 하지 않습니다.',
      context:
        '아래 텍스트에서 [대상, 예를 들면 청구서]를 전부 추출하세요. 빠진 필드는 null로 두세요. 값을 지어내지 마세요.\n\n텍스트: [붙여넣기]',
      format: 'JSON 배열만 출력하세요. 마크다운 코드 펜스, 설명, 뒤에 붙는 문장 모두 금지입니다.',
    },
  },
  mistral: {
    tagline: '가볍고 빠르게 답하는 소형 모델',
    description:
      '작은 오픈 웨이트 모델과 호스팅 API를 함께 제공하며, 속도와 낮은 지연에 초점을 둡니다. 유럽 데이터 리전이 필요한 팀에게는 이 점이 선택 이유가 됩니다.',
    strengths: [
      '프로덕션에서 낮은 지연으로 응답하기',
      '도구를 호출하는 애플리케이션의 함수 콜링',
      '넉넉하지 않은 하드웨어에서도 쓸 만하게 돌아가기',
    ],
    tips: [
      '평가 세트를 통과하는 가장 작은 모델을 고르세요. 무작정 큰 모델을 쓰면 필요 없던 작업에 돈을 씁니다.',
      '함수 스키마를 빡빡하게 정의하세요. 파라미터 설명이 헐거운 것이 잘못된 도구 호출의 주된 원인입니다.',
    ],
    prompt: {
      title: '고정된 분류 체계로 티켓 나누기',
      role: '당신은 트리아지 시스템입니다. 주어진 목록에서만 고르고 새 카테고리를 만들지 않습니다.',
      context:
        '카테고리: [목록]. 티켓: [붙여넣기]. 어디에도 맞지 않으면 other를 반환하세요. 두 곳에 걸치면 고객이 고를 쪽을 택하세요.',
      format: 'JSON 객체 하나. 키는 category, 0에서 1 사이의 confidence, 그리고 15단어 이내의 reason.',
    },
  },

  midjourney: {
    tagline: '기본값이 가장 예쁜 이미지 모델',
    description:
      '조립한 티가 아니라 구성한 티가 나는 이미지를 내놓습니다. 아트 디렉터들이 계속 쓰는 이유입니다. 스타일 레퍼런스로 한 세트 전체에 같은 톤을 고정할 수 있습니다.',
    strengths: [
      '컨셉 아트와 무드보드',
      '여러 장에 걸쳐 같은 비주얼 스타일 유지하기',
      '따로 요구하지 않아도 잡히는 조명과 구도',
    ],
    tips: [
      '사진가처럼 묘사하세요. 렌즈, 거리, 광원을 적으세요. 형용사를 쌓으면 평범한 결과가 나옵니다.',
      '스타일 레퍼런스로 톤을 고정한 뒤 피사체만 바꾸세요. 프롬프트를 통째로 다시 쓰면 스타일이 날아갑니다.',
    ],
    prompt: {
      title: '제품 컷 아트 디렉팅',
      role: 'studio product photograph of [제품], shot by a still life photographer working for a skincare brand',
      context:
        'on brushed concrete, single soft window light from the left, shallow depth of field, muted sage and bone palette, nothing in frame competing with the product',
      format: '--ar 4:5 --style raw --stylize 250',
    },
  },
  dalle: {
    tagline: '이미지 안의 글자가 읽히는 모델',
    description:
      '이미지 속 글자를 비교적 안정적으로 그려냅니다. 생성 전에 프롬프트를 자동으로 확장하며, ChatGPT 안에 있어서 프롬프트 문자열을 고치는 대신 대화로 수정할 수 있습니다.',
    strengths: [
      '이미지 안의 간판, 라벨, 짧은 헤드라인',
      '대화를 이어가며 수정하기',
      '길게 서술한 문장을 곧이곧대로 따르기',
    ],
    tips: [
      '내부적으로 프롬프트를 확장합니다. 결과가 어긋나면 확장된 프롬프트를 보여달라고 한 뒤 그쪽을 고치세요.',
      '그려 넣을 문구는 따옴표로 감싸세요. 따옴표가 없으면 묘사로 처리됩니다.',
    ],
    prompt: {
      title: '헤드라인이 읽히는 포스터',
      role: 'flat vector poster in the style of mid century transit advertising',
      context:
        'subject is [소재], two colour palette of deep teal and warm cream, generous margins, the headline reads exactly "[문구]" set in a bold condensed sans',
      format: 'square, no watermark, no text beyond the quoted headline',
    },
  },
  flux: {
    tagline: '오픈 웨이트로 뽑는 실사 이미지',
    description:
      '이전 오픈 모델들보다 피부, 손, 타이포그래피를 훨씬 안정적으로 그립니다. 가중치를 내려받아 로컬에서 돌릴 수 있어 여러 커스텀 파이프라인의 기본 베이스가 되었습니다.',
    strengths: [
      '손 모양이 어색하지 않은 실사 인물',
      '장당 비용 없이 로컬에서 돌리기',
      'LoRA 학습의 베이스 모델로 쓰기',
    ],
    tips: [
      '쉼표로 나열한 태그 대신 완전한 문장으로 쓰세요. 자연스러운 캡션으로 학습된 모델입니다.',
      '사실감을 원하면 guidance 값을 낮게 두세요. 높이면 플라스틱 같은 일러스트 톤으로 밀립니다.',
    ],
    prompt: {
      title: '실사 인물 촬영 브리프',
      role: 'a documentary photograph of [대상], shot on 35mm film',
      context:
        'natural window light, slight grain, subject looking just off camera, cluttered workshop background thrown out of focus, colours slightly desaturated',
      format: '3:2 landscape, guidance 2.5, 28 steps',
    },
  },
  ideogram: {
    tagline: '철자가 틀리지 않는 타이포그래피',
    description:
      '이미지 안 텍스트 렌더링을 중심으로 설계되어 로고, 포스터, 패키지 문구가 읽히게 나옵니다. 매직 프롬프트 옵션이 비워둔 시각 디테일을 채워줍니다.',
    strengths: [
      '로고와 워드마크',
      '실제 카피가 들어가는 포스터와 패키지',
      '철자 오류 없이 그려지는 짧은 슬로건',
    ],
    tips: [
      '그려 넣을 글자는 다섯 단어 안쪽으로 유지하세요. 그보다 길어지면 어떤 모델이든 글자가 빠지기 시작합니다.',
      '지오메트릭 산세리프처럼 서체의 성격을 묘사하세요. 실제 폰트 이름을 대는 것보다 묘사가 더 잘 먹힙니다.',
    ],
    prompt: {
      title: '워드마크 탐색',
      role: 'a minimal wordmark logo for a [업종] company',
      context:
        'the text reads exactly "[이름]", set in a geometric sans with tight letter spacing, single ink colour on off white, no icon, no gradient, no shadow',
      format: '1:1, flat vector, centred with generous whitespace',
    },
  },
  'stable-diffusion': {
    tagline: '뜯어서 조립할 수 있는 파이프라인',
    description:
      '로컬에서 돌아가고 LoRA, ControlNet, 커스텀 체크포인트를 받습니다. 운 좋은 한 장이 아니라 반복 가능한 통제가 필요할 때 고르는 선택지입니다. 대신 세팅 비용이 실제로 듭니다.',
    strengths: [
      'ControlNet으로 포즈와 구도 고정하기',
      '내 피사체로 LoRA 학습하기',
      '사용량 제한 없이 배치 생성하기',
    ],
    tips: [
      '다른 걸 바꾸기 전에 시드부터 고정하세요. 시드가 흔들리면 프롬프트 수정이 효과가 있었는지 판단할 수 없습니다.',
      '네거티브 프롬프트는 계속 튀어나오는 요소를 막는 데 쓰세요. 만능 품질 주문처럼 쓰는 것은 낭비입니다.',
    ],
    prompt: {
      title: '통제된 캐릭터 시트',
      role: 'character concept sheet of [캐릭터], painted illustration',
      context:
        'three quarter view, neutral standing pose, flat studio lighting, plain grey backdrop, costume detail consistent across the sheet',
      format:
        'Negative prompt: extra limbs, watermark, text, blurry. 시드 고정, 30 steps, CFG 6, ControlNet openpose.',
    },
  },

  sora: {
    tagline: '스토리보드까지 다루는 텍스트 투 비디오',
    description:
      '글로 쓴 묘사에서 일관된 샷을 만들어내고, 여러 비트를 스토리보드 타임라인에 올릴 수 있습니다. 한 샷 안에서 물리적 일관성이 유지된다는 점이 가장 큰 장점입니다.',
    strengths: [
      '움직임이 그럴듯한 단일 샷',
      '여러 비트를 순서대로 스토리보딩하기',
      '기존 클립을 새 묘사로 리믹스하기',
    ],
    tips: [
      '한 번에 한 샷만 묘사하세요. 클립 하나 안에서 장면 전환을 요구하는 순간부터 무너집니다.',
      '카메라 무빙을 명시하세요. 고정, 천천히 밀어 들어가기, 핸드헬드처럼요. 안 적으면 모델이 알아서 만들어냅니다.',
    ],
    prompt: {
      title: '시네마틱 단일 샷',
      role: 'a single continuous shot from a documentary about [소재]',
      context:
        '[대상] does [단순한 동작 하나] in [장소]. Late afternoon light, dust in the air, slow push in on a 50mm lens, no cuts, no camera shake',
      format: '5 seconds, 16:9, natural colour grade, no on screen text',
    },
  },
  runway: {
    tagline: '편집 도구 안에 들어앉은 영상 모델',
    description:
      '생성과 그 주변 편집 기능을 함께 묶었습니다. 모션 브러시, 카메라 컨트롤, 배경 제거, 프레임 보간까지 있어 순수 생성기보다 기존 후반 작업 흐름에 잘 붙습니다.',
    strengths: [
      '화면 특정 부분에만 움직임 지정하기',
      '이미 찍어둔 푸티지를 늘리거나 다듬기',
      '문장이 아니라 파라미터로 정확한 카메라 무빙 주기',
    ],
    tips: [
      '텍스트보다 이미지에서 시작하세요. 구도 통제가 훨씬 쉽고 반복 시도에 드는 크레딧도 적습니다.',
      '움직여야 할 요소 하나에만 모션 브러시를 칠하고 나머지는 두세요. 화면 전체가 움직이면 노이즈로 읽힙니다.',
    ],
    prompt: {
      title: '이미지에서 출발해 움직임 지정하기',
      role: 'bring this still frame to life as one continuous shot',
      context:
        'Only [요소] moves, everything else holds still. Motion is slow and physically plausible. Keep the existing colour grade and framing',
      format: 'Camera: slow orbit left, 10 degrees. Duration 5 seconds. No new objects, no scene change.',
    },
  },
  pika: {
    tagline: '빠른 클립과 가벼운 효과',
    description:
      '짧은 클립을 빠르게 뽑아주고, 하나의 시각 효과를 잘 처리하는 프리셋을 제공합니다. 소셜 콘텐츠에 맞습니다. 시네마틱 사실감보다는 아이디어에서 업로드까지의 속도가 강점입니다.',
    strengths: [
      '숏폼 소셜 클립',
      '기존 이미지에 얹는 원샷 시각 효과',
      '적은 비용으로 빠르게 여러 번 시도하기',
    ],
    tips: [
      '효과를 말로 묘사하지 말고 프리셋을 쓰세요. 프리셋은 튜닝되어 있지만 문장은 그렇지 않습니다.',
      '피사체를 화면 가운데 크게 두세요. 소셜용으로 압축되면 작은 피사체는 디테일이 사라집니다.',
    ],
    prompt: {
      title: '스틸 한 장에서 뽑는 소셜 클립',
      role: 'a punchy 3 second clip for a vertical feed',
      context:
        'Subject is [피사체], centred and filling most of the frame. One clear motion beat and nothing else moves. Bright even lighting, saturated colours',
      format: '9:16, 3 seconds, loops cleanly at the end',
    },
  },
  kling: {
    tagline: '더 긴 클립을 안정적으로',
    description:
      '경쟁 모델들보다 긴 테이크를 뽑으면서도 움직임의 일관성을 유지합니다. 인물 동작과 립싱크 처리가 좋습니다. 자국 밖 접근성도 점차 넓어졌습니다.',
    strengths: [
      '길게 가도 무너지지 않는 클립',
      '인물 동작과 얼굴 연기',
      '오디오 트랙에 맞춘 립싱크',
    ],
    tips: [
      '결과가 중요한 장면에서는 시작 프레임과 끝 프레임을 주세요. 텍스트만으로는 마무리가 운에 맡겨집니다.',
      '움직임을 감정이 아니라 물리적 동작으로 적으세요. 모델은 형용사가 아니라 동사를 그립니다.',
    ],
    prompt: {
      title: '캐릭터 액션 샷',
      role: 'a medium shot of [캐릭터] performing one continuous action',
      context:
        '[캐릭터] [구체적인 동작, 예를 들면 창가에서 돌아서 카메라 쪽으로 걸어온다]. Interior, practical lamp light, camera locked off at chest height',
      format: '16:9, 10 seconds, single take, no cuts',
    },
  },
  luma: {
    tagline: '카메라 무빙을 정식 컨트롤로 다루는 모델',
    description:
      'Dream Machine은 빠르게 생성하면서 카메라 움직임을 명시적인 키워드로 노출하고, 첫 프레임과 마지막 프레임을 키프레임으로 고정할 수 있습니다. 프리비주얼라이제이션에 잘 맞습니다.',
    strengths: [
      '카메라 무빙을 이름으로 지정하기',
      '시작과 끝 프레임 고정하기',
      '빠른 프리비주얼 작업',
    ],
    tips: [
      '무빙을 문장으로 풀어쓰지 말고 카메라 키워드를 쓰세요. 키워드는 파싱되지만 문장은 추측됩니다.',
      '특정 이미지로 반드시 끝나야 하는 장면이라면 양쪽 끝을 모두 키프레임으로 잡으세요.',
    ],
    prompt: {
      title: '카메라 무빙 프리비주얼',
      role: 'previsualisation shot for [장면]',
      context:
        'The frame starts on [첫 프레임 묘사] and ends on [마지막 프레임 묘사]. Nothing in the scene moves except the camera',
      format: 'camera: dolly in, then pan right. 16:9, 5 seconds.',
    },
  },

  elevenlabs: {
    tagline: '한 시간을 읽어도 무너지지 않는 목소리',
    description:
      '긴 녹음 내내 자연스러움을 유지하는 음성을 만들고, 짧은 샘플로 목소리를 복제합니다. 더빙 기능은 원본의 말투를 유지한 채 언어만 바꿔줍니다.',
    strengths: [
      '오디오북과 강의용 장문 내레이션',
      '몇 분짜리 음원으로 목소리 복제하기',
      '말투를 유지한 채 다른 언어로 더빙하기',
    ],
    tips: [
      '어떤 설정값보다 문장부호가 호흡을 좌우합니다. 쉼표와 마침표가 타이밍 컨트롤입니다.',
      '감정 표현이 필요하면 stability를 낮추고, 일관된 내레이션이면 높이세요. 표현력과 재현성을 맞바꾸는 값입니다.',
    ],
    prompt: {
      title: '낭독용으로 스크립트 다듬기',
      role: '당신은 한 명의 내레이터가 소리 내어 읽을 원고를 준비하고 있습니다.',
      context:
        '아래 텍스트를 눈이 아니라 귀에 맞게 고쳐 쓰세요. 긴 문장은 끊고, 숫자와 약어는 사람이 실제로 발음하는 말로 바꾸세요.\n\n텍스트: [붙여넣기]',
      format: '제목 없이 산문으로만 주세요. 쉬어야 할 지점은 줄바꿈으로 표시하고, [n]단어 이내로 유지하세요.',
    },
  },
  suno: {
    tagline: '설명 한 줄에서 완성된 곡까지',
    description:
      '짧은 스타일 설명과 가사만으로 반주와 보컬을 함께 만들어냅니다. 구조 태그로 벌스가 끝나고 코러스가 시작되는 지점을 지정할 수 있습니다.',
    strengths: [
      '보컬까지 포함된 완성 트랙을 한 번에',
      '짧은 설명만으로 장르 맞추기',
      '직접 쓴 가사를 노래로 만들기',
    ],
    tips: [
      '분위기가 아니라 프로덕션을 적으세요. 악기, 템포, 녹음 시대를 적으면 특정한 소리가 나오지만 무드만 적으면 평균값이 나옵니다.',
      '가사 안에 [Verse], [Chorus] 같은 구조 태그를 넣어야 편곡이 의도한 자리에 떨어집니다.',
    ],
    prompt: {
      title: '편곡 구조를 지정한 곡',
      role: 'Style: [장르], [템포] bpm, [연대] production',
      context:
        'Instrumentation: [악기 목록]. Vocal: [음역과 창법]. 무드는 가사가 아니라 편곡이 끌고 가게 하세요',
      format: '[Intro]\n[Verse]\n[가사]\n[Chorus]\n[가사]\n[Outro]',
    },
  },
  udio: {
    tagline: '만들어낸 트랙을 다시 손볼 수 있는 도구',
    description:
      '보컬 품질과 생성 결과의 편집에 초점을 둡니다. 특정 구간을 늘리거나, 한 부분만 다시 만들거나, 마음에 드는 30초에서 바깥으로 곡을 키워갈 수 있습니다. 한 방 생성기보다 프로덕션 도구에 가깝습니다.',
    strengths: [
      '보컬의 선명함과 표현',
      '살리고 싶은 구간을 이어붙여 늘리기',
      '괜찮은 훅 하나에서 전체 편곡 만들어가기',
    ],
    tips: [
      '먼저 짧은 구간을 만들고 마음에 드는 것만 확장하세요. 처음부터 풀 트랙을 노리면 시도 횟수만 낭비합니다.',
      '장르와 연대는 스타일 필드에, 가사 필드에는 가사만 넣으세요. 섞으면 양쪽 다 흐려집니다.',
    ],
    prompt: {
      title: '훅에서 바깥으로 곡 키우기',
      role: 'Style: [장르] with [연대] production, [악기] leading',
      context:
        '먼저 훅만 담긴 30초 구간을 만드세요. 쓸 만한 버전이 나오면 앞으로는 벌스로, 뒤로는 인트로로 확장하세요',
      format: '가사 필드에는 가사만. 스타일 필드에는 장르, 연대, 악기 구성, 보컬 타입만.',
    },
  },

  'github-copilot': {
    tagline: '에디터 안에 사는 자동 완성',
    description:
      '대부분의 에디터에서 다음 줄을 제안하고, 채팅과 리뷰 기능은 GitHub의 풀 리퀘스트 위에서 동작합니다. 보일러플레이트와 반복 패턴에서 가장 강합니다.',
    strengths: [
      '이미 시작해둔 반복 코드 마무리하기',
      '기존 패턴을 따르는 테스트 작성하기',
      '풀 리퀘스트 요약과 리뷰',
    ],
    tips: [
      '함수명과 한 줄 주석을 먼저 쓰세요. 커서 위쪽을 보고 예측하니 예측할 재료를 주어야 합니다.',
      '관련 파일을 열어두세요. 열린 탭을 컨텍스트로 읽기 때문에 엉뚱한 탭이 제안을 망칩니다.',
    ],
    prompt: {
      title: '기존 컨벤션에 맞춘 테스트 생성',
      role: '당신은 이 저장소의 기존 컨벤션에 맞는 테스트를 작성합니다.',
      context:
        '옆에 있는 테스트 파일들에서 네이밍, 셋업, 단언 스타일을 확인하세요. [파일 또는 함수]에 대한 테스트를 작성하되 정상 경로, 경계값, 그리고 코드가 이미 처리하는 실패 케이스를 덮으세요',
      format: '테스트 파일 하나. 새 의존성 추가 금지. 옆 테스트들이 이미 쓰는 프레임워크와 헬퍼만 사용하세요.',
    },
  },
  cursor: {
    tagline: '레포 전체를 이해하는 에디터',
    description:
      'VS Code를 포크해 코드베이스 전역 검색을 붙였습니다. 여러 파일에 걸친 질문과 수정을 한 번에 처리합니다. 에이전트 모드는 변경을 먼저 계획한 뒤 diff로 보여줍니다.',
    strengths: [
      '여러 파일에 걸친 리팩터링',
      '이 코드베이스는 X를 어떻게 하고 있는지 물어보기',
      '반영 전에 diff로 변경 검토하기',
    ],
    tips: [
      '파일을 말로 설명하지 말고 @로 직접 지목하세요. 검색이 좋아도 가리키는 편이 낫습니다.',
      '간단하지 않은 작업은 diff 전에 계획부터 요구하세요. 잘못된 계획을 검토하는 비용이 잘못된 diff를 검토하는 비용보다 훨씬 쌉니다.',
    ],
    prompt: {
      title: '계획 먼저, 수정은 그다음',
      role: '당신은 이 코드베이스의 시니어 엔지니어입니다. 고치기 전에 먼저 제안합니다.',
      context:
        '목표: [변경 내용]. @[파일]과 @[파일]을 읽으세요. 아직 코드를 쓰지 마세요. 어떤 파일을 어떤 순서로 바꿔야 하고 무엇이 깨질 수 있는지 알려주세요',
      format: '번호 매긴 계획. 각 단계에 파일명, 한 문장 변경 내용, 리스크를 적으세요. 제 승인 전에는 수정하지 마세요.',
    },
  },
  windsurf: {
    tagline: '부담 없이 굴러가는 에이전트 흐름',
    description:
      '인라인 자동 완성과 여러 파일에 걸친 작업 맥락을 기억하는 에이전트를 함께 제공합니다. 개인 개발자 기준으로 무료 티어가 유난히 넉넉합니다.',
    strengths: [
      '의도를 따라가는 다중 파일 수정',
      '빠른 인라인 자동 완성',
      '혼자 쓰기에 실제로 충분한 무료 티어',
    ],
    tips: [
      '실패를 말로 설명하지 말고 테스트 출력을 그대로 읽히세요. 스택 트레이스를 통째로 붙여넣으면 됩니다.',
      '큰 작업은 커밋 단위로 쪼개세요. 한 번에 20개 파일을 건드리는 에이전트는 아무도 제대로 못 보는 diff를 만듭니다.',
    ],
    prompt: {
      title: '증거에서 출발하는 수정',
      role: '당신은 추측이 아니라 증거로 디버깅합니다.',
      context:
        '이 테스트가 실패합니다. 출력은 그대로 다음과 같습니다: [붙여넣기]. 고치기 전에 근본 원인을 찾으세요. 테스트 자체가 잘못됐다면 그렇다고 말하세요',
      format: '근본 원인을 두 문장으로, 그다음 최소한의 diff. 관련 없는 파일은 건드리지 마세요.',
    },
  },
  v0: {
    tagline: '프롬프트에서 리액트 컴포넌트까지',
    description:
      '설명이나 스크린샷을 React와 Tailwind 컴포넌트로 바꿔줍니다. 붙여넣으면 바로 돌아갑니다. 최종본보다는 화면의 첫 버전을 뽑는 데 적합합니다.',
    strengths: [
      '설명이나 스크린샷에서 첫 UI 뽑아내기',
      'Next.js 프로젝트에 바로 얹히는 출력',
      '여러 레이아웃을 빠르게 시도하기',
    ],
    tips: [
      '디자인 토큰을 먼저 주세요. 색, 라운드, 간격, 폰트요. 안 주면 남들과 똑같은 기본 룩이 나옵니다.',
      '컴포넌트를 하나씩 요청하세요. 페이지 전체를 요청하면 어차피 쪼개야 할 파일 하나가 돌아옵니다.',
    ],
    prompt: {
      title: '내 토큰 위에 올리는 컴포넌트',
      role: 'Tailwind로 React 컴포넌트 하나만 만드세요. 컴포넌트 라이브러리는 쓰지 마세요.',
      context:
        '컴포넌트: [하는 일]. 토큰: 배경 [hex], 텍스트 [hex], 강조 [hex], 라운드 [px], 폰트 [이름]. 필요한 상태: 기본, hover, focus visible, disabled, 로딩, 비어 있음',
      format:
        '파일 하나, TypeScript, props에 타입과 설명을 붙이세요. hex를 인라인으로 박지 말고 토큰을 쓰세요. 빈 상태도 포함하세요.',
    },
  },
  'claude-code': {
    tagline: '터미널에서 일하는 에이전트',
    description:
      '터미널에서 돌아가며 저장소를 직접 다룹니다. 파일을 읽고, 테스트를 돌리고, 커밋까지 합니다. 수정과 검증을 여러 번 반복해야 하는 작업을 염두에 두고 만들어졌습니다.',
    strengths: [
      '테스트를 통과시켜야 하는 다단계 작업',
      '처음 보는 저장소에서 작업하기',
      '작업의 일부로 커밋 메시지까지 쓰기',
    ],
    tips: [
      '저장소 루트에 프로젝트 지침 파일을 두세요. 한 번 적어둔 컨벤션이 매 세션 반복하는 설명보다 낫습니다.',
      '코드가 깨졌다고 말해주는 대신 직접 테스트를 돌리게 하세요. 스스로 모은 증거를 훨씬 잘 활용합니다.',
    ],
    prompt: {
      title: '검증 루프가 붙은 작업',
      role: '당신은 이 저장소에서 작업하며 자기 작업을 스스로 검증합니다.',
      context:
        '작업: [작업 내용]. 시작 전에 [파일]과 테스트 셋업을 읽으세요. 변경할 때마다 테스트를 돌리세요. 테스트가 깨지면 테스트가 아니라 원인을 고치세요',
      format: '한 커밋에 하나의 관심사로 작게 나누세요. 기존 코드 스타일을 따르고, 커밋 전에 diff를 보여주세요.',
    },
  },

  perplexity: {
    tagline: '출처를 붙여서 답하는 검색',
    description:
      '실시간 웹 결과에서 답을 만들고 각 문장 아래에 출처를 보여줍니다. 사실 확인 질문에서 검색하고 읽고 요약하던 과정을 대체합니다.',
    strengths: [
      '출처가 붙은 최신 정보',
      '여러 자료가 실제로 무슨 말을 하는지 비교하기',
      '질문을 다시 설명하지 않고 이어서 물어보기',
    ],
    tips: [
      '질문 안에 기간과 자료 유형을 못 박으세요. 최근 6개월, 1차 자료만처럼요.',
      '답을 쓰기 전에 출처 하나는 직접 눌러보세요. 요약은 출발점이지 인용의 근거가 아닙니다.',
    ],
    prompt: {
      title: '출처가 붙은 비교',
      role: '당신은 이견을 덮지 않고 그대로 보고하는 리서처입니다.',
      context:
        '[A]와 [B]를 [기준]으로 비교하세요. 최근 [n]개월 안의 자료를 쓰세요. 자료가 엇갈리면 양쪽 입장을 모두 보이고 어느 쪽이 더 근거가 탄탄한지 말하세요',
      format: '비교 표를 먼저 주고, 그다음 자료가 충돌하는 지점을 짧은 문단으로. 모든 행에 출처를 다세요.',
    },
  },
  'notion-ai': {
    tagline: '내 워크스페이스에서 길어 올리는 답',
    description:
      '페이지 안에서 글을 쓰고 요약하며, 검색은 워크스페이스와 연결된 앱까지 훑습니다. 워크스페이스가 이미 잘 정리되어 있느냐에 따라 체감 가치가 갈립니다.',
    strengths: [
      '회의록을 결정 사항과 담당자로 바꾸기',
      '이름이 기억 안 나는 페이지 찾아내기',
      '페이지 내용으로 데이터베이스 속성 채우기',
    ],
    tips: [
      '워크스페이스 전체가 아니라 특정 페이지나 데이터베이스를 지목하세요. 범위를 좁힐수록 답이 눈에 띄게 좋아집니다.',
      '요약이 아니라 결정과 담당자를 요구하세요. 회의 요약은 모든 걸 남기고 아무것도 정하지 않는 쪽으로 흐릅니다.',
    ],
    prompt: {
      title: '회의록을 의사결정 로그로',
      role: '당신은 다음 주에 이 회의록을 근거로 실제로 움직여야 하는 사람입니다.',
      context:
        '이 페이지의 노트에서 결정된 것과 누군가 하기로 약속한 것만 뽑으세요. 논의는 됐지만 정해지지 않은 건 별도의 미결 목록으로 빼세요',
      format:
        '결정, 담당자, 기한으로 된 표. 그 아래 미결 질문 목록. 담당자가 없는 항목은 표시해두세요.',
    },
  },
  make: {
    tagline: '캔버스에서 눈으로 보는 자동화',
    description:
      '워크플로를 시각적 시나리오로 만듭니다. 분기, 에러 핸들러, 단계별 데이터 확인이 가능합니다. 길고 복잡한 자동화는 목록형 도구보다 디버깅이 훨씬 수월합니다.',
    strengths: [
      '분기 로직이 들어간 다단계 흐름',
      '각 단계에서 데이터를 열어보기',
      '포맷이 다른 두 앱 사이에서 데이터 모양 바꾸기',
    ],
    tips: [
      '실제 트리거를 켜기 전에 테스트 레코드 세 건으로 먼저 돌려보세요. 라이브 데이터를 이미 태운 시나리오를 고치는 건 훨씬 느립니다.',
      '외부 서비스를 호출하는 단계마다 에러 핸들러를 붙이세요. 자동화의 조용한 실패는 몇 주 뒤에 발견됩니다.',
    ],
    prompt: {
      title: '만들기 전에 시나리오 명세부터',
      role: '당신은 다른 사람이 구현할 명세를 쓰는 시스템 분석가입니다.',
      context:
        '자동화하고 싶은 것: [평범한 말로 설명]. 쓸 수 있는 앱: [목록]. 애매한 부분은 명세를 쓰기 전에 저에게 먼저 물어보세요',
      format:
        '트리거를 먼저, 그다음 앱과 액션과 매핑할 필드를 담은 번호 목록. 마지막에 실패 케이스와 각각의 처리 방식을 적으세요.',
    },
  },
  zapier: {
    tagline: '가장 많은 앱을 연결하는 선택지',
    description:
      '연동하는 서비스 수가 가장 많아, 스택에 특이한 도구가 끼어 있을 때 사실상 답이 됩니다. 단순 트리거는 금방 붙지만 복잡한 로직으로 갈수록 비용이 올라갑니다.',
    strengths: [
      '다른 데서 지원하지 않는 앱 연결하기',
      '이럴 때 저렇게 식의 단순 자동화',
      '당일에 뭐라도 굴러가게 만들기',
    ],
    tips: [
      '만들기 전에 이 zap이 월 몇 태스크를 먹을지 세어보세요. 태스크 과금은 수다스러운 트리거에 가혹합니다.',
      '필터를 앞쪽에 두세요. 세 단계 뒤에 놓인 필터는 이미 그 태스크를 다 써버린 뒤입니다.',
    ],
    prompt: {
      title: '비용이 새지 않는 zap 설계',
      role: '당신은 단계 수가 아니라 소모되는 태스크 수를 최소화하도록 설계합니다.',
      context:
        '목표: [일어나야 할 일]. 트리거 앱: [앱]. 액션 앱: [앱들]. 예상 볼륨: 주당 [n]건. 버릴 레코드에 돈을 쓰지 않으려면 어디서 필터링해야 하는지 알려주세요',
      format:
        '트리거, 필터 조건, 그다음 액션을 순서대로. 예상 월 태스크 수와 더 싼 대안 하나를 함께 적으세요.',
    },
  },
  n8n: {
    tagline: '직접 호스팅하는 워크플로 자동화',
    description:
      '페어 코드 라이선스로 자체 인프라에서 돌아가고, 시각 노드로 부족한 부분은 자바스크립트로 내려갈 수 있습니다. 데이터를 외부에 넘기지 않고 자동화하려는 개발자에게 맞습니다.',
    strengths: [
      '워크플로 전체를 사내망 안에서 돌리기',
      '노드로 안 되는 한 단계만 코드로 처리하기',
      '자체 호스팅 이후에는 태스크당 과금 없음',
    ],
    tips: [
      '자격 증명은 코드 노드가 아니라 credential 저장소에 두세요. 워크플로 JSON은 생각보다 자주 내보내지고 공유됩니다.',
      '워크플로를 JSON으로 내보내 git에 버전 관리하세요. 내장 히스토리는 코드 리뷰를 대신하지 못합니다.',
    ],
    prompt: {
      title: '워크플로 전체가 아니라 코드 노드만',
      role: '당신은 n8n 워크플로의 함수 노드 하나를 작성합니다.',
      context:
        '입력 아이템은 이렇게 생겼습니다: [샘플 아이템 하나 붙여넣기]. 출력은 이 모양이어야 합니다: [목표 형태 붙여넣기]. [필드]가 없을 때는 예외를 던지지 말고 [처리 방식]으로 넘기세요',
      format:
        '모든 아이템에 한 번 실행되는 Code 노드용 자바스크립트. n8n 아이템 배열 형태로 반환하세요. 자명하지 않은 부분에는 주석을 다세요.',
    },
  },
  grok: {
    tagline: '방금 벌어진 일에 빠르게 반응하는 모델',
    description: 'xAI가 X의 실시간 피드에 직접 연결해두어서, 몇 달 전이 아니라 몇 시간 전 사건에 답합니다. 추론 성능도 경쟁력 있고 말투는 다른 어시스턴트보다 덜 조심스럽습니다.',
    strengths: ['아직 진행 중인 사건 따라잡기', '지금 커뮤니티가 무슨 말을 하는지 요약하기', '군더더기 없이 단정적으로 답하기'],
    tips: ['질문에 시간 범위를 못 박으세요. 안 그러면 2023년 글과 오늘 아침 글을 아무렇지 않게 섞습니다.', '올라온 말과 확인된 사실을 나눠서 답하게 하세요. 실시간 피드는 주장의 출처이지 사실의 출처가 아닙니다.'],
    prompt: { title: '진행 중인 사건 정리하기', role: '당신은 확인된 보도와 미확인 소문을 갈라내는 통신사 데스크입니다.', context: '주제: [주제]. 최근 [n]시간만 다루세요. 기성 매체가 보도한 것과 확인 없이 도는 이야기를 나눠서 정리하세요.', format: '확인됨과 미확인 두 구획으로. 각 항목에 출처와 시각을 적고, 양쪽이 일치하는 지점은 따로 표시하세요.' },
  },
  qwen: {
    tagline: '알리바바가 푼 넓은 오픈 웨이트 계열',
    description: '아주 다양한 크기의 오픈 웨이트를 공개하고 호스팅 챗도 함께 제공합니다. 영어가 아닌 언어에서 성능이 잘 유지되는 편이라 한중일 작업에 강점이 있습니다.',
    strengths: ['영어뿐 아니라 한국어, 일본어, 중국어까지 고르게 다루기', '보유한 하드웨어에 맞는 크기 고르기', '체급 대비 준수한 코딩과 구조화 출력'],
    tips: ['원하는 답변 언어로 프롬프트를 쓰세요. 서구권 최상위 모델보다 교차 언어 프롬프팅의 손해가 큽니다.', '중간 크기부터 시작하고, 평가 세트가 실제로 실패할 때만 위로 올리세요.'],
    prompt: { title: '어조를 유지하는 번역', role: '당신은 뜻만이 아니라 원문의 어조까지 옮기는 번역가입니다.', context: '아래 텍스트를 [원어]에서 [목표어]로 옮기세요. 격식 수준, 문장 호흡, 그리고 목표어 독자가 이미 쓰고 있는 기술 용어는 그대로 두세요.\n\n텍스트: [붙여넣기]', format: '번역문을 먼저. 그다음 번역하지 않고 남긴 용어와 그 이유를 짧게 목록으로.' },
  },
  kimi: {
    tagline: '긴 입력과 에이전트형 도구 호출',
    description: 'Moonshot이 아주 긴 컨텍스트와 도구 호출을 중심으로 만들었고, 큰 모델은 오픈 웨이트로도 공개했습니다. 문서 여러 개를 한 번에 물고 갑니다.',
    strengths: ['문서 폴더 하나를 한 대화에서 읽기', '목표를 잃지 않고 도구 호출 이어가기', '긴 리서치 문서 작성'],
    tips: ['붙여넣은 자료의 목차를 먼저 주세요. 긴 컨텍스트는 자료의 모양을 알 때 더 잘 작동합니다.', '문서명과 쪽수로 인용하게 하세요. 입력이 길수록 어느 자료가 무슨 말을 했는지 놓치기 쉽습니다.'],
    prompt: { title: '여러 문서를 가로질러 종합하기', role: '당신은 두 출처를 하나의 주장으로 뭉개지 않는 리서치 분석가입니다.', context: '이름표가 붙은 문서들이 이어집니다. 이 질문에 문서만으로 답하세요: [질문]. 두 문서가 엇갈리면 합치지 말고 엇갈린다고 쓰세요.\n\n[이름표와 함께 문서 붙여넣기]', format: '산문으로 답하되 사실 문장 끝마다 대괄호로 문서명을 다세요. 답하지 못한 부분은 마지막에 따로 적으세요.' },
  },
  'microsoft-copilot': {
    tagline: '오피스 안에 들어와 있는 AI',
    description: 'Word, Excel, Outlook, Teams 안에서 동작하며 계정이 이미 볼 수 있는 파일과 메시지에 접근합니다. 모델 성능보다 내 업무와의 거리가 가깝다는 점이 핵심입니다.',
    strengths: ['테넌트에 이미 있는 문서를 근거로 초안 쓰기', '엑셀에서 수식을 만들고 그 자리에서 설명하기', '놓친 Teams 스레드 따라잡기'],
    tips: ['파일을 정확한 이름과 위치로 지목하세요. 테넌트가 크면 모호한 지칭이 엉뚱한 문서를 꺼냅니다.', '엑셀에서는 계산보다 데이터 모양을 먼저 설명하세요. 병합된 헤더 행의 의도까지는 알지 못합니다.'],
    prompt: { title: '스프레드시트를 의사결정으로 바꾸기', role: '당신은 파일을 열어보지 않을 사람을 위해 쓰는 분석가입니다.', context: '[파일]의 데이터에서 [기간 A]와 [기간 B] 사이에 가장 중요한 변화 세 가지를 찾으세요. [기준값] 미만으로 움직인 항목은 무시하세요.', format: '세 줄 요약. 각 줄에 수치, 방향, 원인 추정 한 문장. 마지막에 다음에 확인할 것 한 줄.' },
  },
  cohere: {
    tagline: '채팅이 아니라 검색 증강을 위해 만든 모델',
    description: '기업용 RAG에 초점을 맞춰 생성 모델과 함께 임베딩, 리랭크 모델을 제공합니다. 프라이빗 클라우드 배포가 부차적 옵션이 아니라 기본 선택지입니다.',
    strengths: ['내 문서로 근거를 대며 답하기', '모델에 넘기기 전에 검색 결과 재정렬하기', '사내망이나 프라이빗 환경에서 돌리기'],
    tips: ['벡터 검색과 모델 사이에 리랭크를 넣으세요. 생성 모델을 바꾸는 것보다 검색 품질 문제를 더 많이 해결합니다.', '문서는 프롬프트에 붙여넣지 말고 documents 파라미터로 넘기세요. 인용 기능이 여기에 의존합니다.'],
    prompt: { title: '모른다고 답할 수 있는 근거 기반 응답', role: '당신은 제공된 문서만으로 답합니다. 문서에 없으면 없다고 말해도 됩니다.', context: '질문: [질문]. 첨부 문서만 쓰세요. 일반 지식으로 빈틈을 메우지 말고, 빈틈을 두루뭉술한 답으로 덮지도 마세요.', format: '주장마다 인용을 답니다. 일부만 답할 수 있으면, 답하지 못한 부분을 먼저 밝히고 나머지를 주세요.' },
  },
  nova: {
    tagline: 'AWS Bedrock 안의 자사 모델',
    description: '경량부터 멀티모달까지 여러 등급이 있고 Bedrock 위 경쟁 모델보다 낮은 단가로 책정되어 있습니다. 데이터와 청구가 이미 AWS에 있다면 현실적인 기본값입니다.',
    strengths: ['기존 AWS 계정과 VPC 안에 머무르기', '작은 등급으로 대량 추론을 싸게 돌리기', '문서와 이미지 이해를 하나의 API로'],
    tips: ['가장 큰 등급을 기본값으로 두지 말고 작업에 맞춰 고르세요. 등급 간 단가 차이가 대량 처리에서 유의미합니다.', '필터 프롬프트를 직접 쓰기보다 Bedrock 가드레일을 쓰세요. 프롬프트 수준 필터는 우회하기 쉽습니다.'],
    prompt: { title: '스캔 문서에서 필드 뽑기', role: '당신은 문서 처리기입니다. 없음은 유효한 답이고 지어내기는 아닙니다.', context: '첨부 문서를 읽고 다음을 추출하세요: [필드 목록]. 판독이 안 되면 unreadable, 항목 자체가 없으면 null을 반환하세요.', format: 'JSON 객체 하나. 값마다 0에서 1 사이 confidence를 붙이세요. 산문 금지.' },
  },
  glm: {
    tagline: '에이전트 작업에 맞춰 조율된 오픈 웨이트',
    description: 'Zhipu가 오픈 웨이트로 공개하며 도구 호출과 코딩에 초점을 두어 자체 호스팅 에이전트의 백엔드로 자주 쓰입니다. 호스팅 API 단가도 공격적입니다.',
    strengths: ['자체 호스팅 에이전트 루프에서 도구 호출하기', '낮은 토큰 단가로 코딩 작업 돌리기', '자기 GPU에 가중치 올려서 쓰기'],
    tips: ['도구 정의를 짧고 명확하게 유지하세요. 타이트한 스키마는 잘 따르지만 헐거운 스키마에서는 즉흥적으로 굽니다.', '프롬프트에 단계 예산을 명시해 에이전트 루프를 끊으세요. 오픈 웨이트 에이전트는 스스로 멈추는 일이 드뭅니다.'],
    prompt: { title: '예산이 정해진 에이전트 루프', role: '당신은 도구 호출 [n]회라는 확정된 예산을 가진 에이전트입니다.', context: '목표: [목표]. 쓸 수 있는 도구: [목록]. 먼저 계획하고 그다음 실행하세요. 예산을 다 쓰고도 못 끝냈으면 계속하지 말고 멈춰서 남은 것을 보고하세요.', format: '번호 매긴 계획, 그다음 호출 내역, 그다음 최종 답. 마지막에 남은 작업 구획을 두고 끝냈으면 비워두세요.' },
  },
  hyperclova: {
    tagline: '한국어를 먼저 놓고 학습한 모델',
    description: '네이버가 한국어 비중이 큰 말뭉치로 학습해서, 한국어를 부차적 언어로 다루는 모델들보다 존대법과 국내 맥락을 잘 잡습니다.',
    strengths: ['어색하지 않게 읽히는 존댓말과 어투', '해외 모델이 놓치는 국내 맥락', '국내 데이터 소재 요건에 맞춘 배포 선택지'],
    tips: ['해요체인지 합니다체인지 명시하세요. 안 정해주면 한 문서 안에서 어투가 오갑니다.', '원하는 형식의 국내 예시를 하나 주세요. 한국 문서 양식을 영어로 설명하면 한국어 단어로 된 영어 문서가 나옵니다.'],
    prompt: { title: '어투를 고정한 비즈니스 문서', role: '당신은 첫 줄부터 마지막 줄까지 하나의 어투를 유지하는 한국어 비즈니스 문서 작성자입니다.', context: '목적: [목적]. 독자: [독자와 직급]. 어투: [합니다체 또는 해요체]. [n]자 이내로 쓰고 중간에 어투를 바꾸지 마세요.', format: '제목 한 줄, 본문, 마무리 한 줄. 이모지와 느낌표는 쓰지 마세요.' },
  },
  exaone: {
    tagline: '연구소가 공개한 한국어 오픈 웨이트',
    description: 'LG AI연구원이 연구용과 일부 상업 조건으로 가중치를 공개했고, 한국어와 기술 도메인 커버리지가 좋습니다. 직접 호스팅할 수 있는 한국어 모델이 필요할 때 쓸 만합니다.',
    strengths: ['자체 하드웨어에서 한국어 작업 돌리기', '기술과 과학 도메인 텍스트', '한국어 데이터로 파인튜닝할 베이스'],
    tips: ['배포하기 전에 사용하려는 버전의 라이선스 조건을 확인하세요. 버전마다 상업적으로 중요한 차이가 있습니다.', '좁은 한국어 도메인이라면 프롬프팅보다 파인튜닝하세요. 호스팅 가능한 한국어 모델의 값어치가 여기서 나옵니다.'],
    prompt: { title: '원문에서 도메인 용어집 만들기', role: '당신은 사전적 정의가 아니라 이 조직이 실제로 쓰는 방식으로 용어를 정의합니다.', context: '아래 문서들에서 도메인 전용 용어를 전부 뽑고, 문맥에서 쓰인 방식대로 정의하세요. 문서마다 다르게 쓰이는 용어는 표시하세요.\n\n[붙여넣기]', format: '표: 용어, 정의, 출처 문서, 일관 여부. 처음 등장한 순서로 정렬하세요.' },
  },
  poe: {
    tagline: '구독 하나로 여러 모델을',
    description: '주요 모델 대부분을 한 계정 뒤에 모아두고 그 위에 간단한 봇을 만들 수 있습니다. 여러 모델의 답을 나란히 비교하는 가장 싼 방법입니다.',
    strengths: ['같은 프롬프트를 여러 모델에 돌려 비교하기', '구독을 여러 개 하지 않기', '자주 쓰는 프롬프트를 봇으로 저장하기'],
    tips: ['반복 작업에 모델을 정하기 전에 세 개쯤 돌려보세요. 이길 거라 생각한 모델이 이기는 경우가 의외로 적습니다.', '프롬프트가 더 안 바뀔 때 봇으로 만드세요. 안정된 프롬프트를 매번 다시 치는 데서 낭비가 생깁니다.'],
    prompt: { title: '모델별 프롬프트 벤치마킹', role: '당신은 결과물을 만드는 쪽이 아니라 평가하는 쪽입니다.', context: '여러 모델에 이 프롬프트를 돌렸습니다: [프롬프트 붙여넣기]. 각 모델의 출력입니다: [이름표와 함께 붙여넣기]. 다음 기준으로 판단하세요: [기준].', format: '기준별 5점 만점 표. 그다음 한 문단으로 승자와 이긴 단 하나의 이유.' },
  },
  openrouter: {
    tagline: 'API 키 하나로 모든 모델',
    description: 'OpenAI 호환 요청을 수백 개 모델로 라우팅하고, 한 제공자가 죽으면 자동으로 다음으로 넘깁니다. 애플리케이션 코드에서 벤더 종속을 걷어냅니다.',
    strengths: ['코드를 건드리지 않고 모델 바꾸기', '제공자 장애 시 자동 폴백', '가격과 지연을 한 자리에서 비교하기'],
    tips: ['자동 라우팅에 맡기지 말고 폴백 목록을 명시하세요. 어떤 모델이 사용자에게 답했는지는 알고 있어야 합니다.', '요청마다 실제로 응답한 모델명을 로그에 남기세요. 없으면 품질 회귀를 디버깅할 수 없습니다.'],
    prompt: { title: '모델에 무관한 시스템 프롬프트', role: '어떤 모델이 실행하든 출력 계약을 그대로 지킵니다.', context: '작업: [작업]. 특정 제공자 전용 기능에 의존하지 마세요. 계약을 만족시킬 수 없으면 부분 답변 대신 오류 형태를 반환하세요.', format: '이 스키마에 맞는 JSON: [스키마]. 실패 시 {"error": "이유"}. JSON 바깥에는 어떤 문장도 쓰지 마세요.' },
  },
  gemma: {
    tagline: '로컬에서 돌리는 구글의 작은 모델',
    description: '구글의 오픈 웨이트 계열로, 작은 변형은 노트북이나 휴대폰에서도 돕니다. 성능을 내주고 프라이버시와 한계 비용 0을 가져오는 거래입니다.',
    strengths: ['평범한 하드웨어에서 완전히 오프라인으로 돌리기', '대량 분류와 추출', '좁은 파인튜닝의 베이스'],
    tips: ['작은 모델에 추론과 형식 맞추기를 동시에 시키지 마세요. 두 번의 호출로 나누면 둘 다 좋아집니다.', '프롬프트에 예시를 두세 개 넣으세요. 작은 모델에는 긴 지시보다 few-shot 예시가 더 큰 이득입니다.'],
    prompt: { title: 'few-shot 분류', role: '당신은 텍스트에 라벨을 붙입니다. 예시의 패턴을 그대로 복사합니다.', context: '라벨: [목록]. 예시:\n입력: [예시] -> 라벨: [라벨]\n입력: [예시] -> 라벨: [라벨]\n\n이제 이 입력에 라벨을 붙이세요: [입력]', format: '라벨만. 한 단어. 문장부호도 설명도 붙이지 마세요.' },
  },
  imagen: {
    tagline: '구글의 실사 지향 이미지 모델',
    description: '사진적 사실감 쪽으로 기울어 있고 짧은 글자를 이미지 안에 안정적으로 그립니다. Gemini 앱과 Vertex AI 양쪽에서 쓸 수 있습니다.',
    strengths: ['사진 같은 사실감과 자연스러운 조명', '이미지 안의 짧은 텍스트', 'Vertex AI를 통한 프로덕션 접근'],
    tips: ['피사체보다 빛을 먼저 묘사하세요. 분위기 형용사보다 조명 언어에 훨씬 민감하게 반응합니다.', '화면비와 피사체 위치를 프롬프트에 넣으세요. 나중에 잘라내면 지불한 해상도를 버리게 됩니다.'],
    prompt: { title: '에디토리얼 사진', role: 'an editorial photograph of [피사체] for a magazine feature', context: 'shot on a 85mm lens at eye level, soft overcast daylight from the left, subject slightly off centre with negative space on the right for a headline, muted natural colours', format: '3:2 landscape, photographic, no text, no logo' },
  },
  'adobe-firefly': {
    tagline: '클라이언트 작업에 넣을 수 있는 생성물',
    description: '라이선스가 확보된 소재로 학습했고 기업 고객에게 면책 조건을 제공해서 에이전시들이 씁니다. 포토샵의 생성형 채우기도 이 모델이 돌립니다.',
    strengths: ['출처가 중요한 상업 작업', '포토샵 안에서의 생성형 채우기와 확장', '스타일 프리셋으로 브랜드 팔레트 맞추기'],
    tips: ['독립 생성기보다 포토샵 안에서 쓰세요. 실제 레이어 위의 채우기와 확장이 경쟁 우위 지점입니다.', '브랜드 스타일 프리셋을 한 번 저장해두고 재사용하세요. 매번 문장으로 스타일을 다시 쓰면 캠페인 전체가 흔들립니다.'],
    prompt: { title: '생성형 채우기 브리프', role: 'extend this image to the left while keeping the existing scene believable', context: 'Continue the [표면] and the [배경 요소] at the same scale and perspective. Match the existing grain and colour temperature. Add nothing new that draws the eye', format: 'Seamless extension only. No new subjects, no change to the existing pixels.' },
  },
  leonardo: {
    tagline: '재사용 가능한 모델로 뽑는 게임과 제품 아트',
    description: '생성과 캔버스 편집을 묶어두고, 내 레퍼런스 세트로 작은 모델을 학습시킬 수 있습니다. 하나의 스타일로 에셋을 많이 만들어야 하는 팀에 맞습니다.',
    strengths: ['하나의 스타일로 에셋 대량 생산', '내 레퍼런스로 커스텀 모델 학습', '게임 에셋, 아이콘, 아이템 세트'],
    tips: ['큰 세트를 뽑기 전에 깔끔한 레퍼런스 20에서 40장으로 모델을 학습시키세요. 프롬프트만으로는 200장의 스타일을 유지할 수 없습니다.', '합성할 에셋이면 투명 배경으로 생성하세요. 나중에 따는 게 더 오래 걸립니다.'],
    prompt: { title: '한 스타일로 묶인 아이템 세트', role: 'game item icon of [아이템], painted in a consistent hand drawn style', context: 'centred on a transparent background, three quarter top down view, warm rim light from upper left, saturated but not neon, matching the reference set exactly in stroke weight and shading', format: '1:1, transparent background, no shadow baked in, no text' },
  },
  recraft: {
    tagline: '진짜 벡터를 뱉는 유일한 선택지',
    description: '래스터를 트레이싱하는 게 아니라 실제 SVG를 생성하고, 브랜드 스타일을 세트 전체에 고정할 수 있습니다. 아이콘과 로고 작업의 현실적인 답입니다.',
    strengths: ['프롬프트에서 바로 편집 가능한 SVG', '시각적으로 일관된 아이콘 세트', '여러 이미지에 브랜드 스타일 고정'],
    tips: ['벡터 출력을 명시하고 형태 수를 낮게 유지하세요. 복잡한 프롬프트는 쓸 수 없는 패스 수백 개짜리 SVG를 만듭니다.', '레퍼런스 몇 장으로 스타일을 한 번 정의하고 재사용하세요. 아이콘 세트가 흐트러지지 않게 잡아주는 건 이것뿐입니다.'],
    prompt: { title: '하나의 시각 언어로 된 아이콘 세트', role: 'a set of line icons for [제품 영역]', context: 'Icons needed: [목록]. Uniform 2px stroke, rounded caps, no fill, drawn on a 24px grid with 2px padding, geometric and unambiguous at 16px', format: 'SVG, one icon per output, 24x24 viewBox, single colour using currentColor' },
  },
  krea: {
    tagline: '피드백 루프를 닫아버린 생성 도구',
    description: '드래그하는 동안 실시간으로 렌더링해서, 프롬프트를 고쳐 쓰는 대신 스케치로 구도를 잡습니다. 업스케일과 보정도 같은 캔버스 안에 있습니다.',
    strengths: ['글이 아니라 스케치로 구도 잡기', '같은 자리에서 업스케일과 보정까지', '뭘 원하는지 아직 모를 때 빠르게 탐색하기'],
    tips: ['구도는 대충 스케치하고 스타일만 프롬프트에 맡기세요. 구도를 말로 설명하려는 게 여기서는 느린 길입니다.', '저해상도 초안을 다시 생성하지 말고 enhance를 쓰세요. 이미 마음에 든 구도를 지킬 수 있습니다.'],
    prompt: { title: '스케치를 따르는 장면', role: 'a [스타일] illustration matching the layout of my sketch', context: 'The rough shapes are: [각 덩어리가 무엇인지 설명]. Keep their positions and relative sizes. Apply [스타일 묘사] to the rendering only, not to the arrangement', format: 'Follow the sketch layout exactly. 16:9. No added subjects.' },
  },
  comfyui: {
    tagline: '배선도로 다루는 이미지 생성',
    description: '디퓨전 파이프라인을 직접 배선하는 노드 그래프로 노출합니다. 여러 단계를 정확히 재현 가능하게 만드는 유일한 방법이고, 학습 곡선은 가파르지만 한 번이면 됩니다.',
    strengths: ['파일로 공유 가능한 재현 가능 파이프라인', 'ControlNet, LoRA, 업스케일, 인페인팅을 한 번에 엮기', '완전 오프라인 실행'],
    tips: ['그래프를 한 번 만들고 저장하세요. ComfyUI의 핵심은 워크플로가 남에게 건넬 수 있는 파일이 된다는 점입니다.', '만드는 동안 각 단계 뒤에 프리뷰 노드를 두세요. 최종 이미지만 보고 노드 10개짜리 그래프를 디버깅하는 건 추측입니다.'],
    prompt: { title: '배선하기 전에 그래프부터 서술하기', role: '당신은 배선할 사람에게 ComfyUI 워크플로를 설명하고 있습니다.', context: '목표: [파이프라인이 만들어야 할 결과]. 보유: [체크포인트, LoRA, ControlNet 모델]. 제약: [VRAM 한도].', format: '실행 순서대로 노드, 각각의 주요 파라미터와 이전 노드에서 받는 값. 선택적인 노드는 표시하세요.' },
  },
  'canva-magic': {
    tagline: '디자이너가 아닌 사람을 위한 디자인 보조',
    description: '생성, 배경 제거, 글쓰기, 슬라이드 제작을 대부분의 팀이 이미 쓰는 템플릿 에디터 안에 묶었습니다. 완성도보다 완결에 최적화되어 있습니다.',
    strengths: ['거친 개요를 발표 가능한 덱으로 바꾸기', '하나의 디자인을 모든 소셜 규격으로 리사이즈', '디자이너 없이도 팀의 브랜드 유지'],
    tips: ['브랜드 키트 색상과 폰트를 먼저 설정하세요. 생성된 모든 에셋이 이를 상속받고, 그게 가치의 대부분입니다.', '구조를 생성하고 스톡 이미지는 갈아치우세요. 레이아웃은 좋지만 기본 이미지는 티가 납니다.'],
    prompt: { title: '디자인 전에 덱 개요부터', role: '당신은 덱을 꾸미는 게 아니라 구조를 잡습니다.', context: '주제: [주제]. 청중: [청중]. 발표 시간: [n]분. 슬라이드 하나에 아이디어 하나. 청중이 이미 아는 것은 잘라내세요.', format: '슬라이드마다: 8단어 이내 헤드라인, 뒷받침 세 줄, 어떤 시각물이 들어가야 하는지 메모. 번호를 매기세요.' },
  },
  photoroom: {
    tagline: '스튜디오 없이 찍는 제품 사진',
    description: '휴대폰 사진에서 제품을 따내고 조명과 그림자를 맞춘 생성 배경에 얹습니다. 이커머스 상세페이지를 정조준한 도구입니다.',
    strengths: ['머리카락과 투명한 가장자리까지 깔끔한 누끼', '그림자가 자연스러운 생성 배경', '카탈로그 전체 일괄 처리'],
    tips: ['균일한 빛의 무지 배경에서 찍으세요. 앱의 어떤 보정 옵션보다 원본 사진이 좋은 게 낫습니다.', '카탈로그 전체에 배경 템플릿 하나를 유지하세요. 배경이 섞이면 세 개 매장에서 긁어모은 쇼핑몰처럼 보입니다.'],
    prompt: { title: '카탈로그 배경 브리프', role: 'a product listing photograph of [제품]', context: 'placed on [표면] against a plain [색상] backdrop, soft diffused light from above and slightly left, a short contact shadow directly under the product, nothing else in frame', format: '1:1, product centred with 15 percent margin on all sides, no props, no text' },
  },
  magnific: {
    tagline: '없던 디테일을 만들어내는 업스케일러',
    description: '이미지를 키우면서 애초에 찍히지 않은 디테일을 지어냅니다. 결과가 인상적인 만큼 가끔 헛것을 그리므로 creativity 슬라이더를 존중해야 합니다.',
    strengths: ['인쇄용으로 저해상도 이미지 살리기', 'AI 생성 아트에 질감과 미세 디테일 얹기', '기존 이미지 재조명'],
    tips: ['얼굴이나 제품처럼 실재하는 것에는 creativity를 낮추세요. 높은 값은 기록이 아니라 일러스트를 위한 것입니다.', '재질을 설명하는 프롬프트를 주세요. 브러시드 스틸이라고 알려주면 일반적인 질감 대신 맞는 디테일을 만듭니다.'],
    prompt: { title: '재질을 알려주는 업스케일', role: 'upscale this image while respecting what the materials actually are', context: 'Subject is [피사체]. The surfaces are [재질 목록]. Preserve the existing composition, colour grade and facial features exactly. Add detail only where the original is soft', format: 'Creativity low, resemblance high. Do not change the subject, the framing or the lighting direction.' },
  },
  seedream: {
    tagline: '편집력과 비라틴 문자에 강한 모델',
    description: '바이트댄스의 모델로 중국어를 비롯한 비라틴 문자를 이미지 안에 잘 그리고, 편집 모드가 전체를 다시 그리지 않고 특정 부분만 바꿉니다.',
    strengths: ['이미지 안의 중국어 등 비라틴 문자', '나머지는 건드리지 않고 한 요소만 편집', '여러 장에 걸친 캐릭터 일관성'],
    tips: ['편집할 때는 바꿀 것만큼이나 바꾸지 말 것을 명시하세요. 언급되지 않은 영역이 흔들립니다.', '글자는 정확한 문자열과 문자 체계를 함께 주세요. 설명만 하면 그럴듯하지만 틀린 글자가 나옵니다.'],
    prompt: { title: '한 곳만 바꾸는 편집', role: 'edit this image with a single change', context: 'Change only [요소] to [바뀐 상태]. Leave the subject, the background, the lighting and the colour grade exactly as they are. Match the existing perspective and grain', format: 'One change only. No global restyling, no crop, no resolution change.' },
  },
  playground: {
    tagline: '슬라이드와 소셜용 그래픽',
    description: '순수 미술보다 그래픽 디자인 쪽으로 조율되어 있어서, 포스터와 썸네일, 소셜 카드가 이미 구성된 레이아웃으로 나옵니다.',
    strengths: ['쓸 만한 레이아웃의 소셜 카드와 썸네일', '한 디자인의 변형 일괄 생성', '세트의 시각적 일관성을 잡아주는 필터'],
    tips: ['레이아웃을 영역으로 설명하세요. 위에 무엇, 가운데 무엇, 아래 무엇. 여기서는 스타일 언어보다 레이아웃 언어가 잘 먹힙니다.', '하나를 다듬기보다 네 개를 뽑아 고르세요. 조종하는 것보다 고르는 게 빠릅니다.'],
    prompt: { title: '소셜 카드 레이아웃', role: 'a social media card for [주제]', context: 'Top third is empty for a headline. Centre holds [피사체] as a simple flat illustration. Bottom left has room for a small logo. Two colour palette of [색상] and [색상], generous whitespace', format: '16:9, flat vector, no text rendered in the image, no gradient' },
  },
  veo: {
    tagline: '소리까지 함께 나오는 영상',
    description: '대사, 앰비언스, 효과음을 화면과 함께 생성해서 무음 클립에 사운드를 얹는 단계가 사라집니다. 카메라 용어를 지시대로 따르는 정도도 좋은 편입니다.',
    strengths: ['소리가 맞춰진 상태로 나오는 클립', '촬영 용어를 명시하면 그대로 따르기', '긴 샷에서도 유지되는 물리적 일관성'],
    tips: ['사운드 디자인을 별도 문장으로 프롬프트에 쓰세요. 안 적으면 뻔한 앰비언스가 붙습니다.', '실제 촬영 용어를 쓰세요. 달리, 랙 포커스, 더치 앵글은 알아듣지만 시네마틱과 웅장한은 못 알아듣습니다.'],
    prompt: { title: '사운드 디자인이 붙은 샷', role: 'a single take from a short film about [소재]', context: 'Picture: [대상] [동작] in [장소], handheld at shoulder height, rack focus from foreground to subject at the halfway point. Sound: [앰비언스], [구체적인 현장음 하나], no music', format: '8 seconds, 16:9, natural colour grade, no dialogue, no on screen text' },
  },
  hailuo: {
    tagline: '싼값에 뽑는 인물 동작',
    description: 'MiniMax의 모델로 사람과 생물의 움직임을 상위권 모델보다 훨씬 싼값에 그럴듯하게 만들어냅니다. 같은 샷을 여러 번 돌려볼 수 있다는 게 실질적 장점입니다.',
    strengths: ['자연스러운 몸동작과 표정', '열 번 넘게 시도해도 부담 없는 가격', '원본 구도를 존중하는 이미지 투 비디오'],
    tips: ['피사체가 중요하면 항상 이미지에서 시작하세요. 텍스트 투 비디오는 누가 화면에 있을지에 대한 통제를 포기하는 것입니다.', '클립 하나에 동사 하나만 쓰세요. 두 동작을 한 프롬프트에 넣으면 둘 다 제대로 안 합니다.'],
    prompt: { title: '동작 하나, 클립 하나', role: 'animate this image into a single continuous shot', context: 'The subject performs exactly one action: [동작]. The camera holds still. The background stays exactly as it is in the source image', format: '6 seconds, no cuts, no camera movement, no new elements entering frame' },
  },
  wan: {
    tagline: '직접 돌리는 오픈 웨이트 영상 모델',
    description: '알리바바가 가중치를 공개해서 파이프라인 전체를 자기 GPU에서 돌릴 수 있고 클립당 비용이 없습니다. 품질은 호스팅 상위권에 못 미치지만 통제권은 완전합니다.',
    strengths: ['완전 오프라인 영상 생성', '하드웨어만 있으면 클립당 비용 0', '내 푸티지로 파인튜닝'],
    tips: ['해상도보다 VRAM 예산을 먼저 잡으세요. 생성 중에 메모리가 터지면 해상도를 낮추는 것보다 훨씬 큰 손해입니다.', '클립을 짧게 뽑아 이어붙이세요. 오픈 웨이트 영상 모델은 긴 단일 생성에서 일관성을 잃습니다.'],
    prompt: { title: '로컬 파이프라인용 샷', role: 'a short clip of [피사체] performing [동작]', context: 'Static camera, even lighting, plain background with nothing moving behind the subject. Keep the motion small and repetitive so it survives a short generation', format: '4 seconds, 480p for the draft pass, single take, no camera movement' },
  },
  seedance: {
    tagline: '여러 컷이 하나로 붙는 모델',
    description: '한 번의 지시로 여러 컷을 만들면서 피사체를 알아볼 수 있게 유지합니다. 흔치 않은 능력이라 단일 히어로 샷보다 짧은 내러티브 시퀀스에 맞습니다.',
    strengths: ['피사체가 유지되는 여러 컷', '지시한 카메라 언어 따르기', '한 번의 생성으로 짧은 내러티브'],
    tips: ['프롬프트에서 샷에 번호를 매기세요. 번호 없는 묘사는 하나의 뒤엉킨 테이크로 합쳐집니다.', '피사체를 모든 샷에서 똑같은 표현으로 쓰세요. 표현이 조금만 달라도 다른 인물로 읽힙니다.'],
    prompt: { title: '세 컷 시퀀스', role: 'a three shot sequence following [고정된 한 구절로 묘사한 피사체]', context: 'Shot 1, wide: [무슨 일이 벌어지는지]. Shot 2, medium: [무슨 일]. Shot 3, close: [무슨 일]. Same location, same time of day, same lighting throughout', format: '16:9, roughly 4 seconds per shot, hard cuts between shots, no text' },
  },
  vidu: {
    tagline: '여러 클립에 걸쳐 캐릭터를 붙잡는 모델',
    description: '피사체의 레퍼런스 이미지를 받아 생성 사이에서 정체성을 유지합니다. AI 영상에서 가장 어려운 문제인 샷마다 인물이 달라지는 현상을 정면으로 다룹니다.',
    strengths: ['시퀀스 전체에 걸친 캐릭터 유지', '애니메이션과 스타일화된 영상', '여러 레퍼런스를 한 장면에 합치기'],
    tips: ['같은 피사체를 다른 각도에서 찍은 레퍼런스 세 장을 주세요. 한 장이면 한 각도만 얻고 나머지는 추측이 됩니다.', '레퍼런스는 배경이 깔끔한 것으로 쓰세요. 배경에 있는 것들이 캐릭터에 흡수될 수 있습니다.'],
    prompt: { title: '레퍼런스 기반 장면', role: 'a scene using the attached references', context: 'Reference 1 is the character. Reference 2 is the setting. Place the character in the setting and have them [동작]. Preserve the character costume, hair and proportions exactly as in the reference', format: '5 seconds, 16:9, single take, character stays fully in frame throughout' },
  },
  hedra: {
    tagline: '오디오에 실제로 맞는 표정',
    description: '오디오 트랙으로 캐릭터의 표정과 입 모양을 구동해서, 인물 사진 한 장이 연기가 됩니다. 일반적인 아바타 도구보다 훨씬 살아 있게 보입니다.',
    strengths: ['실제 발화를 촘촘히 따라가는 립싱크', '오디오 톤을 따라가는 표정', '초상 사진 한 장을 말하는 캐릭터로'],
    tips: ['오디오를 먼저 깨끗하게 녹음하세요. 연기가 오디오로 구동되기 때문에 잡음이 이상한 표정으로 변환됩니다.', '입을 다문 정면 무표정 사진을 쓰세요. 웃고 있는 원본은 생성된 표정과 싸웁니다.'],
    prompt: { title: '영상이 아니라 오디오를 준비하기', role: '당신은 얼굴 연기를 구동할 대본을 씁니다.', context: '전할 내용: [내용]. 화자: [누구인지]. 자연스러운 쉼이 있는 구어체로 쓰고, 강세가 어디에 떨어지는지 표시해 전달에 결이 생기게 하세요.', format: '평문. 의도한 쉼마다 줄바꿈. 강조 단어는 대문자로. 보통 속도로 읽어 [n]초 이내.' },
  },
  heygen: {
    tagline: '발표자 영상과 그 번역판',
    description: '대본을 발표자 영상으로 만들고, 기존 영상을 화자 본인의 목소리와 맞춘 입 모양으로 다른 언어로 번역합니다.',
    strengths: ['대본을 발표자 영상으로 빠르게 바꾸기', '화자의 목소리를 유지한 채 영상 번역하기', '한 녹화본의 여러 현지화 버전 만들기'],
    tips: ['귀로 듣는 글로 쓰고 문장을 짧게 유지하세요. 아바타 전달은 긴 문어체 문장을 바로 드러냅니다.', '번역본은 게시 전에 원어민에게 확인받으세요. 입이 맞는다고 표현이 맞는 건 아닙니다.'],
    prompt: { title: '아바타 발표자용 대본', role: '당신은 발표자 한 명이 카메라를 보고 전달할 대본을 씁니다.', context: '주제: [주제]. 청중: [청중]. 길이: [n]초. 타이밍에 의존하는 농담 금지, 15단어 넘는 문장 금지, 괄호 삽입구 금지.', format: '한 줄에 한 문장인 평문 대본. 인사말 대신 요점으로 시작하고, 구체적인 행동 하나로 끝내세요.' },
  },
  synthesia: {
    tagline: '회사 규모의 교육 영상',
    description: '사내 교육과 컴플라이언스 영상을 위해 만들어졌습니다. 기본 아바타, 브랜드 템플릿, 그리고 재촬영 대신 대본을 고쳐 영상을 갱신하는 구조입니다.',
    strengths: ['텍스트만 고쳐서 영상 갱신하기', '같은 과정을 여러 언어로 만들기', '브랜드와 접근성 요건을 기본으로 충족'],
    tips: ['슬라이드에 대응하는 짧은 문단으로 대본을 쓰세요. 도구가 구조를 기준으로 나누니 구조를 먼저 만드세요.', '나중에 갱신될 문장은 한 줄에 따로 두세요. 한 줄 재생성은 싸고 한 장면 재생성은 그렇지 않습니다.'],
    prompt: { title: '교육 모듈 대본', role: '당신은 시청 후 퀴즈를 통과할 수 있는 컴플라이언스 교육을 씁니다.', context: '주제: [주제]. 학습자: [직무]. 길이: [n]분. 모든 문장이 실행 가능해야 합니다. 시간을 채우기 위한 내용은 잘라내세요.', format: '번호 매긴 장면. 장면마다 10단어 이내 화면 텍스트, 60단어 이내 음성 대본, 정답이 붙은 퀴즈 한 문제.' },
  },
  descript: {
    tagline: '자막을 고쳐 영상을 편집하기',
    description: '녹화본을 받아쓰고 단어를 지우면 영상이 잘립니다. 군더더기 제거, 스튜디오 사운드, 수정용 음성 복제가 내장되어 있습니다.',
    strengths: ['말하는 영상을 빠르게 잘라내기', '녹화본 전체의 군더더기 단어 한 번에 제거', '재녹음 없이 잘못 말한 문장 고치기'],
    tips: ['이름과 고유명사를 또박또박 읽은 테이크를 먼저 녹음하세요. 받아쓰기가 기준으로 삼을 것이 생깁니다.', '내용 편집보다 군더더기 제거를 먼저 하세요. 어차피 지울 부분을 기준으로 내용을 자르는 건 헛수고입니다.'],
    prompt: { title: '자막을 편집 목록으로 바꾸기', role: '당신은 화자의 표현을 고치는 게 아니라 컷 지점을 표시하는 편집자입니다.', context: '타임스탬프가 붙은 자막입니다: [붙여넣기]. 같은 말을 반복하거나, 주제에서 벗어나거나, 문장을 다시 시작하는 구간을 모두 표시하세요. 화자의 표현은 바꾸지 마세요.', format: '표: 시작, 끝, 사유, 유지 또는 삭제. 그다음 컷 이후 예상 러닝타임.' },
  },
  captions: {
    tagline: '휴대폰에서 끝내는 숏폼',
    description: '세로 영상의 잡일을 처리합니다. 자막 굽기, 시선 교정, 배경 제거, 프레이밍까지 데스크톱 편집기 없이 됩니다.',
    strengths: ['실제로 읽히는 스타일 자막', '대본을 읽을 때 시선 방향 교정', '휴대폰에서 완성된 세로 클립 뽑기'],
    tips: ['자막 스타일을 하나 정하고 유지하세요. 알아볼 수 있는 자막이 개별 영상 하나보다 채널에 도움이 됩니다.', '첫 줄은 자막이 화면에 뜬 상태를 전제로 쓰세요. 대부분의 시청자는 듣기 전에 읽습니다.'],
    prompt: { title: '훅부터 시작하는 대본', role: '당신은 처음 3초가 전부를 결정하는 세로 영상 대본을 씁니다.', context: '주제: [주제]. 길이: [n]초. 배경 설명이 아니라 가장 의외인 구체적 사실로 시작하세요. 도입부 금지, 구독 요청 금지.', format: '한 줄씩, 각 줄은 자막 한 장에 들어가도록 12단어 이내. 첫 줄에 HOOK 표시.' },
  },
  'opus-clip': {
    tagline: '긴 영상을 알아서 숏츠로',
    description: '긴 녹화본을 훑어 단독으로 성립할 만한 구간을 고르고, 세로로 다시 프레이밍하며 자막을 붙입니다. 클립마다 점수를 매겨줘서 추려내기 쉽습니다.',
    strengths: ['긴 녹화본에서 쓸 만한 순간 찾기', '화자를 중앙에 두고 세로로 재프레이밍', '고를 수 있는 후보를 한 번에 만들기'],
    tips: ['점수는 무시하고 각 클립의 첫 2초를 직접 보세요. 점수는 구조를 재지 도입부가 먹히는지는 재지 않습니다.', '주제 전환이 뚜렷한 녹화본을 넣으세요. 산만한 대화는 문장 중간에서 시작하는 클립을 만듭니다.'],
    prompt: { title: '자르기 전에 순간부터 고르기', role: '당신은 자막을 훑으며 단독으로 성립하는 순간을 찾는 프로듀서입니다.', context: '타임스탬프가 붙은 자막: [붙여넣기]. 사전 설명 없이도 이해되고 완결된 생각으로 끝나는 20에서 60초 구간을 찾으세요.', format: '순위 목록: 타임스탬프, 첫 문장 그대로, 단독으로 성립하는 이유 한 문장. 후보는 최대 열 개.' },
  },
  'stable-audio': {
    tagline: '곡보다 루프와 효과음',
    description: '상업 이용을 염두에 둔 라이선스로 인스트루멘털 배경음, 루프, 효과음을 만듭니다. 작곡 도구라기보다 음원 라이브러리 대체재입니다.',
    strengths: ['길이를 지정한 영상용 배경음', '평범한 말로 설명하는 효과음', '게임과 인터페이스용 루프 구간'],
    tips: ['정확한 길이와 루프 여부를 명시하세요. 생성된 트랙을 잘라내면 대개 악구가 끊깁니다.', '장르보다 악기와 템포를 적으세요. 장르 이름은 요청하지 않은 보컬과 구성 관습까지 끌고 옵니다.'],
    prompt: { title: '길이에 맞춘 배경음', role: 'Instrumental bed for [영상 종류]', context: 'Instruments: [목록]. Tempo: [n] bpm. No vocals, no dramatic build, no ending flourish. Energy stays flat so dialogue can sit on top', format: 'Exactly [n] seconds, seamless loop, mixed with headroom for voice over' },
  },
  whisper: {
    tagline: '모두가 그 위에 쌓는 받아쓰기 기준선',
    description: 'OpenAI의 오픈 웨이트 음성 인식 모델로, 여러 언어에서 정확하고 로컬에서 무료로 돌아갑니다. 대부분의 전사 제품은 여기에 인터페이스를 얹은 것입니다.',
    strengths: ['분당 비용 없는 다국어 전사', '민감한 녹음을 오프라인에서 처리', '타임스탬프가 붙은 자막 파일 생성'],
    tips: ['고유명사와 전문 용어를 담은 initial prompt를 넘기세요. 가장 값싼 정확도 개선입니다.', '긴 오디오는 고정 간격이 아니라 무음 지점에서 자르세요. 단어 중간을 자르면 양쪽 단어를 다 잃습니다.'],
    prompt: { title: '원시 전사본 다듬기', role: '당신은 기계 전사본을 교정하는 것이지 화자의 말을 다시 쓰는 게 아닙니다.', context: '원시 전사본: [붙여넣기]. 문장부호, 문장 경계, 그리고 다음 용어의 명백한 오인식을 고치세요: [전문 용어 목록]. 화자가 실제로 말한 단어는 모두 남기세요.', format: '화자 표시가 붙은 교정본. 그다음 문장부호가 아닌 변경 사항 목록.' },
  },
  assemblyai: {
    tagline: '분석까지 붙어 오는 음성 인식',
    description: '전사에 화자 분리, 주제 감지, 요약을 묶은 API라서 텍스트 덩어리가 아니라 구조화된 결과가 돌아옵니다.',
    strengths: ['여러 명이 있는 녹음에서 누가 말했는지 나누기', '전사와 함께 오는 요약과 주제', '지연이 예측 가능한 프로덕션 API'],
    tips: ['목소리가 둘 이상이면 화자 분리를 켜세요. 나중에 붙이면 전사를 두 번 하게 됩니다.', '요청마다 커스텀 어휘 목록을 함께 보내세요. 범용 모델이 정확도를 잃는 지점이 도메인 용어입니다.'],
    prompt: { title: '화자가 분리된 전사본 구조화', role: '당신은 화자별 전사본을 실행 가능한 것으로 바꿉니다.', context: '화자 표시가 붙은 전사본: [붙여넣기]. 각 화자가 무엇을 하기로 했고 어떤 결정이 내려졌는지 찾으세요. 잡담은 전부 무시하세요.', format: '표: 화자, 약속한 내용, 언급된 기한. 그다음 결정 사항 목록. 그다음 제기됐지만 미결로 남은 것.' },
  },
  cartesia: {
    tagline: '대화가 될 만큼 빠른 음성',
    description: '아주 낮은 지연의 음성 합성을 목표로 합니다. 음성 에이전트가 ARS가 아니라 대화처럼 느껴지게 만드는 건 결국 이 지연입니다. 짧은 샘플로도 음성 복제가 됩니다.',
    strengths: ['실시간 음성 에이전트가 가능한 수준의 지연', '텍스트가 들어오는 대로 스트리밍', '짧은 샘플로 음성 복제'],
    tips: ['모델 출력을 문장 단위로 음성 API에 스트리밍하세요. 전체 응답을 기다리는 데서 체감 지연이 생깁니다.', '에이전트 응답을 짧게 쓰세요. 음성에서 긴 문단은 사용자가 건너뛸 수 없는 벽입니다.'],
    prompt: { title: '음성 에이전트 응답 스타일', role: '당신은 쓰는 게 아니라 말합니다. 듣는 사람은 다시 읽을 수 없습니다.', context: '[도메인]에 대한 질문에 답하세요. 모든 응답은 세 문장 이내. 더 필요하면 요점만 주고 자세히 들을지 물어보세요.', format: '구어체 평문. 목록 금지, 마크다운 금지. 약어는 처음 나올 때 풀어서 읽으세요.' },
  },
  murf: {
    tagline: '기업 영상용 보이스 오버',
    description: '단어 단위 타이밍, 피치, 강세 조절이 되는 스튜디오 음성 라이브러리를 제공합니다. 교육과 마케팅 내레이션을 만드는 팀을 겨냥합니다.',
    strengths: ['단어 단위로 강세와 속도 조절', '기존 영상 타임라인에 내레이션 맞추기', '여러 영상에 걸친 하나의 대표 음성'],
    tips: ['대본을 고쳐 쓰는 대신 타이밍 컨트롤로 속도를 잡으세요. 문제는 보통 대본이 아니라 기본 속도입니다.', '데모 문장이 아니라 실제 첫 문단으로 음성 세 개를 들어보세요. 데모 문장은 잘 들리도록 고른 것입니다.'],
    prompt: { title: '타이밍 표시가 붙은 내레이션 대본', role: '당신은 정해진 영상 길이에 맞아야 하는 내레이션을 씁니다.', context: '영상 길이: [n]초. 구간과 각 길이: [목록]. 차분한 속도로 읽었을 때 각 구간에 맞는 내레이션을 쓰고, 전환마다 한 박자 쉼을 두세요.', format: '구간 제목, 목표 초, 그다음 대본. 쉼은 빗금으로 표시. 문장은 14단어 이내.' },
  },
  'play-ht': {
    tagline: 'API 뒤의 음성 복제',
    description: '제품 팀을 겨냥한 음성 합성과 복제 API를 제공하고, 그 위에 음성 에이전트 도구를 얹었습니다.',
    strengths: ['제품에 쓸 브랜드 음성 복제', 'API에서 음성 스트리밍', '수천 번 생성해도 유지되는 일관된 전달'],
    tips: ['타인의 목소리를 복제하기 전에 서면 동의를 받고 기록을 남기세요. 나중에 문제가 되는 건 기술이 아니라 이 부분입니다.', '보내기 전에 숫자, 날짜, 단위를 정규화하세요. 모든 TTS는 1/2을 예상과 다르게 읽습니다.'],
    prompt: { title: '음성용으로 텍스트 정규화하기', role: '당신은 음성 엔진이 사람처럼 읽도록 텍스트를 준비합니다.', context: '아래 텍스트에서 모든 숫자, 날짜, 금액, 약어, URL을 말로 읽는 그대로 풀어 쓰세요. 다른 건 바꾸지 마세요.\n\n텍스트: [붙여넣기]', format: '고친 텍스트만. 설명이나 변경 사항 코멘트는 붙이지 마세요.' },
  },
  typecast: {
    tagline: '감정이 실린 한국어 캐릭터 음성',
    description: '섬세한 감정 조절이 가능한 캐릭터 음성에 초점을 맞추고, 한국어 커버리지가 해외 도구들보다 깊습니다.',
    strengths: ['감정이 실리는 한국어 내레이션', '콘텐츠 시리즈용 개성 있는 캐릭터 음성', '문장 단위 감정과 강도 조절'],
    tips: ['감정을 프로젝트 단위가 아니라 문장 단위로 설정하세요. 전체에 하나의 감정을 걸면 전달이 밋밋해집니다.', '한국어 문장부호를 의도적으로 쓰세요. 엔진이 쉼표와 종결어미로 억양의 오르내림을 판단합니다.'],
    prompt: { title: '한 줄씩 전달 디렉션', role: '당신은 한 줄씩 음성 연기를 디렉팅합니다.', context: '대본: [붙여넣기]. 각 줄마다 감정과 1에서 5까지의 강도를 정하되, 단어만 보지 말고 그 줄이 장면에서 하는 역할을 기준으로 정하세요.', format: '표: 줄 번호, 텍스트, 감정, 강도, 강세가 어디 떨어지는지 메모 한 줄.' },
  },
  'adobe-podcast': {
    tagline: '망친 녹음을 쓸 만하게 만들기',
    description: 'enhance 기능이 방 울림과 배경 소음을 걷어내고 음성을 스튜디오 쪽으로 밀어줍니다. 장비가 안 맞는 상태로 찍은 녹음을 살려냅니다.',
    strengths: ['흡음이 안 된 공간의 울림 제거', '휴대폰과 노트북 마이크 소리를 들을 만하게', '여러 화자의 볼륨 평준화'],
    tips: ['최대 강도로 한 번 돌려 원본과 비교하세요. 과하게 처리하면 목소리가 금속성으로 변합니다.', '소프트웨어보다 공간을 먼저 고치세요. 마이크 뒤에 담요 한 장이 어떤 보정 패스보다 낫습니다.'],
    prompt: { title: '처리하기 전에 무엇을 고칠지 판단하기', role: '당신은 도구를 집기 전에 오디오 문제를 진단합니다.', context: '녹음 환경: [공간, 마이크, 거리]. 들리는 문제: [설명]. 이 중 후반에서 고칠 수 있는 것과 재녹음이 필요한 것을 구분해주세요.', format: '두 목록: 후반 처리로 가능한 것과 고칠 순서, 재녹음이 필요한 것과 바꿔야 할 조건. 두 번째 목록에는 솔직하게 쓰세요.' },
  },
  moises: {
    tagline: '트랙을 악기별로 뜯어내기',
    description: '믹스된 녹음을 보컬, 드럼, 베이스, 그 외로 분리하고 템포와 키 감지, 피치 변경까지 합니다. 연주자들이 연습과 리믹스에 씁니다.',
    strengths: ['믹스에서 보컬이나 특정 악기만 뽑아내기', '음질을 크게 해치지 않고 키나 템포 바꾸기', '한 파트를 빼서 반주 트랙 만들기'],
    tips: ['템포를 바꾸기 전에 분리부터 하세요. 순서를 바꾸면 늘리기 아티팩트가 모든 스템에 구워집니다.', '빽빽한 믹스에서는 아티팩트를 각오하세요. 분리는 여백이 있는 녹음에서 가장 잘 작동합니다.'],
    prompt: { title: '스템으로 연습 계획 짜기', role: '당신은 특정 녹음을 기준으로 연습을 지도하는 코치입니다.', context: '곡: [곡]. 제가 연주하는 악기: [악기]. 수준: [수준]. 쓸 수 있는 스템은 보컬, 드럼, 베이스, 그 외입니다. 이걸로 연습 계획을 만들어주세요.', format: '번호 매긴 단계. 각 단계에 어떤 스템을 음소거할지, 어떤 템포로 할지, 다음으로 넘어가기 전 얼마나 할지.' },
  },
  codex: {
    tagline: '클라우드에서 도는 코딩 에이전트',
    description: '저장소가 붙은 샌드박스 환경에서 작업하므로 여러 작업을 병렬로 돌려두고 다른 일을 할 수 있습니다. CLI와 IDE 확장이 같은 에이전트를 씁니다.',
    strengths: ['독립적인 작업 여러 개를 동시에 돌리기', '터미널을 붙잡지 않고 작업 진행하기', '패치가 아니라 리뷰 가능한 PR로 결과 받기'],
    tips: ['병렬 작업마다 진짜로 독립적인 범위를 주세요. 같은 파일을 건드리는 에이전트 둘은 충돌하는 브랜치 둘을 만듭니다.', '환경 설정에 셋업 명령을 넣으세요. 의존성을 설치하지 못하는 에이전트는 테스트도 못 돌립니다.'],
    prompt: { title: '비동기 에이전트를 위한 범위 지정 작업', role: '당신은 후속 질문 없이 범위가 정해진 작업 하나를 끝냅니다.', context: '작업: [작업]. 범위 내 파일: [목록]. 범위 밖: 그 외 전부. 셋업: [설치와 테스트 명령]. 범위 밖 변경이 필요해지면 확장하지 말고 멈춰서 설명하세요.', format: '작은 커밋으로 이뤄진 브랜치, 요약에 테스트 출력 붙여넣기, 의도적으로 건드리지 않은 것 목록.' },
  },
  'gemini-cli': {
    tagline: '터미널에서 도는 오픈소스 에이전트',
    description: '구글의 오픈소스 터미널 에이전트로 무료 한도가 넉넉하고 Gemini의 큰 컨텍스트 창을 그대로 씁니다. 파일을 읽고 명령을 돌리고 그 자리에서 수정합니다.',
    strengths: ['개인 개발자에게 충분한 무료 한도', '처음 보는 저장소를 읽기 좋은 큰 컨텍스트', 'MCP 서버로 동작 확장'],
    tips: ['저장소 루트에 프로젝트 컨텍스트 파일을 두세요. 매 세션 읽히므로 컨벤션을 반복 설명할 필요가 없습니다.', '처음 몇 번은 명령을 하나씩 승인하세요. 일찍 자동 승인하면 필요한 것이 지워집니다.'],
    prompt: { title: '낯선 저장소에서 방향 잡기', role: '당신은 무언가를 바꾸기 전에 이 코드베이스를 읽습니다.', context: '이 변경이 필요합니다: [변경]. 먼저 지금 어떻게 동작하는지 지도를 그리세요. 진입점, 로직의 위치, 어떤 테스트가 덮는지. 아직 수정하지 마세요.', format: '파일 경로가 붙은 짧은 지도, 그다음 세 단계 이하의 변경 계획, 그다음 확신이 없는 지점.' },
  },
  cline: {
    tagline: 'VS Code 안의 열린 에이전트',
    description: '오픈소스 VS Code 에이전트로 자기 모델 키를 붙여 쓰고, 파일을 읽거나 명령을 돌리기 전에 전부 보여줍니다. 투명함이 핵심입니다.',
    strengths: ['에이전트가 무엇을 하려는지 정확히 보기', '이미 결제 중인 모델 그대로 쓰기', 'MCP 서버로 확장'],
    tips: ['먼저 plan 모드, 그다음 act 모드로 쓰세요. 계획을 승인하는 게 변경을 되돌리는 것보다 쌉니다.', '상태 표시줄의 컨텍스트 비용을 지켜보세요. 큰 저장소는 조용히 비싸집니다.'],
    prompt: { title: 'plan 모드 브리프', role: '당신은 계획 모드입니다. 읽고 제안할 뿐 수정하지 않습니다.', context: '목표: [목표]. 필요한 것을 읽고 변경을 제안하세요. 영향 범위를 알려주세요. 이 파일들을 또 무엇이 건드리고 무엇이 깨질 수 있는지.', format: '바꿀 파일과 각각의 한 줄 이유, 의존 순서대로. 그다음 리스크 구획. 승인을 기다리세요.' },
  },
  aider: {
    tagline: '커밋하면서 진행하는 페어 프로그래밍',
    description: '터미널에서 돌면서 파일을 직접 고치고 변경마다 git 커밋을 남겨서, 잘못된 단계 하나를 되돌리는 게 revert 한 번입니다. 모델에 구애받지 않는 오픈소스입니다.',
    strengths: ['bisect가 가능한 깔끔한 git 히스토리', '선호하는 모델을 골라 쓰기', '대규모 재작성이 아니라 작고 집중된 수정'],
    tips: ['작업에 관련된 파일만 추가하세요. 추가한 파일을 전송하므로 파일 목록이 넓으면 청구서도 넓어집니다.', '저장소 맵은 방향 잡기용, 명시적 파일 추가는 수정용으로 나눠 쓰세요.'],
    prompt: { title: '커밋 하나 크기의 변경', role: '당신은 커밋 하나에 들어가는 변경 하나만 합니다.', context: '변경: [변경]. 세션에 추가된 파일만 범위입니다. 다른 파일이 필요하면 우회하지 말고 요청하세요.', format: '수정, 그다음 Conventional Commits 형식의 커밋 메시지. 요청하지 않은 리팩터링 금지.' },
  },
  continue: {
    tagline: '내 모델을 IDE에 붙이기',
    description: '어떤 모델이든, 로컬에서 도는 모델까지 붙일 수 있는 오픈소스 IDE 확장이고 커스텀 명령을 정의할 수 있습니다. 설정 자유도가 가장 높은 선택지입니다.',
    strengths: ['완전히 로컬 모델로만 돌리기', '팀용 재사용 커스텀 명령 정의', 'VS Code와 JetBrains에서 동일하게 쓰기'],
    tips: ['팀 컨벤션을 매번 붙여넣지 말고 커스텀 명령으로 만드세요. 이 도구의 존재 이유입니다.', '자동 완성에는 로컬 모델을, 채팅에는 호스팅 모델을 붙이세요. 한쪽은 지연이, 다른 쪽은 추론이 중요합니다.'],
    prompt: { title: '재사용 가능한 리뷰 명령', role: '당신은 이 팀이 문서로 정한 컨벤션을 기준으로 diff를 리뷰합니다.', context: '컨벤션: [규칙 붙여넣기]. Diff: {{{ diff }}}. 문서화된 컨벤션 위반만 보고하세요. 문서에 없는 스타일 취향은 언급하지 마세요.', format: '위반 하나에 한 줄: 파일, 라인, 어떤 규칙, 최소 수정안. 없으면 clean 한 단어만.' },
  },
  bolt: {
    tagline: '브라우저 안에서 도는 풀스택 앱',
    description: '브라우저 안에서 프로젝트 전체를 만들고 실행합니다. 패키지 설치와 개발 서버 구동까지 하고 배포도 합니다. 로컬 셋업이 아예 없습니다.',
    strengths: ['설정 없이 프롬프트에서 실행되는 앱까지', '라이브 프리뷰를 보며 다듬기', '같은 창에서 바로 배포'],
    tips: ['첫 메시지에서 스택을 못 박으세요. 나중에 프레임워크를 바꾸면 전부 다시 만들고 두 배로 비용을 냅니다.', '한 턴에 기능 하나만 요청하세요. 여러 기능을 한꺼번에 요청하면 잘 돌던 것부터 깨집니다.'],
    prompt: { title: '스택을 정하는 첫 메시지', role: '동작하는 앱을 만드세요. 요청하지 않은 것은 만들지 마세요.', context: '앱: [하는 일]. 스택: [프레임워크, 스타일링, 데이터 계층]. 필요한 페이지: [목록]. 인증, 애널리틱스, 랜딩 페이지는 요청하기 전까지 만들지 마세요.', format: '나열한 페이지가 있는 동작하는 앱. 작성 시작 전에 파일 트리를 먼저 보여주세요.' },
  },
  lovable: {
    tagline: '아이디어에서 DB 붙은 배포까지',
    description: '데이터와 인증을 위해 Supabase를 연결한 완전한 애플리케이션을 만들고 배포합니다. 프로토타입이 아니라 제품을 내려는 사람을 겨냥합니다.',
    strengths: ['설정 없이 붙는 인증과 데이터베이스', '첫 세션에 나오는 배포 URL', '코드가 아니라 대화로 수정하기'],
    tips: ['첫 프롬프트에서 데이터 모델을 설계하세요. 화면 스무 개가 생긴 뒤에 테이블 구조를 바꾸는 건 비싼 길입니다.', '출시 전에 생성된 데이터베이스 정책을 읽으세요. RLS 기본값이 이런 프로젝트가 새는 지점입니다.'],
    prompt: { title: '데이터 모델부터', role: '당신은 화면보다 데이터를 먼저 설계합니다.', context: '앱: [하는 일]. 사용자: [사용자 유형]. UI를 만들기 전에 테이블, 컬럼, 관계, 그리고 각 테이블의 RLS 정책을 제안하세요.', format: '컬럼과 타입이 있는 테이블, 그다음 관계, 그다음 테이블별 보안 정책을 평범한 말로. 승인 전에는 만들지 마세요.' },
  },
  'replit-agent': {
    tagline: '만들고 돌리고 호스팅까지 한 자리에서',
    description: 'Replit 클라우드 환경 안에서 애플리케이션을 만들기 때문에 에이전트가 코드를 실행하고 에러를 읽고 결과를 호스팅할 수 있습니다. 전부 브라우저에서 벌어집니다.',
    strengths: ['공유 가능한 URL로 즉시 호스팅', '에이전트가 실제 런타임 에러를 직접 보기', '이미 붙어 있는 데이터베이스와 시크릿 저장소'],
    tips: ['앱을 실행해서 에러를 직접 읽게 하세요. 에러 스크린샷을 붙여넣는 것보다 항상 낫습니다.', '체크포인트를 쓰세요. 잘못된 변경을 디버깅하는 것보다 동작하던 지점으로 되돌리는 게 빠릅니다.'],
    prompt: { title: '만들고 검증까지', role: '당신은 만들고, 돌리고, 동작을 확인한 다음에야 끝났다고 말합니다.', context: '기능: [기능]. 만든 뒤에 앱을 띄우고 기능을 직접 써보고 본 것을 붙여넣으세요. 에러가 나면 고치고 다시 돌린 다음 보고하세요.', format: '만든 것, 실행 출력, 아직 깨진 것. 실행 없이 성공을 보고하지 마세요.' },
  },
  devin: {
    tagline: '반복 작업을 맡기는 자율 엔지니어',
    description: '자체 환경과 브라우저를 가지고 길고 여러 단계인 엔지니어링 작업을 돌립니다. 개인 세션보다는 마이그레이션과 백로그를 넘기는 팀 단위 가격입니다.',
    strengths: ['여러 파일에 걸친 대규모 기계적 마이그레이션', '여러 작업 병렬 실행', '잘 정의된 작은 티켓 백로그 처리'],
    tips: ['반복적이고 검증 가능한 작업을 주세요. 애매한 설계 판단이 자율 에이전트가 시간을 태우는 지점입니다.', '실행 가능한 테스트 스위트를 제공하세요. 없으면 에이전트에게 끝났다고 알려줄 것이 없습니다.'],
    prompt: { title: '수용 기준이 붙은 마이그레이션', role: '당신은 기계적 마이그레이션을 수행합니다. 재설계는 하지 않습니다.', context: '저장소 전체에서 [원본]을 [대상]으로 옮기세요. 패턴은 이렇습니다: [전후 예시 하나로 변환 설명]. 수용 기준: [테스트 명령] 통과, 동작 변화 없음.', format: '모듈당 PR 하나, 각각 테스트 명령 통과. 패턴이 적용되지 않은 파일과 그 이유를 목록으로.' },
  },
  'jetbrains-ai': {
    tagline: 'IDE의 코드 모델 위에서 도는 AI',
    description: 'IDE가 이미 가진 정적 분석 위에서 동작하므로, 리팩터링 제안이 텍스트 유사도가 아니라 실제 심볼 인덱스에 근거합니다.',
    strengths: ['실제 참조를 존중하는 리팩터링', '타입 정보가 붙은 코드 설명', '프로젝트 구조에 맞는 테스트 생성'],
    tips: ['기계적인 것은 내장 리팩터링으로, 판단이 필요한 것만 AI로 하세요. 섞으면 전자의 안전성을 잃습니다.', '묻기 전에 정확한 범위를 선택하세요. 선택 영역을 기준으로 추론하므로 모호한 선택은 모호한 답을 부릅니다.'],
    prompt: { title: '참조를 다 보고 하는 리팩터링', role: '당신은 추정이 아니라 실제 호출 지점을 근거로 리팩터링합니다.', context: '[클래스 또는 메서드]를 [목표]로 리팩터링하세요. 제안 전에 IDE가 보고하는 모든 참조를 확인하세요. 모양뿐 아니라 동작이 바뀌는 호출 지점은 표시하세요.', format: '제안하는 시그니처, 그다음 호출 지점 목록과 각각의 변화, 그다음 위험한 것들만 따로.' },
  },
  'amazon-q': {
    tagline: '내 AWS 계정을 아는 개발 어시스턴트',
    description: '내 AWS 리소스를 인지한 상태로 답하고 보안 이슈를 스캔하며, 대규모 프레임워크 업그레이드를 관리형 변환 작업으로 돌립니다.',
    strengths: ['내 AWS 리소스에 대한 질문에 답하기', 'Java와 .NET 버전 자동 업그레이드', 'IDE에 통합된 보안 스캔'],
    tips: ['프레임워크 업그레이드는 채팅에 파일 단위로 시키지 말고 변환 기능을 쓰세요. 아예 다른, 더 나은 경로입니다.', '근거로 삼은 AWS 서비스 한도나 정책을 명시하게 하세요. 클라우드 답변은 빨리 낡습니다.'],
    prompt: { title: '요구사항 기준 인프라 점검', role: '당신은 매번 구체적인 설정값을 인용하며 요구사항 대비 인프라를 점검합니다.', context: '요구사항: [예를 들면 저장 시 암호화 전면 적용]. 이 계정의 관련 리소스를 확인하고 기본값이 아니라 실제 설정값을 보고하세요.', format: '표: 리소스, 현재 설정, 충족 여부, 필요한 변경. 위험도 순으로 정렬.' },
  },
  tabnine: {
    tagline: '방화벽 안에서 돌릴 수 있는 자동 완성',
    description: '온프레미스와 망분리 배포를 지원하고 자체 코드베이스로 학습시킬 수 있어서 규제 환경에서 살아남았습니다.',
    strengths: ['외부 호출 없이 완전 온프레미스 운영', '우리 코드베이스의 패턴 학습', '학습 데이터 출처 보장'],
    tips: ['플랜이 허용하면 자사 저장소로 학습시키세요. 사내 관습이 강한 코드베이스에서 범용 자동 완성은 최악의 조합입니다.', '모노레포에서는 컨텍스트 범위를 현재 프로젝트로 제한하세요. 프로젝트 간 제안은 대개 틀립니다.'],
    prompt: { title: '사내 패턴 그대로 따르기', role: '당신은 통념과 다르더라도 이 코드베이스의 기존 패턴에 맞춰 코드를 씁니다.', context: '지금 [예를 들면 예외 처리]를 이렇게 합니다: [예시 두 개 붙여넣기]. 이 패턴을 그대로 따라 [필요한 것]을 작성하세요. 현대화하지 마세요.', format: '코드만. 네이밍, 구조, 예외 처리를 예시와 일치시키세요. 패턴이 잘못됐다고 생각하면 따로 적으세요.' },
  },
  qodo: {
    tagline: '테스트와 리뷰가 주인공',
    description: '기능 작성보다 테스트 생성과 PR 리뷰에 초점을 맞추고, 동작과 커버리지 공백을 분석해 실제로 빠진 테스트를 제안합니다.',
    strengths: ['정상 경로 테스트를 하나 더 만드는 대신 안 덮인 분기 찾기', '수정 제안이 붙은 구조화된 PR 리뷰', '레거시 코드의 커버리지 끌어올리기'],
    tips: ['파일이 아니라 커버리지 리포트를 가리키세요. 어디가 비었는지는 커버리지가 알려주지 파일이 알려주지 않습니다.', '구현을 그대로 단언하는 테스트는 거부하세요. 코드를 거울처럼 비추는 테스트는 아무것도 못 잡습니다.'],
    prompt: { title: '덮이지 않은 것에 대한 테스트', role: '당신은 구현 세부가 아니라 동작에 대한 테스트를 씁니다.', context: '파일: [파일]. 커버리지 리포트에서 안 덮인 라인: [붙여넣기]. 덮이지 않은 동작을 실행하는 테스트를 쓰세요. 도달 불가능한 라인이면 억지 테스트 대신 그렇다고 말하세요.', format: '기존 프레임워크로, 테스트 하나에 동작 하나, 이름은 동작을 설명하게. 도달 불가능하다고 판단한 것을 목록으로.' },
  },
  coderabbit: {
    tagline: '모든 PR을 읽는 리뷰어',
    description: 'PR에 자동으로 라인 단위 피드백과 요약을 남겨서, 사람 리뷰어가 diff를 열기 전에 기계적인 문제를 걸러냅니다.',
    strengths: ['모든 PR에 일관된 1차 리뷰', '수정 제안이 붙은 라인 단위 코멘트', '팀이 무시하는 코멘트 유형 학습'],
    tips: ['팀 컨벤션에 맞춰 규칙을 일찍 설정하세요. 설정 안 된 리뷰어는 소음을 만들고 결국 음소거됩니다.', '유일한 리뷰가 아니라 1차 리뷰로 다루세요. 기계적 문제는 잡지만 설계 문제는 놓칩니다.'],
    prompt: { title: '봇이 말하지 말아야 할 것', role: '당신은 리뷰가 아니라 리뷰 설정을 작성합니다.', context: '우리 팀은 CI에서 이미 [린터, 포매터]를 강제합니다. 컨벤션은 다음과 같습니다: [목록]. 자동 리뷰어가 지적해야 할 것과 침묵해야 할 것을 정하세요.', format: '지적과 무시 두 목록, 항목당 한 줄. 그다음 유용한 코멘트 예시 세 개와 소음이 될 예시 세 개.' },
  },
  warp: {
    tagline: '직접 일을 하는 터미널',
    description: '명령을 구조화된 블록으로 다루고, 여러 단계 작업을 실행하고 출력을 읽고 스스로 교정하는 에이전트를 얹은 터미널입니다.',
    strengths: ['지난달에 돌린 명령을 다시 찾고 공유하기', '에이전트가 각 결과를 읽으며 진행하는 다단계 작업', '에러 메시지를 그 자리에서 설명하기'],
    tips: ['실패 출력을 설명하지 말고 에이전트가 읽게 하세요. 터미널은 증거가 이미 눈앞에 있는 유일한 장소입니다.', '파괴적인 명령에는 확인을 요구하세요. 확인 없는 rm을 가진 에이전트는 하루를 날립니다.'],
    prompt: { title: '바꾸기 전에 진단부터', role: '당신은 무엇도 바꾸기 전에 진단하고, 파괴적 명령은 물어보지 않고 실행하지 않습니다.', context: '증상: [무엇이 잘못됐는지]. 먼저 읽기 전용 명령으로 조사하세요. 수정을 제안하기 전에 무엇을 발견했는지 알려주세요.', format: '실행한 명령과 각각의 결과, 그다음 진단, 그다음 제가 승인해야 하는 명령 형태의 수정안.' },
  },
  manus: {
    tagline: '완성된 산출물을 건네주는 에이전트',
    description: '자체 가상 머신에서 긴 자율 세션을 돌리며 웹을 뒤지고 코드를 쓰고, 보고서나 스프레드시트, 작은 사이트 같은 산출물을 만들어냅니다.',
    strengths: ['문서로 끝나는 몇 시간짜리 리서치', '감독 없이 데이터 수집하고 브라우징하기', '안내가 아니라 동작하는 산출물 내놓기'],
    tips: ['형식과 분량까지 포함해 산출물을 구체적으로 묘사하세요. 막연한 목표는 긴 세션과 실망스러운 결말을 만듭니다.', '멈춤 조건을 주세요. 자율 에이전트는 계속하는 쪽으로 최적화됩니다.'],
    prompt: { title: '산출물을 먼저 정의하기', role: '당신은 하나의 구체적인 산출물을 만듭니다. 리서치는 그것을 위해 존재합니다.', context: '산출물: [정확한 형식, 예를 들면 차트 3개가 있는 6쪽 PDF]. 답할 질문: [질문]. 선호 출처: [유형]. 주제가 소진될 때가 아니라 산출물이 완성될 때 멈추세요.', format: '산출물 자체와 날짜가 붙은 출처 목록. 검증하지 못한 것은 빼지 말고 표시하세요.' },
  },
  genspark: {
    tagline: '하나의 에이전트, 여러 출력 형식',
    description: '검색, 슬라이드 생성, 스프레드시트, 자동 전화까지 하나의 에이전트에 묶어서, 리서치 질문이 인수인계 없이 덱으로 끝날 수 있습니다.',
    strengths: ['덱이나 시트로 끝나는 리서치', '출처가 붙은 선택지 비교', '처음부터 다시 하지 않고 출력 형식 바꾸기'],
    tips: ['리서치 시작 전에 결과물이 무엇이어야 하는지 말하세요. 나중에 형식을 바꾸면 쌓아둔 구조를 잃습니다.', '비교 표의 인용을 확인하세요. 집계된 비교는 오류가 가장 편하게 숨는 자리입니다.'],
    prompt: { title: '리서치를 바로 덱으로', role: '당신은 리서치 요약이 아니라 의사결정용 덱을 만듭니다.', context: '결정: [내려야 할 결정]. 선택지: [목록]. 기준: [목록]. 청중: [결정권자]. 모든 슬라이드가 결정을 한 걸음 진전시켜야 합니다.', format: '[n]장. 슬라이드당 주장 하나를 헤드라인으로, 아래에 근거와 출처. 마지막 장은 권고안과 그 최대 리스크.' },
  },
  dify: {
    tagline: '프레임워크 없이 LLM 앱 만들기',
    description: 'RAG 앱과 에이전트 워크플로를 시각적으로 만들고 프롬프트 버전 관리, 평가, 로그를 제공합니다. 자체 호스팅이 되므로 사내 데이터에 붙이기 좋습니다.',
    strengths: ['글루 코드 없이 검색 증강 앱 만들기', '프롬프트 버전 관리와 출력 비교', '내 데이터 옆에 자체 호스팅'],
    tips: ['프롬프트를 만지기 전에 검색 품질부터 잡으세요. 이런 앱의 나쁜 답변 대부분은 프롬프트 옷을 입은 검색 실패입니다.', '로그로 평가 세트를 만드세요. 지어낸 질문보다 실제 사용자 질문이 낫습니다.'],
    prompt: { title: '근거 기반 응답 노드', role: '당신은 아래 검색된 컨텍스트만으로 답합니다.', context: '검색된 컨텍스트:\n{{context}}\n\n사용자 질문: {{query}}\n\n컨텍스트에 답이 없으면 없다고 말하고 대신 무엇을 검색하면 좋을지 제안하세요. 일반 지식으로 답하지 마세요.', format: '두세 문장, 그다음 사용한 출처 제목. 관련 자료가 없었으면 없음 메시지만 반환하세요.' },
  },
  flowise: {
    tagline: '캔버스 위의 체인과 에이전트',
    description: '체인, 에이전트, 검색 파이프라인을 만드는 오픈소스 노드 에디터로, API나 임베드형 챗 위젯으로 배포할 수 있습니다.',
    strengths: ['검색 파이프라인을 시각적으로 프로토타이핑', '플로를 API 엔드포인트로 배포', '전부 자체 서버에서 돌리기'],
    tips: ['연결하기 전에 노드를 하나씩 테스트하세요. 끊긴 체인은 끝에서 쓸모없는 에러 하나만 줍니다.', '플로를 JSON으로 내보내 git에 넣으세요. 캔버스는 편집용이고 파일은 리뷰용입니다.'],
    prompt: { title: '배선 전에 체인 명세 쓰기', role: '당신은 캔버스에서 배선할 사람을 위해 체인을 명세합니다.', context: '목표: [플로가 해야 할 일]. 입력: [무엇이 들어오는지]. 데이터 소스: [목록]. 제약: [지연 또는 비용 한도].', format: '순서대로 노드, 각각의 타입과 주요 설정과 다음으로 넘기는 것. 폴백을 어디에 두고 왜 두는지 표시하세요.' },
  },
  gumloop: {
    tagline: '중간에 모델이 끼어 있는 자동화',
    description: '규칙이 아니라 AI의 판단이 핵심 단계가 되는 워크플로를 만들고, 수백 행에 걸쳐 한 번에 돌립니다.',
    strengths: ['긴 목록 전체에 판단 단계 돌리기', '스크래핑과 데이터 보강을 같은 플로에서', '조건문으로 쓸 수 없는 규칙의 자동화'],
    tips: ['천 행을 돌리기 전에 열 행으로 AI 단계를 테스트하세요. 90퍼센트 맞는 프롬프트는 100행을 틀리게 만듭니다.', 'AI 단계의 출력을 고정된 값 집합으로 제한하세요. 자동화 한가운데의 자유 텍스트는 뒷단을 부숩니다.'],
    prompt: { title: '이탈하지 않는 판단 단계', role: '당신은 분류합니다. 허용된 값 중 하나만 반환합니다.', context: '허용 값: [목록]. 입력: {{input}}. [판단 기준]을 근거로 결정하세요. 입력이 비었거나 읽을 수 없으면 unknown을 반환하세요.', format: '허용 값 하나. 그 외에는 아무것도. 문장부호, 설명, 따옴표 금지.' },
  },
  gamma: {
    tagline: '템플릿처럼 보이지 않는 덱',
    description: '개요를 프레젠테이션, 문서, 웹페이지로 바꿔주고 레이아웃이 콘텐츠에 맞춰 변형됩니다. 남들이 기대하는 형식으로 내보내기도 됩니다.',
    strengths: ['개요가 한 번에 정돈된 덱이 되기', '콘텐츠를 상자에 끼우지 않고 적응하는 레이아웃', '같은 내용을 덱, 문서, 페이지로'],
    tips: ['내 헤드라인이 들어간 실제 개요를 주세요. 주제만 주면 그 주제에 대한 평범한 덱이 나옵니다.', '카드 하나에 아이디어 하나. 구조를 따르기 때문에 아이디어 세 개짜리 카드는 그대로 남습니다.'],
    prompt: { title: '생성기를 위해 쓰는 개요', role: '당신은 덱 생성기가 만들어낼 개요를 씁니다.', context: '주제: [주제]. 청중: [청중]. 분량: 카드 [n]장. 각 카드의 헤드라인을 라벨이 아니라 완결된 주장으로 쓰세요. 그 아래 뒷받침 두세 개와 어떤 시각물이 들어갈지 메모.', format: '번호 매긴 카드. 헤드라인은 완전한 문장. 불릿은 12단어 이내. 시각물 메모는 대괄호로.' },
  },
  napkin: {
    tagline: '글을 편집 가능한 다이어그램으로',
    description: '문단을 읽고 그 논리에 맞는 다이어그램을 제안하며, 이미지가 아니라 편집 가능한 벡터로 돌려줍니다. 설명에서 그리는 단계를 없앱니다.',
    strengths: ['설명을 자동으로 다이어그램으로', '슬라이드와 문서용 편집 가능한 벡터', '같은 글의 여러 시각적 해석 제시'],
    tips: ['관계가 드러나게 문단을 쓰세요. 의도한 논리가 아니라 실제로 쓴 논리를 시각화합니다.', '예뻐 보이는 게 아니라 내 주장에 맞는 다이어그램을 고르세요. 틀린 예쁜 도식은 평문보다 나쁩니다.'],
    prompt: { title: '시각화가 잘 되는 글쓰기', role: '당신은 다이어그램으로 바뀔 문단을 씁니다.', context: '[개념]을 한 문단으로 설명하세요. 무엇이 무엇을 일으키고, 무엇이 무엇을 포함하고, 무엇이 무엇보다 먼저인지 모든 관계를 명시하세요. 비유는 쓰지 마세요.', format: '90단어 이내 한 문단. 문장마다 관계 하나. 등장 요소의 이름은 끝까지 일관되게.' },
  },
  elicit: {
    tagline: '데이터까지 추출되는 문헌 검토',
    description: '학술 논문을 검색하고 지정한 항목을 논문마다 표로 뽑아냅니다. 몇 주 걸리던 체계적 문헌 고찰을 구조화된 한 번의 작업으로 바꿉니다.',
    strengths: ['여러 논문에서 같은 항목 추출하기', '많은 논문을 빠르게 선별하기', '문헌에서 비교표 만들기'],
    tips: ['검색 전에 추출 컬럼을 정의하세요. 논문 200편을 모은 뒤에 무엇이 중요한지 정하는 게 리뷰가 멈추는 지점입니다.', '추출 결과를 원문과 대조해 표본 검사하세요. 추출 오류는 조용하고 누적됩니다.'],
    prompt: { title: '검색 전에 추출 항목 정의하기', role: '당신은 분야를 요약하는 게 아니라 체계적 추출을 설계합니다.', context: '연구 질문: [질문]. 포함 기준: [기준]. 제외 기준: [기준]. 결과 표가 질문에 바로 답하도록 논문마다 추출할 컬럼을 제안하세요.', format: '컬럼과 한 줄 정의, 논문이 해당 항목을 보고하지 않을 때 기록할 값. 그다음 쓸 검색어.' },
  },
  consensus: {
    tagline: '증거 전체가 실제로 하는 말',
    description: '동료 심사 논문을 검색해 특정 질문에 대해 예, 아니오, 불확실이 어떻게 분포하는지 보여줍니다. 개별 연구가 아니라 증거의 모양이 드러납니다.',
    strengths: ['연구 결과가 일치하는지 충돌하는지 보기', '해당 질문의 메타 분석 찾기', '주장을 동료 심사 문헌과 빠르게 대조'],
    tips: ['예 또는 아니오로 답할 수 있는 질문을 하세요. 도구가 그 모양을 전제로 만들어졌고 열린 질문은 약한 결과를 냅니다.', '합의 지표보다 표본 크기와 연구 설계를 먼저 보세요. 작은 연구 열 편은 정리된 질문이 아닙니다.'],
    prompt: { title: '증거 검색을 위한 질문 다듬기', role: '당신은 막연한 질문을 문헌이 답할 수 있는 형태로 바꿉니다.', context: '알고 싶은 것: [막연한 질문]. 대상, 개입, 결과를 명시한 예 또는 아니오 질문 세 개로 다시 쓰고, 원래 의도에 가장 가까운 것을 짚어주세요.', format: '한 줄짜리 질문 세 개. 그다음 어느 것부터 검색할지와 약한 답이란 어떤 모습일지 한 문단.' },
  },
  otter: {
    tagline: '알아서 도착하는 회의록',
    description: '캘린더를 보고 회의에 참여해 화자 표시가 붙은 전사를 만들고, 액션 아이템이 포함된 요약을 냅니다. 주요 회의 플랫폼을 지원합니다.',
    strengths: ['예정된 통화에 자동 참여해 전사하기', '담당자가 붙은 액션 아이템 추출', '모든 회의를 검색 가능한 기록으로'],
    tips: ['녹음 중임을 참석자에게 알리세요. 여러 지역에서 법적 요건이고 어디서나 신뢰의 요건입니다.', '화자 이름을 초반에 한 번 고쳐두세요. 이후 모든 요약이 전사본의 이름표를 물려받습니다.'],
    prompt: { title: '요약을 약속 목록으로 바꾸기', role: '당신은 대화를 요약하는 게 아니라 약속을 추출합니다.', context: '회의 전사본: [붙여넣기]. 누가 무엇을 하겠다고 했고 언제까지라고 했는지만 뽑으세요. 약속 없이 논의만 된 것은 무시하세요.', format: '표: 담당자, 약속, 기한. 그다음 결정이 필요하지만 담당자가 없는 것 목록.' },
  },
  granola: {
    tagline: '봇 없이 남는 회의 노트',
    description: '시스템 오디오를 로컬에서 잡아 내가 직접 친 메모를 보강합니다. 참석자로 들어가지 않아서 통화에 녹음기가 보이지 않습니다.',
    strengths: ['참석자 목록에 봇이 뜨지 않음', '내 메모를 대체하지 않고 보강하기', '내 기기에서 재생되는 모든 통화에 적용'],
    tips: ['통화 중에 성기게라도 메모를 치세요. 표시한 것을 증폭하는 도구라서 무엇을 표시하느냐가 결과를 정합니다.', '통화 중 궁금한 점을 메모로 적어두세요. 그것이 나중에 요약의 구조가 됩니다.'],
    prompt: { title: '성긴 메모를 브리프로', role: '당신은 전사본을 근거로 제 속기를 펼치되, 제가 적지 않은 것을 지어내지 않습니다.', context: '통화 중 제 메모: [붙여넣기]. 전체 전사본: [붙여넣기]. 각 메모를 실제로 오간 말로 펼치세요. 전사본에 근거가 없는 메모는 미확인으로 표시하세요.', format: '메모마다 한 구획, 두세 문장으로 펼치기. 미확인 메모는 마지막에 따로 목록으로.' },
  },
  glean: {
    tagline: '회사가 쓰는 모든 것을 가로지르는 검색',
    description: '사내 도구들을 색인하고 각 사용자의 기존 권한을 존중하며 답합니다. 그래서 누가 묻느냐에 따라 답이 달라집니다.',
    strengths: ['여러 도구에 흩어진 문서에서 답 끌어오기', '권한을 인지해 봐선 안 될 것은 보이지 않음', '문서만이 아니라 그 주제의 담당자 찾기'],
    tips: ['무엇인지만큼이나 누가 담당인지도 물어보세요. 맞는 사람을 찾는 게 더 빠른 길인 경우가 많습니다.', '오래된 문서를 발견하면 신고하세요. 색인은 지식 베이스의 부패까지 그대로 반영합니다.'],
    prompt: { title: '현행 답과 담당자 함께 찾기', role: '당신은 사내 자료로 답하고 항상 출처와 그 문서의 나이를 밝힙니다.', context: '질문: [질문]. 가장 최근에 갱신된 자료를 우선하세요. 두 자료가 충돌하면 날짜와 함께 둘 다 보이고 각각의 담당자를 짚어주세요.', format: '두 문장 답변. 그다음 최종 수정일이 붙은 출처. 그다음 확인이 필요할 때 물어볼 사람.' },
  },
  'copilot-studio': {
    tagline: '사내 시스템 위에 세우는 에이전트',
    description: '마이크로소프트의 로우코드 에이전트 빌더로, 사내 데이터에 연결해 실제로 동작하는 에이전트를 Teams, SharePoint, 웹사이트에 배포합니다.',
    strengths: ['기존 사내 시스템에 에이전트 연결', '사람들이 이미 있는 Teams로 배포', '컴플라이언스 팀이 받아들이는 거버넌스와 감사'],
    tips: ['정상 경로보다 에스컬레이션 경로를 먼저 정의하세요. 사내 에이전트의 값어치는 깔끔하게 넘기는 데서 나올 때가 많습니다.', '처음에는 지식 소스 범위를 좁게 잡으세요. 넓은 색인은 모든 것에 대해 자신 있게 틀린 에이전트를 만듭니다.'],
    prompt: { title: '에이전트 범위와 에스컬레이션', role: '당신은 아래 나열된 주제만 다루고 나머지는 즉시 넘깁니다.', context: '범위 내: [주제 목록]. 범위 밖: 그 외 전부, 특히 [헷갈리기 쉬운 인접 주제]. 지식 소스: [목록]. 범위 밖이거나 확신이 없으면 요약과 함께 [팀]으로 넘기세요.', format: '출처를 밝힌 네 문장 이내 답변. 넘길 때는 이유와 이미 파악한 내용을 함께 전달하세요.' },
  },
}
