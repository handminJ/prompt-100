import type { Locale } from '@/i18n/locales'

export type CategoryId = 'text' | 'image' | 'video' | 'audio' | 'code' | 'agent'

export interface Category {
  id: CategoryId
  /** index.css 에 정의된 카테고리 색상 변수명 */
  colorVar: string
  /** 사이드바에서 카테고리를 구분하는 24px 픽토그램 */
  glyph: string
}

export const CATEGORIES: Category[] = [
  { id: 'text', colorVar: '--cat-text', glyph: 'T' },
  { id: 'image', colorVar: '--cat-image', glyph: 'I' },
  { id: 'video', colorVar: '--cat-video', glyph: 'V' },
  { id: 'audio', colorVar: '--cat-audio', glyph: 'A' },
  { id: 'code', colorVar: '--cat-code', glyph: 'C' },
  { id: 'agent', colorVar: '--cat-agent', glyph: 'G' },
]

interface CategoryCopy {
  name: string
  /** 이 카테고리를 언제 쓰는지 한 줄로 설명한다 */
  purpose: string
}

type CategoryDict = Record<CategoryId, CategoryCopy>

export const CATEGORY_TEXT: Record<Locale, CategoryDict> = {
  ko: {
    text: { name: '텍스트와 LLM', purpose: '문서 작성, 아이디어 정리, 번역, 요약' },
    image: { name: '이미지 생성', purpose: '일러스트, 실사 이미지, 로고와 디자인' },
    video: { name: '영상 제작', purpose: '텍스트로 만드는 영상과 숏폼 클립' },
    audio: { name: '오디오와 음성', purpose: '보이스 클론, 작곡, 보컬 생성' },
    code: { name: '코딩과 개발', purpose: '코드 자동 완성, 디버깅, UI 프로토타이핑' },
    agent: { name: '자동화와 에이전트', purpose: '웹 리서치, 업무 워크플로 자동화' },
  },
  en: {
    text: { name: 'Text and LLM', purpose: 'Writing, brainstorming, translation, summaries' },
    image: { name: 'Image generation', purpose: 'Illustration, photoreal images, logos and design' },
    video: { name: 'Video', purpose: 'Cinematic shots and short clips from text' },
    audio: { name: 'Audio and voice', purpose: 'Voice cloning, songwriting, vocals' },
    code: { name: 'Coding', purpose: 'Autocomplete, debugging, UI prototyping' },
    agent: { name: 'Agents and automation', purpose: 'Web research and workflow automation' },
  },
  ja: {
    text: { name: 'テキストとLLM', purpose: '文章作成、発想整理、翻訳、要約' },
    image: { name: '画像生成', purpose: 'イラスト、実写風画像、ロゴとデザイン' },
    video: { name: '動画制作', purpose: 'テキストから作る映像とショート動画' },
    audio: { name: '音声と音楽', purpose: '声の複製、作曲、ボーカル生成' },
    code: { name: '開発とコーディング', purpose: 'コード補完、デバッグ、UIの試作' },
    agent: { name: '自動化とエージェント', purpose: 'ウェブ調査と業務フローの自動化' },
  },
  'zh-CN': {
    text: { name: '文本与大模型', purpose: '写作、理思路、翻译、摘要' },
    image: { name: '图像生成', purpose: '插画、写实图像、logo 与设计' },
    video: { name: '视频制作', purpose: '用文字生成影片和短视频' },
    audio: { name: '音频与语音', purpose: '声音克隆、编曲、人声生成' },
    code: { name: '编程开发', purpose: '代码补全、调试、界面原型' },
    agent: { name: '自动化与智能体', purpose: '网络调研与工作流自动化' },
  },
  'zh-TW': {
    text: { name: '文字與大型語言模型', purpose: '寫作、整理想法、翻譯、摘要' },
    image: { name: '圖像生成', purpose: '插畫、寫實圖像、logo 與設計' },
    video: { name: '影片製作', purpose: '用文字生成影片和短片' },
    audio: { name: '音訊與語音', purpose: '聲音複製、編曲、人聲生成' },
    code: { name: '程式開發', purpose: '程式碼補全、除錯、介面原型' },
    agent: { name: '自動化與智慧代理', purpose: '網路研究與工作流程自動化' },
  },
  es: {
    text: { name: 'Texto y LLM', purpose: 'Escribir, ordenar ideas, traducir, resumir' },
    image: { name: 'Imagen', purpose: 'Ilustración, imágenes realistas, logos y diseño' },
    video: { name: 'Vídeo', purpose: 'Planos cinematográficos y clips cortos desde texto' },
    audio: { name: 'Audio y voz', purpose: 'Clonación de voz, composición, voces cantadas' },
    code: { name: 'Programación', purpose: 'Autocompletado, depuración, prototipos de interfaz' },
    agent: { name: 'Agentes y automatización', purpose: 'Investigación web y automatización de flujos' },
  },
  fr: {
    text: { name: 'Texte et LLM', purpose: 'Rédaction, idées, traduction, synthèse' },
    image: { name: 'Image', purpose: 'Illustration, images réalistes, logos et design' },
    video: { name: 'Vidéo', purpose: 'Plans cinématographiques et clips courts à partir de texte' },
    audio: { name: 'Audio et voix', purpose: 'Clonage vocal, composition, chant' },
    code: { name: 'Développement', purpose: 'Autocomplétion, débogage, prototypes d interface' },
    agent: { name: 'Agents et automatisation', purpose: 'Recherche web et automatisation des flux' },
  },
  de: {
    text: { name: 'Text und LLM', purpose: 'Schreiben, Ideen ordnen, übersetzen, zusammenfassen' },
    image: { name: 'Bildgenerierung', purpose: 'Illustration, fotorealistische Bilder, Logos und Design' },
    video: { name: 'Video', purpose: 'Filmische Aufnahmen und kurze Clips aus Text' },
    audio: { name: 'Audio und Stimme', purpose: 'Stimmklone, Komposition, Gesang' },
    code: { name: 'Entwicklung', purpose: 'Autovervollständigung, Debugging, UI Prototypen' },
    agent: { name: 'Agenten und Automatisierung', purpose: 'Webrecherche und Workflow Automatisierung' },
  },
  'pt-BR': {
    text: { name: 'Texto e LLM', purpose: 'Escrever, organizar ideias, traduzir, resumir' },
    image: { name: 'Geração de imagem', purpose: 'Ilustração, imagens realistas, logos e design' },
    video: { name: 'Vídeo', purpose: 'Cenas cinematográficas e clipes curtos a partir de texto' },
    audio: { name: 'Áudio e voz', purpose: 'Clonagem de voz, composição, vocais' },
    code: { name: 'Programação', purpose: 'Autocompletar, depurar, protótipos de interface' },
    agent: { name: 'Agentes e automação', purpose: 'Pesquisa na web e automação de fluxos' },
  },
  it: {
    text: { name: 'Testo e LLM', purpose: 'Scrivere, ordinare idee, tradurre, riassumere' },
    image: { name: 'Generazione immagini', purpose: 'Illustrazione, immagini realistiche, logo e design' },
    video: { name: 'Video', purpose: 'Riprese cinematografiche e clip brevi dal testo' },
    audio: { name: 'Audio e voce', purpose: 'Clonazione vocale, composizione, voci cantate' },
    code: { name: 'Sviluppo', purpose: 'Completamento codice, debug, prototipi di interfaccia' },
    agent: { name: 'Agenti e automazione', purpose: 'Ricerca sul web e automazione dei flussi' },
  },
  ru: {
    text: { name: 'Текст и языковые модели', purpose: 'Тексты, идеи, перевод, конспекты' },
    image: { name: 'Генерация изображений', purpose: 'Иллюстрации, фотореализм, логотипы и дизайн' },
    video: { name: 'Видео', purpose: 'Кинематографичные кадры и короткие клипы из текста' },
    audio: { name: 'Аудио и голос', purpose: 'Клонирование голоса, музыка, вокал' },
    code: { name: 'Разработка', purpose: 'Автодополнение, отладка, прототипы интерфейсов' },
    agent: { name: 'Агенты и автоматизация', purpose: 'Веб исследования и автоматизация процессов' },
  },
  hi: {
    text: { name: 'टेक्स्ट और LLM', purpose: 'लेखन, विचार, अनुवाद, सारांश' },
    image: { name: 'इमेज जनरेशन', purpose: 'चित्रण, यथार्थवादी तस्वीरें, लोगो और डिज़ाइन' },
    video: { name: 'वीडियो', purpose: 'टेक्स्ट से बनने वाले सिनेमैटिक शॉट और छोटे क्लिप' },
    audio: { name: 'ऑडियो और आवाज़', purpose: 'वॉइस क्लोन, संगीत रचना, गायन' },
    code: { name: 'कोडिंग', purpose: 'कोड पूर्ति, डिबगिंग, UI प्रोटोटाइप' },
    agent: { name: 'एजेंट और ऑटोमेशन', purpose: 'वेब रिसर्च और वर्कफ़्लो ऑटोमेशन' },
  },
  ar: {
    text: { name: 'النصوص ونماذج اللغة', purpose: 'الكتابة وترتيب الأفكار والترجمة والتلخيص' },
    image: { name: 'توليد الصور', purpose: 'الرسم التوضيحي والصور الواقعية والشعارات والتصميم' },
    video: { name: 'الفيديو', purpose: 'لقطات سينمائية ومقاطع قصيرة من النص' },
    audio: { name: 'الصوت والغناء', purpose: 'استنساخ الصوت والتلحين والغناء' },
    code: { name: 'البرمجة', purpose: 'إكمال الشيفرة وتصحيح الأخطاء ونماذج الواجهة' },
    agent: { name: 'الوكلاء والأتمتة', purpose: 'البحث على الويب وأتمتة سير العمل' },
  },
  id: {
    text: { name: 'Teks dan LLM', purpose: 'Menulis, menata ide, menerjemahkan, meringkas' },
    image: { name: 'Pembuatan gambar', purpose: 'Ilustrasi, gambar realistis, logo dan desain' },
    video: { name: 'Video', purpose: 'Adegan sinematik dan klip pendek dari teks' },
    audio: { name: 'Audio dan suara', purpose: 'Kloning suara, aransemen, vokal' },
    code: { name: 'Pemrograman', purpose: 'Pelengkapan kode, debugging, prototipe antarmuka' },
    agent: { name: 'Agen dan otomatisasi', purpose: 'Riset web dan otomatisasi alur kerja' },
  },
  vi: {
    text: { name: 'Văn bản và LLM', purpose: 'Viết lách, sắp xếp ý tưởng, dịch, tóm tắt' },
    image: { name: 'Tạo ảnh', purpose: 'Minh họa, ảnh chân thực, logo và thiết kế' },
    video: { name: 'Video', purpose: 'Cảnh quay điện ảnh và clip ngắn từ văn bản' },
    audio: { name: 'Âm thanh và giọng nói', purpose: 'Nhân bản giọng, sáng tác, giọng hát' },
    code: { name: 'Lập trình', purpose: 'Gợi ý code, gỡ lỗi, dựng thử giao diện' },
    agent: { name: 'Tác tử và tự động hóa', purpose: 'Nghiên cứu web và tự động hóa quy trình' },
  },
  th: {
    text: { name: 'ข้อความและโมเดลภาษา', purpose: 'เขียนงาน เรียบเรียงไอเดีย แปล สรุป' },
    image: { name: 'สร้างภาพ', purpose: 'ภาพประกอบ ภาพเสมือนจริง โลโก้และงานออกแบบ' },
    video: { name: 'วิดีโอ', purpose: 'ภาพเคลื่อนไหวและคลิปสั้นจากข้อความ' },
    audio: { name: 'เสียงและดนตรี', purpose: 'โคลนเสียง แต่งเพลง สร้างเสียงร้อง' },
    code: { name: 'เขียนโค้ด', purpose: 'เติมโค้ด แก้บั๊ก ทำต้นแบบหน้าจอ' },
    agent: { name: 'เอเจนต์และงานอัตโนมัติ', purpose: 'ค้นข้อมูลบนเว็บและทำงานอัตโนมัติ' },
  },
}
