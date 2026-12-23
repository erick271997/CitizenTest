import { useSyncExternalStore } from 'react';
import '../Stalyes/Home.css';
import '../Stalyes/Home-idiomas.css'; // debe ir después de Home.css

// Escucha el idioma que el Header pone en <html lang="">
function subscribe(onChange) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  return () => observer.disconnect();
}
const getLang = () => document.documentElement.lang;

const text = {
  en: {
    hero: ['YOUR JOURNEY TO U.S. CITIZENSHIP', 'Prepare for your', 'U.S. Citizenship Test', 'Learn with confidence. Practice at your own pace. Get ready for your citizenship journey with interactive questions and study resources.', 'Start Practicing', 'How It Works'],
    trust: ['Free practice', 'Study at your pace', 'Multiple languages'],
    visual: ['YOUR FUTURE STARTS HERE', 'Knowledge.', 'Opportunity.', 'Citizenship.', 'Keep learning', 'Every question brings you closer.'],
    benefits: [['For Everyone', 'Learn from anywhere in the world.'], ['Study Your Way', 'Practice at your own pace.'], ['Learn Step by Step', 'Review questions and explanations.']],
    practice: ['START YOUR PREPARATION', 'Choose how you want to', 'learn', 'Explore different ways to prepare for your U.S. citizenship civics test.', 'RECOMMENDED'],
    cards: [['Practice Questions', 'Answer individual civics questions, check your answers and learn from your mistakes.', 'Start practicing'], ['Mock Exam', 'Test your knowledge with a practice exam based on the official civics test format.', 'Take a mock exam'], ['Study & Learn', 'Explore civics topics, review answers and improve your knowledge step by step.', 'Start studying']],
    how: ['SIMPLE AND ACCESSIBLE', 'Your preparation starts', 'here', 'Follow three simple steps to begin your learning journey.'],
    steps: [['Choose your language', 'Select your preferred language and explore the study resources.'], ['Learn and practice', 'Study civics questions, review answers and test your knowledge.'], ['Track your progress', 'Review your results and identify the topics you need to improve.']],
    langs: ['LEARN YOUR WAY', 'A platform for', 'everyone', 'Explore learning resources in different languages. Your citizenship journey should be accessible to everyone.'],
    names: ['English', 'Spanish', 'Hindi', 'French', 'Haitian Creole', 'More languages', 'Coming soon'],
    cta: ['YOUR FUTURE STARTS TODAY', 'Take the first step toward your', 'American citizenship journey.', 'Start learning today. Practice at your own pace. No account required.', 'Start Practicing for Free'],
  },
  es: {
    hero: ['TU CAMINO A LA CIUDADANÍA ESTADOUNIDENSE', 'Prepárate para tu', 'examen de ciudadanía', 'Aprende con confianza. Practica a tu ritmo. Prepárate con preguntas interactivas y material de estudio.', 'Empezar a practicar', 'Cómo funciona'],
    trust: ['Práctica gratis', 'Estudia a tu ritmo', 'Varios idiomas'],
    visual: ['TU FUTURO EMPIEZA AQUÍ', 'Conocimiento.', 'Oportunidad.', 'Ciudadanía.', 'Sigue aprendiendo', 'Cada pregunta te acerca más.'],
    benefits: [['Para todos', 'Aprende desde cualquier lugar del mundo.'], ['Estudia a tu manera', 'Practica a tu ritmo.'], ['Aprende paso a paso', 'Repasa preguntas y explicaciones.']],
    practice: ['COMIENZA TU PREPARACIÓN', 'Elige cómo quieres', 'aprender', 'Explora distintas formas de prepararte para el examen de educación cívica.', 'RECOMENDADO'],
    cards: [['Preguntas de práctica', 'Responde preguntas de cívica, revisa tus respuestas y aprende de tus errores.', 'Empezar a practicar'], ['Examen de prueba', 'Pon a prueba tus conocimientos con un examen basado en el formato oficial.', 'Hacer un examen'], ['Estudiar y aprender', 'Explora temas de cívica, repasa respuestas y mejora paso a paso.', 'Empezar a estudiar']],
    how: ['SIMPLE Y ACCESIBLE', 'Tu preparación empieza', 'aquí', 'Sigue tres sencillos pasos para comenzar a aprender.'],
    steps: [['Elige tu idioma', 'Selecciona tu idioma preferido y explora el material de estudio.'], ['Aprende y practica', 'Estudia preguntas de cívica, repasa respuestas y ponte a prueba.'], ['Sigue tu progreso', 'Revisa tus resultados e identifica los temas que debes mejorar.']],
    langs: ['APRENDE A TU MANERA', 'Una plataforma para', 'todos', 'Explora recursos en distintos idiomas. El camino a la ciudadanía debe ser accesible para todos.'],
    names: ['Inglés', 'Español', 'Hindi', 'Francés', 'Criollo haitiano', 'Más idiomas', 'Próximamente'],
    cta: ['TU FUTURO EMPIEZA HOY', 'Da el primer paso en tu', 'camino a la ciudadanía estadounidense.', 'Empieza hoy. Practica a tu ritmo. No necesitas una cuenta.', 'Practicar gratis'],
  },
  fr: {
    hero: ['VOTRE CHEMIN VERS LA CITOYENNETÉ AMÉRICAINE', 'Préparez votre', 'examen de citoyenneté', 'Apprenez en toute confiance, à votre rythme, avec des questions interactives et des ressources d’étude.', 'Commencer', 'Comment ça marche'],
    trust: ['Entraînement gratuit', 'À votre rythme', 'Plusieurs langues'],
    visual: ['VOTRE AVENIR COMMENCE ICI', 'Savoir.', 'Opportunité.', 'Citoyenneté.', 'Continuez', 'Chaque question vous rapproche du but.'],
    benefits: [['Pour tous', 'Apprenez partout dans le monde.'], ['À votre façon', 'Entraînez-vous à votre rythme.'], ['Pas à pas', 'Révisez les questions et les explications.']],
    practice: ['COMMENCEZ VOTRE PRÉPARATION', 'Choisissez comment', 'apprendre', 'Découvrez différentes façons de préparer l’examen d’instruction civique.', 'RECOMMANDÉ'],
    cards: [['Questions d’entraînement', 'Répondez aux questions, vérifiez vos réponses et apprenez de vos erreurs.', 'S’entraîner'], ['Examen blanc', 'Testez vos connaissances avec un examen inspiré du format officiel.', 'Passer un examen blanc'], ['Étudier et apprendre', 'Explorez les thèmes civiques et progressez pas à pas.', 'Étudier']],
    how: ['SIMPLE ET ACCESSIBLE', 'Votre préparation commence', 'ici', 'Suivez trois étapes simples pour commencer.'],
    steps: [['Choisissez votre langue', 'Sélectionnez votre langue et explorez les ressources.'], ['Apprenez et pratiquez', 'Étudiez les questions, révisez les réponses et testez-vous.'], ['Suivez vos progrès', 'Consultez vos résultats et repérez les thèmes à améliorer.']],
    langs: ['APPRENEZ À VOTRE FAÇON', 'Une plateforme pour', 'tous', 'Des ressources en plusieurs langues, pour un parcours accessible à tous.'],
    names: ['Anglais', 'Espagnol', 'Hindi', 'Français', 'Créole haïtien', 'Autres langues', 'Bientôt'],
    cta: ['VOTRE AVENIR COMMENCE AUJOURD’HUI', 'Faites le premier pas vers la', 'citoyenneté américaine.', 'Commencez aujourd’hui, à votre rythme. Aucun compte requis.', 'S’entraîner gratuitement'],
  },
  ht: {
    hero: ['CHEMEN OU POU SITWAYENTE AMERIKEN', 'Prepare pou', 'egzamen sitwayènte a', 'Aprann ak konfyans. Pratike nan pwòp vitès ou ak kesyon entèaktif ak materyèl pou etidye.', 'Kòmanse pratike', 'Kijan li mache'],
    trust: ['Pratik gratis', 'Etidye nan vitès ou', 'Plizyè lang'],
    visual: ['AVNI OU KÒMANSE ISIT', 'Konesans.', 'Opòtinite.', 'Sitwayènte.', 'Kontinye aprann', 'Chak kesyon fè ou pwoche.'],
    benefits: [['Pou tout moun', 'Aprann nenpòt kote nan mond lan.'], ['Etidye jan ou vle', 'Pratike nan pwòp vitès ou.'], ['Aprann etap pa etap', 'Revize kesyon ak eksplikasyon.']],
    practice: ['KÒMANSE PREPARASYON OU', 'Chwazi kijan ou vle', 'aprann', 'Dekouvri diferan fason pou prepare egzamen sivik la.', 'NOU REKÒMANDE'],
    cards: [['Kesyon pratik', 'Reponn kesyon sivik, verifye repons ou epi aprann nan erè ou.', 'Kòmanse pratike'], ['Egzamen pratik', 'Teste konesans ou ak yon egzamen ki baze sou fòma ofisyèl la.', 'Fè yon egzamen'], ['Etidye ak aprann', 'Eksplore sijè sivik yo epi amelyore etap pa etap.', 'Kòmanse etidye']],
    how: ['SENP EPI AKSESIB', 'Preparasyon ou kòmanse', 'isit', 'Swiv twa etap senp pou kòmanse.'],
    steps: [['Chwazi lang ou', 'Chwazi lang ou pito a epi eksplore materyèl yo.'], ['Aprann ak pratike', 'Etidye kesyon yo, revize repons yo epi teste tèt ou.'], ['Swiv pwogrè ou', 'Gade rezilta ou epi jwenn sijè pou amelyore.']],
    langs: ['APRANN JAN OU VLE', 'Yon platfòm pou', 'tout moun', 'Resous nan plizyè lang, pou chemen sitwayènte a aksesib pou tout moun.'],
    names: ['Anglè', 'Panyòl', 'Endi', 'Franse', 'Kreyòl ayisyen', 'Plis lang', 'Byento'],
    cta: ['AVNI OU KÒMANSE JODI A', 'Fè premye pa nan', 'chemen sitwayènte ameriken an.', 'Kòmanse jodi a, nan vitès ou. Ou pa bezwen kont.', 'Pratike gratis'],
  },
  hi: {
    hero: ['अमेरिकी नागरिकता की ओर आपका सफ़र', 'तैयारी करें अपनी', 'अमेरिकी नागरिकता परीक्षा की', 'आत्मविश्वास से, अपनी गति से सीखें। इंटरैक्टिव प्रश्नों और अध्ययन सामग्री से तैयारी करें।', 'अभ्यास शुरू करें', 'यह कैसे काम करता है'],
    trust: ['मुफ़्त अभ्यास', 'अपनी गति से पढ़ें', 'कई भाषाएँ'],
    visual: ['आपका भविष्य यहाँ से शुरू होता है', 'ज्ञान।', 'अवसर।', 'नागरिकता।', 'सीखते रहें', 'हर प्रश्न आपको लक्ष्य के करीब लाता है।'],
    benefits: [['सबके लिए', 'दुनिया में कहीं से भी सीखें।'], ['अपने तरीके से पढ़ें', 'अपनी गति से अभ्यास करें।'], ['कदम-दर-कदम सीखें', 'प्रश्न और व्याख्याएँ दोहराएँ।']],
    practice: ['अपनी तैयारी शुरू करें', 'चुनें कि आप कैसे', 'सीखना चाहते हैं', 'नागरिक शास्त्र परीक्षा की तैयारी के अलग-अलग तरीके देखें।', 'अनुशंसित'],
    cards: [['अभ्यास प्रश्न', 'प्रश्नों के उत्तर दें, जाँचें और अपनी गलतियों से सीखें।', 'अभ्यास शुरू करें'], ['मॉक परीक्षा', 'आधिकारिक प्रारूप पर आधारित परीक्षा से अपना ज्ञान परखें।', 'मॉक परीक्षा दें'], ['पढ़ें और सीखें', 'विषय पढ़ें, उत्तर दोहराएँ और धीरे-धीरे बेहतर बनें।', 'पढ़ाई शुरू करें']],
    how: ['सरल और सुलभ', 'आपकी तैयारी शुरू होती है', 'यहाँ से', 'शुरू करने के लिए तीन आसान कदम अपनाएँ।'],
    steps: [['अपनी भाषा चुनें', 'पसंद की भाषा चुनें और अध्ययन सामग्री देखें।'], ['सीखें और अभ्यास करें', 'प्रश्न पढ़ें, उत्तर दोहराएँ और खुद को परखें।'], ['अपनी प्रगति देखें', 'परिणाम देखें और सुधार वाले विषय पहचानें।']],
    langs: ['अपने तरीके से सीखें', 'एक मंच', 'सबके लिए', 'कई भाषाओं में अध्ययन सामग्री, ताकि नागरिकता का सफ़र सबके लिए आसान हो।'],
    names: ['अंग्रेज़ी', 'स्पेनिश', 'हिन्दी', 'फ़्रेंच', 'हैतियन क्रियोल', 'और भाषाएँ', 'जल्द आ रही हैं'],
    cta: ['आपका भविष्य आज से शुरू होता है', 'पहला कदम बढ़ाएँ अपनी', 'अमेरिकी नागरिकता की ओर।', 'आज ही सीखना शुरू करें। खाते की ज़रूरत नहीं।', 'मुफ़्त अभ्यास करें'],
  },
  ar: {
    hero: ['رحلتك نحو الجنسية الأمريكية', 'استعد من أجل', 'اختبار الجنسية الأمريكية', 'تعلّم بثقة وتدرّب بالسرعة التي تناسبك مع أسئلة تفاعلية ومواد دراسية.', 'ابدأ التدريب', 'كيف يعمل'],
    trust: ['تدريب مجاني', 'ادرس على راحتك', 'لغات متعددة'],
    visual: ['مستقبلك يبدأ هنا', 'المعرفة.', 'الفرصة.', 'المواطنة.', 'واصل التعلّم', 'كل سؤال يقرّبك من هدفك.'],
    benefits: [['للجميع', 'تعلّم من أي مكان في العالم.'], ['ادرس بطريقتك', 'تدرّب بالسرعة التي تناسبك.'], ['تعلّم خطوة بخطوة', 'راجع الأسئلة والشروحات.']],
    practice: ['ابدأ استعدادك', 'اختر كيف تريد أن', 'تتعلّم', 'استكشف طرقًا مختلفة للاستعداد لاختبار التربية المدنية.', 'موصى به'],
    cards: [['أسئلة تدريبية', 'أجب عن الأسئلة وتحقق من إجاباتك وتعلّم من أخطائك.', 'ابدأ التدريب'], ['اختبار تجريبي', 'اختبر معلوماتك بامتحان مبني على الصيغة الرسمية.', 'خذ اختبارًا تجريبيًا'], ['ادرس وتعلّم', 'استكشف المواضيع وراجع الإجابات وتحسّن تدريجيًا.', 'ابدأ الدراسة']],
    how: ['بسيط وسهل', 'استعدادك يبدأ', 'هنا', 'اتبع ثلاث خطوات بسيطة لتبدأ.'],
    steps: [['اختر لغتك', 'حدد لغتك المفضلة واستكشف المواد.'], ['تعلّم وتدرّب', 'ادرس الأسئلة وراجع الإجابات واختبر نفسك.'], ['تابع تقدمك', 'راجع نتائجك وحدد المواضيع التي تحتاج إلى تحسين.']],
    langs: ['تعلّم بطريقتك', 'منصة', 'للجميع', 'موارد بلغات مختلفة لتكون رحلة الجنسية متاحة للجميع.'],
    names: ['الإنجليزية', 'الإسبانية', 'الهندية', 'الفرنسية', 'الكريولية الهايتية', 'لغات أخرى', 'قريبًا'],
    cta: ['مستقبلك يبدأ اليوم', 'اتخذ الخطوة الأولى في', 'رحلتك نحو الجنسية الأمريكية.', 'ابدأ اليوم وتدرّب على راحتك. لا حاجة إلى حساب.', 'تدرّب مجانًا'],
  },
};

const native = [['🇺🇸', 'English'], ['🇪🇸', 'Español'], ['🇮🇳', 'हिन्दी'], ['🇫🇷', 'Français'], ['🇭🇹', 'Kreyòl ayisyen']];
const benefitIcons = ['🌎', '📚', '🎯'];
const cardStyle = [['blue-icon', '✎', '#questions'], ['red-icon', '▤', '#exam'], ['gold-icon', '✦', '#study']];
const stepIcons = ['🌐', '📖', '🏆'];

function Heading({ data }) {
  const [label, title, accent, description] = data;
  return (
    <div className="section-heading">
      <span className="section-label">{label}</span>
      <h2>{title} <span>{accent}</span></h2>
      <p>{description}</p>
    </div>
  );
}

function Home() {
  const lang = useSyncExternalStore(subscribe, getLang, () => 'en');
  const t = text[lang] || text.en;
  const arrow = lang === 'ar' ? '←' : '→';
  const [label, title, accent, description, start, howLink] = t.hero;
  const [small, word1, word2, word3, keep, closer] = t.visual;
  const [ctaLabel, ctaTitle, ctaAccent, ctaText, ctaButton] = t.cta;

  return (
    <main className="home">
      <section className="hero" id="home">
        <div className="hero-container">
          <div className="hero-content">
            <span className="hero-label">{label}</span>
            <h1>{title} <span>{accent}</span></h1>
            <p className="hero-description">{description}</p>
            <div className="hero-buttons">
              <a href="#practice" className="btn-primary">{start} <span>{arrow}</span></a>
              <a href="#how-it-works" className="btn-secondary">{howLink}</a>
            </div>
            <div className="hero-trust">
              {t.trust.map((item) => (
                <div className="trust-item" key={item}>
                  <span className="trust-icon">✓</span>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-visual">
            <div className="hero-image-card">
              <div className="hero-image">
                <div className="image-overlay"></div>
                <div className="image-content">
                  <span className="image-small-title">{small}</span>
                  <h2>{word1}<br />{word2}<br />{word3}</h2>
                </div>
              </div>
              <div className="hero-floating-card">
                <div className="floating-icon">★</div>
                <div><strong>{keep}</strong><p>{closer}</p></div>
              </div>
            </div>
            <div className="hero-decoration"></div>
          </div>
        </div>
      </section>

      <section className="benefits">
        <div className="benefits-container">
          {t.benefits.map(([name, info], i) => (
            <div className="benefit-item" key={i}>
              <span className="benefit-icon">{benefitIcons[i]}</span>
              <div><h3>{name}</h3><p>{info}</p></div>
            </div>
          ))}
        </div>
      </section>

      <section className="practice-section" id="practice">
        <div className="section-container">
          <Heading data={t.practice} />
          <div className="practice-grid">
            {t.cards.map(([name, info, link], i) => (
              <article className={`practice-card ${i === 1 ? 'featured-card' : ''}`} key={i}>
                {i === 1 && <span className="popular-label">{t.practice[4]}</span>}
                <div className={`practice-icon ${cardStyle[i][0]}`}><span>{cardStyle[i][1]}</span></div>
                <h3>{name}</h3>
                <p>{info}</p>
                <a href={cardStyle[i][2]} className="card-link">{link} {arrow}</a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="how-section" id="how-it-works">
        <div className="section-container">
          <Heading data={t.how} />
          <div className="steps-grid">
            {t.steps.map(([name, info], i) => (
              <article className="step-card" key={i}>
                <span className="step-number">0{i + 1}</span>
                <div className="step-icon">{stepIcons[i]}</div>
                <h3>{name}</h3>
                <p>{info}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="languages-section" id="languages">
        <div className="section-container">
          <Heading data={t.langs} />
          <div className="languages-grid">
            {native.map(([flag, own], i) => (
              <div className="language-card" key={own}>
                <span>{flag}</span>
                <div><h3>{t.names[i]}</h3><p>{own}</p></div>
              </div>
            ))}
            <div className="language-card">
              <span>🌍</span>
              <div><h3>{t.names[5]}</h3><p>{t.names[6]}</p></div>
            </div>
          </div>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-container">
          <div className="cta-content">
            <span className="cta-label">{ctaLabel}</span>
            <h2>{ctaTitle} <span>{ctaAccent}</span></h2>
            <p>{ctaText}</p>
            <a href="#practice" className="cta-button">{ctaButton} {arrow}</a>
          </div>
          <div className="cta-decoration">★</div>
        </div>
      </section>
    </main>
  );
}

export default Home;