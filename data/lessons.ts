export const lessonMaterials: Record<string, any> = {
  'jp-basics': {
    title: 'Japanese Foundations: Hiragana',
    content: `
      <h2>The Foundation of Japanese</h2>
      <p>Japanese consists of three scripts: Hiragana, Katakana, and Kanji. Hiragana is the first script every learner must master.</p>
      
      <div class="grid grid-cols-5 gap-4 my-8">
        <div class="bg-brand-beige p-6 rounded-2xl text-center">
            <span class="text-4xl block mb-2">あ</span>
            <span class="text-xs font-bold text-brand-pink uppercase tracking-widest">A</span>
        </div>
        <div class="bg-brand-beige p-6 rounded-2xl text-center">
            <span class="text-4xl block mb-2">い</span>
            <span class="text-xs font-bold text-brand-pink uppercase tracking-widest">I</span>
        </div>
        <div class="bg-brand-beige p-6 rounded-2xl text-center">
            <span class="text-4xl block mb-2">う</span>
            <span class="text-xs font-bold text-brand-pink uppercase tracking-widest">U</span>
        </div>
        <div class="bg-brand-beige p-6 rounded-2xl text-center">
            <span class="text-4xl block mb-2">え</span>
            <span class="text-xs font-bold text-brand-pink uppercase tracking-widest">E</span>
        </div>
        <div class="bg-brand-beige p-6 rounded-2xl text-center">
            <span class="text-4xl block mb-2">お</span>
            <span class="text-xs font-bold text-brand-pink uppercase tracking-widest">O</span>
        </div>
      </div>
      
      <h3>Grammar Point: Particles</h3>
      <p>Particles follow words to indicate their grammatical role. The particle <strong>は (wa)</strong> is the topic marker.</p>
      <div class="bg-brand-soft-pink/30 p-6 rounded-3xl border-l-4 border-brand-pink my-6 font-serif italic text-lg italic tracking-tight">
        "Watashi wa Gakusei desu" (I am a student)
      </div>
    `
  },
  'kr-basics': {
    title: 'Korean Foundations: Hangeul',
    content: `
      <h2>The Scientific Script</h2>
      <p>Hangeul is widely considered one of the most logical alphabets in the world. Created by King Sejong the Great, it was designed to be easy to learn.</p>
      
      <div class="grid grid-cols-3 gap-6 my-8">
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-brand-pink/10">
            <h4 class="text-3xl font-bold mb-2">ㄱ</h4>
            <p class="text-sm text-brand-dark/50 italic underline decoration-brand-pink/30">G/K Sound</p>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-brand-pink/10">
            <h4 class="text-3xl font-bold mb-2">ㄴ</h4>
            <p class="text-sm text-brand-dark/50 italic underline decoration-brand-pink/30">N Sound</p>
        </div>
        <div class="bg-white p-6 rounded-3xl shadow-sm border border-brand-pink/10">
            <h4 class="text-3xl font-bold mb-2">ㄷ</h4>
            <p class="text-sm text-brand-dark/50 italic underline decoration-brand-pink/30">D/T Sound</p>
        </div>
      </div>
      
      <h3>Essential Vocabulary</h3>
      <ul class="space-y-4">
        <li class="flex justify-between border-b border-brand-pink/5 pb-2">
            <span class="font-bold">Annyeong haseyo</span>
            <span class="text-brand-dark/50 italic italic tracking-tight">Hello (Formal)</span>
        </li>
        <li class="flex justify-between border-b border-brand-pink/5 pb-2">
            <span class="font-bold">Gamsahamnida</span>
            <span class="text-brand-dark/50 italic italic tracking-tight">Thank you</span>
        </li>
      </ul>
    `
  }
};
