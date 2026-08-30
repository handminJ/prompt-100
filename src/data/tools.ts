import type { CategoryId } from './categories'

export type Pricing = 'free' | 'freemium' | 'paid'

export interface Tool {
  id: string
  /** 제품명은 번역하지 않는다. 고유명사이고 검색어로도 그대로 쓰인다. */
  name: string
  maker: string
  category: CategoryId
  pricing: Pricing
  url: string
  /** 검색 인덱스로 쓰는 영문 키워드 */
  tags: string[]
}

const t = (
  id: string,
  name: string,
  maker: string,
  category: CategoryId,
  pricing: Pricing,
  url: string,
  tags: string[],
): Tool => ({ id, name, maker, category, pricing, url, tags })

export const TOOLS: Tool[] = [
  // 텍스트와 LLM (18)
  t('chatgpt', 'ChatGPT', 'OpenAI', 'text', 'freemium', 'https://chatgpt.com', ['llm', 'chat', 'writing', 'reasoning', 'canvas']),
  t('claude', 'Claude', 'Anthropic', 'text', 'freemium', 'https://claude.ai', ['llm', 'chat', 'long context', 'writing', 'artifacts']),
  t('gemini', 'Gemini', 'Google', 'text', 'freemium', 'https://gemini.google.com', ['llm', 'multimodal', 'search', 'workspace']),
  t('deepseek', 'DeepSeek', 'DeepSeek', 'text', 'freemium', 'https://chat.deepseek.com', ['llm', 'open weights', 'reasoning', 'math', 'low cost']),
  t('llama', 'Llama', 'Meta', 'text', 'free', 'https://www.llama.com', ['llm', 'open weights', 'self hosting', 'fine tuning']),
  t('mistral', 'Mistral', 'Mistral AI', 'text', 'freemium', 'https://mistral.ai', ['llm', 'open weights', 'europe', 'function calling']),
  t('grok', 'Grok', 'xAI', 'text', 'freemium', 'https://grok.com', ['llm', 'realtime', 'social', 'reasoning']),
  t('qwen', 'Qwen', 'Alibaba', 'text', 'freemium', 'https://chat.qwen.ai', ['llm', 'open weights', 'multilingual', 'coding']),
  t('kimi', 'Kimi', 'Moonshot AI', 'text', 'freemium', 'https://www.kimi.com', ['llm', 'long context', 'agent', 'open weights']),
  t('microsoft-copilot', 'Microsoft Copilot', 'Microsoft', 'text', 'freemium', 'https://copilot.microsoft.com', ['llm', 'office', 'excel', 'enterprise']),
  t('cohere', 'Cohere Command', 'Cohere', 'text', 'paid', 'https://cohere.com', ['llm', 'rag', 'enterprise', 'retrieval', 'api']),
  t('nova', 'Amazon Nova', 'Amazon', 'text', 'paid', 'https://aws.amazon.com/ai/generative-ai/nova', ['llm', 'bedrock', 'aws', 'multimodal']),
  t('glm', 'GLM', 'Zhipu AI', 'text', 'freemium', 'https://chat.z.ai', ['llm', 'open weights', 'agent', 'coding']),
  t('hyperclova', 'HyperCLOVA X', 'Naver', 'text', 'freemium', 'https://clova.ai', ['llm', 'korean', 'sovereign', 'enterprise']),
  t('exaone', 'EXAONE', 'LG AI Research', 'text', 'free', 'https://www.lgresearch.ai/exaone', ['llm', 'open weights', 'korean', 'research']),
  t('poe', 'Poe', 'Quora', 'text', 'freemium', 'https://poe.com', ['llm', 'aggregator', 'bots', 'comparison']),
  t('openrouter', 'OpenRouter', 'OpenRouter', 'text', 'freemium', 'https://openrouter.ai', ['llm', 'api', 'routing', 'fallback', 'aggregator']),
  t('gemma', 'Gemma', 'Google', 'text', 'free', 'https://ai.google.dev/gemma', ['llm', 'open weights', 'small model', 'on device']),

  // 이미지 생성 (16)
  t('midjourney', 'Midjourney', 'Midjourney', 'image', 'paid', 'https://www.midjourney.com', ['image', 'illustration', 'concept art', 'style reference']),
  t('dalle', 'DALL-E 3', 'OpenAI', 'image', 'freemium', 'https://openai.com/dall-e-3', ['image', 'text rendering', 'chat integrated']),
  t('flux', 'Flux', 'Black Forest Labs', 'image', 'freemium', 'https://blackforestlabs.ai', ['image', 'open weights', 'photoreal', 'typography']),
  t('ideogram', 'Ideogram', 'Ideogram', 'image', 'freemium', 'https://ideogram.ai', ['image', 'typography', 'logo', 'poster']),
  t('stable-diffusion', 'Stable Diffusion', 'Stability AI', 'image', 'free', 'https://stability.ai', ['image', 'open weights', 'lora', 'controlnet', 'local']),
  t('imagen', 'Imagen', 'Google DeepMind', 'image', 'paid', 'https://deepmind.google/models/imagen', ['image', 'photoreal', 'text rendering', 'api']),
  t('adobe-firefly', 'Adobe Firefly', 'Adobe', 'image', 'freemium', 'https://firefly.adobe.com', ['image', 'commercial safe', 'photoshop', 'generative fill']),
  t('leonardo', 'Leonardo', 'Leonardo AI', 'image', 'freemium', 'https://leonardo.ai', ['image', 'game asset', 'model training', 'canvas']),
  t('recraft', 'Recraft', 'Recraft', 'image', 'freemium', 'https://www.recraft.ai', ['image', 'vector', 'svg', 'brand style', 'icon']),
  t('krea', 'Krea', 'Krea AI', 'image', 'freemium', 'https://www.krea.ai', ['image', 'realtime', 'upscale', 'enhance', 'canvas']),
  t('comfyui', 'ComfyUI', 'Comfy Org', 'image', 'free', 'https://www.comfy.org', ['image', 'node graph', 'workflow', 'local', 'pipeline']),
  t('canva-magic', 'Canva Magic Studio', 'Canva', 'image', 'freemium', 'https://www.canva.com/magic-studio', ['design', 'template', 'presentation', 'social']),
  t('photoroom', 'PhotoRoom', 'PhotoRoom', 'image', 'freemium', 'https://www.photoroom.com', ['image', 'product photo', 'background', 'ecommerce']),
  t('magnific', 'Magnific', 'Freepik', 'image', 'paid', 'https://magnific.ai', ['image', 'upscale', 'detail', 'relight']),
  t('seedream', 'Seedream', 'ByteDance', 'image', 'freemium', 'https://seed.bytedance.com', ['image', 'photoreal', 'chinese text', 'editing']),
  t('playground', 'Playground', 'Playground AI', 'image', 'freemium', 'https://playground.com', ['image', 'graphics', 'canvas', 'batch']),

  // 영상 제작 (16)
  t('sora', 'Sora', 'OpenAI', 'video', 'paid', 'https://sora.com', ['video', 'text to video', 'storyboard', 'remix']),
  t('runway', 'Runway', 'Runway', 'video', 'freemium', 'https://runwayml.com', ['video', 'editing', 'motion brush', 'camera control']),
  t('veo', 'Veo', 'Google DeepMind', 'video', 'paid', 'https://deepmind.google/models/veo', ['video', 'native audio', 'cinematic', 'text to video']),
  t('pika', 'Pika', 'Pika Labs', 'video', 'freemium', 'https://pika.art', ['video', 'short form', 'effects', 'image to video']),
  t('kling', 'Kling', 'Kuaishou', 'video', 'freemium', 'https://klingai.com', ['video', 'motion', 'long clip', 'lip sync']),
  t('luma', 'Luma Dream Machine', 'Luma AI', 'video', 'freemium', 'https://lumalabs.ai/dream-machine', ['video', 'camera motion', 'keyframe', 'fast']),
  t('hailuo', 'Hailuo', 'MiniMax', 'video', 'freemium', 'https://hailuoai.video', ['video', 'motion', 'character', 'cheap']),
  t('wan', 'Wan', 'Alibaba', 'video', 'free', 'https://wan.video', ['video', 'open weights', 'local', 'image to video']),
  t('seedance', 'Seedance', 'ByteDance', 'video', 'paid', 'https://seed.bytedance.com/seedance', ['video', 'multi shot', 'camera', 'consistency']),
  t('vidu', 'Vidu', 'Shengshu', 'video', 'freemium', 'https://www.vidu.com', ['video', 'reference to video', 'character consistency', 'anime']),
  t('hedra', 'Hedra', 'Hedra', 'video', 'freemium', 'https://www.hedra.com', ['video', 'talking head', 'character', 'audio driven']),
  t('heygen', 'HeyGen', 'HeyGen', 'video', 'freemium', 'https://www.heygen.com', ['avatar', 'translation', 'marketing', 'lip sync']),
  t('synthesia', 'Synthesia', 'Synthesia', 'video', 'paid', 'https://www.synthesia.io', ['avatar', 'training video', 'enterprise', 'localisation']),
  t('descript', 'Descript', 'Descript', 'video', 'freemium', 'https://www.descript.com', ['editing', 'transcript', 'podcast', 'filler word']),
  t('captions', 'Captions', 'Captions', 'video', 'freemium', 'https://www.captions.ai', ['subtitle', 'short form', 'mobile', 'eye contact']),
  t('opus-clip', 'OpusClip', 'Opus', 'video', 'freemium', 'https://www.opus.pro', ['repurposing', 'short form', 'clip', 'youtube']),

  // 오디오와 음성 (12)
  t('elevenlabs', 'ElevenLabs', 'ElevenLabs', 'audio', 'freemium', 'https://elevenlabs.io', ['voice', 'tts', 'voice clone', 'dubbing']),
  t('suno', 'Suno', 'Suno', 'audio', 'freemium', 'https://suno.com', ['music', 'songwriting', 'vocals', 'lyrics']),
  t('udio', 'Udio', 'Udio', 'audio', 'freemium', 'https://www.udio.com', ['music', 'vocals', 'extend', 'remix']),
  t('stable-audio', 'Stable Audio', 'Stability AI', 'audio', 'freemium', 'https://stableaudio.com', ['music', 'sound effect', 'loop', 'royalty free']),
  t('whisper', 'Whisper', 'OpenAI', 'audio', 'free', 'https://openai.com/index/whisper', ['stt', 'transcription', 'open weights', 'subtitle']),
  t('assemblyai', 'AssemblyAI', 'AssemblyAI', 'audio', 'freemium', 'https://www.assemblyai.com', ['stt', 'api', 'diarisation', 'summary']),
  t('cartesia', 'Cartesia', 'Cartesia', 'audio', 'freemium', 'https://cartesia.ai', ['tts', 'low latency', 'voice agent', 'realtime']),
  t('murf', 'Murf', 'Murf AI', 'audio', 'freemium', 'https://murf.ai', ['tts', 'voice over', 'corporate', 'studio']),
  t('play-ht', 'PlayAI', 'PlayAI', 'audio', 'freemium', 'https://play.ht', ['tts', 'voice clone', 'api', 'voice agent']),
  t('typecast', 'Typecast', 'Typecast', 'audio', 'freemium', 'https://typecast.ai', ['tts', 'korean', 'emotion', 'character voice']),
  t('adobe-podcast', 'Adobe Podcast', 'Adobe', 'audio', 'freemium', 'https://podcast.adobe.com', ['audio repair', 'noise', 'mic quality', 'podcast']),
  t('moises', 'Moises', 'Moises', 'audio', 'freemium', 'https://moises.ai', ['stem separation', 'practice', 'key change', 'musician']),

  // 코딩과 개발 (21)
  t('github-copilot', 'GitHub Copilot', 'GitHub', 'code', 'freemium', 'https://github.com/features/copilot', ['code', 'autocomplete', 'ide', 'pull request']),
  t('cursor', 'Cursor', 'Anysphere', 'code', 'freemium', 'https://cursor.com', ['code', 'editor', 'refactoring', 'codebase', 'agent']),
  t('claude-code', 'Claude Code', 'Anthropic', 'code', 'paid', 'https://claude.com/product/claude-code', ['code', 'terminal', 'agent', 'refactoring', 'test']),
  t('codex', 'Codex', 'OpenAI', 'code', 'paid', 'https://openai.com/codex', ['code', 'agent', 'cloud', 'parallel task', 'terminal']),
  t('windsurf', 'Windsurf', 'Codeium', 'code', 'freemium', 'https://windsurf.com', ['code', 'editor', 'agent', 'multi file']),
  t('gemini-cli', 'Gemini CLI', 'Google', 'code', 'freemium', 'https://github.com/google-gemini/gemini-cli', ['code', 'terminal', 'agent', 'open source']),
  t('cline', 'Cline', 'Cline', 'code', 'free', 'https://cline.bot', ['code', 'vscode', 'agent', 'open source', 'byok']),
  t('aider', 'Aider', 'Aider', 'code', 'free', 'https://aider.chat', ['code', 'terminal', 'git', 'open source', 'commit']),
  t('continue', 'Continue', 'Continue', 'code', 'free', 'https://continue.dev', ['code', 'open source', 'ide', 'custom model', 'local']),
  t('v0', 'v0', 'Vercel', 'code', 'freemium', 'https://v0.dev', ['ui', 'react', 'tailwind', 'prototyping', 'frontend']),
  t('bolt', 'Bolt', 'StackBlitz', 'code', 'freemium', 'https://bolt.new', ['ui', 'full stack', 'browser', 'prototyping', 'deploy']),
  t('lovable', 'Lovable', 'Lovable', 'code', 'freemium', 'https://lovable.dev', ['app builder', 'supabase', 'full stack', 'no code']),
  t('replit-agent', 'Replit Agent', 'Replit', 'code', 'freemium', 'https://replit.com', ['app builder', 'cloud ide', 'deploy', 'database']),
  t('devin', 'Devin', 'Cognition', 'code', 'paid', 'https://devin.ai', ['agent', 'autonomous', 'migration', 'parallel', 'enterprise']),
  t('jetbrains-ai', 'JetBrains AI', 'JetBrains', 'code', 'freemium', 'https://www.jetbrains.com/ai', ['code', 'ide', 'refactoring', 'intellij', 'inspection']),
  t('amazon-q', 'Amazon Q Developer', 'AWS', 'code', 'freemium', 'https://aws.amazon.com/q/developer', ['code', 'aws', 'java upgrade', 'security scan']),
  t('tabnine', 'Tabnine', 'Tabnine', 'code', 'freemium', 'https://www.tabnine.com', ['code', 'autocomplete', 'on premise', 'privacy', 'enterprise']),
  t('qodo', 'Qodo', 'Qodo', 'code', 'freemium', 'https://www.qodo.ai', ['test', 'code review', 'coverage', 'pull request']),
  t('coderabbit', 'CodeRabbit', 'CodeRabbit', 'code', 'freemium', 'https://www.coderabbit.ai', ['code review', 'pull request', 'ci', 'comment']),
  t('warp', 'Warp', 'Warp', 'code', 'freemium', 'https://www.warp.dev', ['terminal', 'agent', 'shell', 'workflow', 'devops']),
  t('agent-qa', 'Agent QA', 'Vostride', 'code', 'free', 'https://vostride.com', ['testing', 'quality assurance', 'regression', 'mcp', 'browser']),

  // 자동화와 에이전트 (18)
  t('perplexity', 'Perplexity', 'Perplexity AI', 'agent', 'freemium', 'https://www.perplexity.ai', ['search', 'research', 'citation', 'realtime']),
  t('notion-ai', 'Notion AI', 'Notion', 'agent', 'paid', 'https://www.notion.com/product/ai', ['notes', 'wiki', 'summary', 'meeting']),
  t('make', 'Make', 'Make', 'agent', 'freemium', 'https://www.make.com', ['automation', 'no code', 'workflow', 'scenario']),
  t('zapier', 'Zapier', 'Zapier', 'agent', 'freemium', 'https://zapier.com', ['automation', 'no code', 'trigger', 'integration']),
  t('n8n', 'n8n', 'n8n', 'agent', 'freemium', 'https://n8n.io', ['automation', 'self hosting', 'workflow', 'open source']),
  t('manus', 'Manus', 'Manus AI', 'agent', 'paid', 'https://manus.im', ['agent', 'autonomous', 'browser', 'deliverable']),
  t('genspark', 'Genspark', 'Genspark', 'agent', 'freemium', 'https://www.genspark.ai', ['agent', 'search', 'slides', 'call', 'sheet']),
  t('dify', 'Dify', 'Dify', 'agent', 'freemium', 'https://dify.ai', ['llmops', 'rag', 'workflow', 'open source', 'self hosting']),
  t('flowise', 'Flowise', 'Flowise', 'agent', 'free', 'https://flowiseai.com', ['llmops', 'node graph', 'rag', 'open source', 'chatbot']),
  t('gumloop', 'Gumloop', 'Gumloop', 'agent', 'freemium', 'https://www.gumloop.com', ['automation', 'ai workflow', 'scraping', 'bulk']),
  t('gamma', 'Gamma', 'Gamma', 'agent', 'freemium', 'https://gamma.app', ['presentation', 'deck', 'webpage', 'document']),
  t('napkin', 'Napkin', 'Napkin AI', 'agent', 'freemium', 'https://www.napkin.ai', ['diagram', 'visual', 'text to graphic', 'slide']),
  t('elicit', 'Elicit', 'Elicit', 'agent', 'freemium', 'https://elicit.com', ['research', 'paper', 'systematic review', 'extraction']),
  t('consensus', 'Consensus', 'Consensus', 'agent', 'freemium', 'https://consensus.app', ['research', 'paper', 'evidence', 'meta analysis']),
  t('otter', 'Otter', 'Otter.ai', 'agent', 'freemium', 'https://otter.ai', ['meeting', 'transcription', 'action item', 'calendar']),
  t('granola', 'Granola', 'Granola', 'agent', 'freemium', 'https://www.granola.ai', ['meeting', 'notes', 'mac', 'no bot']),
  t('glean', 'Glean', 'Glean', 'agent', 'paid', 'https://www.glean.com', ['enterprise search', 'knowledge', 'permission', 'assistant']),
  t('copilot-studio', 'Copilot Studio', 'Microsoft', 'agent', 'paid', 'https://www.microsoft.com/microsoft-copilot/microsoft-copilot-studio', ['agent builder', 'enterprise', 'teams', 'low code']),
]

export const TOOL_BY_ID = new Map(TOOLS.map((tool) => [tool.id, tool]))
