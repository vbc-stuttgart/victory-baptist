import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

const fastingTypes = [
  {
    title: 'Vollfasten',
    text: 'Du verzichtest für die Zeit des Fastens ganz auf feste Nahrung und trinkst nur Wasser oder ungesüßten Tee.',
  },
  {
    title: 'Teilfasten',
    text: 'Du lässt einzelne Mahlzeiten aus, zum Beispiel das Mittagessen, und nutzt diese Zeit bewusst zum Gebet.',
  },
  {
    title: 'Daniel-Fasten',
    text: 'Du isst nur einfache Kost wie Gemüse, Obst, Hülsenfrüchte und Wasser und verzichtest auf Fleisch, Süßigkeiten und besondere Genüsse (vgl. Daniel 1,12 und Daniel 10,3).',
  },
  {
    title: 'Verzicht auf anderes',
    text: 'Wer aus gesundheitlichen Gründen nicht auf Nahrung verzichten kann, kann stattdessen auf etwas anderes verzichten, etwa auf Medien, Handy oder Fernsehen, und diese Zeit dem Herrn widmen.',
  },
];

const prayerFocus = [
  'Dank für Gottes Güte, Treue und Bewahrung im vergangenen Jahr 2026',
  'Buße und ein neues Hingeben an den Herrn',
  'Das neue Jahr 2027: dass wir es ganz in Gottes Hände legen',
  'Unsere Familien, Ehen, Kinder und Jugendlichen',
  'Heilung und Trost für Kranke, Schwache und Trauernde',
  'Unsere Gemeinde, ihre Leitung und alle Dienste',
  'Die Missionare, die wir unterstützen, und die Menschen, die Jesus noch nicht kennen',
];

const practicalTips = [
  'Bereite dich innerlich vor: Überlege dir, wofür du beten möchtest, und schreibe deine Gebetsanliegen auf.',
  'Trinke ausreichend Wasser oder ungesüßten Tee.',
  'Nutze die Zeit, die du sonst mit Essen verbringst, für Gebet, Bibellesen und Lobpreis.',
  'Halte dein Fasten im Stillen vor Gott und mache kein Aufsehen darum (Matthäus 6,16-18).',
  'Plane Ruhepausen ein und vermeide anstrengende körperliche Tätigkeiten.',
];

export default function FastenContent() {
  return (
    <div lang="de">
      {/* Page header */}
      <section className="bg-church-navy section-padding pt-40">
        <div className="container-base text-center">
          <AnimatedSection>
            <span className="section-label block mb-4 text-church-gold">Fasten- und Gebetszeit</span>
            <h1 className="text-white text-5xl md:text-6xl mb-6">Fasten und Gebet</h1>
            <p className="font-lora italic text-white/80 text-xl max-w-2xl mx-auto text-balance">
              Gemeinsam das Jahr mit Gebet und Fasten vor dem Herrn abschließen.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Schedule */}
      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Ablauf</span>
            <h2 className="text-balance mb-6">Unsere Fasten- und Gebetszeit</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Wir laden dich herzlich ein, diese Zeit gemeinsam mit uns vor Gott zu verbringen.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="bg-church-navy text-white rounded-2xl p-8 md:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 border-b border-white/10 pb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Beginn
                </span>
                <span className="font-sans text-white">
                  <strong className="font-medium">Mittwoch, 30. Dezember 2026, um 14:00 Uhr</strong>
                  <br />
                  <span className="text-white/70">Beginn der Fasten- und Gebetszeit</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 border-b border-white/10 pb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Abschluss
                </span>
                <span className="font-sans text-white">
                  <strong className="font-medium">Donnerstag, 31. Dezember 2026, um 16:00 Uhr</strong>
                  <br />
                  <span className="text-white/70">Gebets- und Lobpreistreffen in Stuttgart-Vaihingen</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Ort
                </span>
                <span className="font-sans text-white">
                  Victory Baptist Church Stuttgart
                  <br />
                  Schulze-Delitzsch-Straße 30, 70565 Stuttgart
                </span>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Purpose */}
      <SectionWrapper bg="white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Warum wir fasten</span>
            <h2 className="text-balance mb-6">Gott suchen mit ganzem Herzen</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed mb-5">
              Fasten bedeutet, für eine bestimmte Zeit freiwillig auf Nahrung oder auf etwas anderes zu
              verzichten, um sich ganz auf Gott auszurichten. Es geht nicht darum, Gott zu etwas zu
              zwingen, sondern darum, ihm näher zu kommen, unser Herz zu demütigen und ihm unsere
              Anliegen im Gebet hinzulegen.
            </p>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Am Ende eines Jahres ist das eine gute Gelegenheit, Gott für seine Güte zu danken, Buße zu
              tun und das neue Jahr bewusst mit ihm zu beginnen.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <blockquote className="bible-quote text-lg md:text-xl leading-relaxed mb-3 text-center">
              Wenn ihr fastet, sollt ihr nicht sauer sehen wie die Heuchler; denn sie verstellen ihr
              Angesicht, auf daß sie vor den Leuten scheinen mit ihrem Fasten. Wahrlich ich sage euch:
              Sie haben ihren Lohn dahin. Wenn du aber fastest, so salbe dein Haupt und wasche dein
              Angesicht, auf daß du nicht scheinest vor den Leuten mit deinem Fasten, sondern vor
              deinem Vater, welcher verborgen ist; und dein Vater, der in das Verborgene sieht, wird
              dir&apos;s vergelten öffentlich.
            </blockquote>
            <p className="font-sans text-sm uppercase tracking-widest text-church-gold text-center">
              Matthäus 6,16-18 (Luther 1545)
            </p>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Types */}
      <SectionWrapper bg="cream">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Wie kann ich fasten?</span>
            <h2 className="text-balance mb-6">Verschiedene Arten des Fastens</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Jeder darf vor Gott entscheiden, wie er fastet. Wichtig ist nicht die Art des Fastens,
              sondern ein Herz, das Gott sucht.
            </p>
          </AnimatedSection>
          <div className="grid gap-6 md:grid-cols-2">
            {fastingTypes.map((t, i) => (
              <AnimatedSection key={t.title} delay={0.05 * i}>
                <div className="h-full bg-white rounded-2xl p-7 shadow-sm">
                  <h3 className="font-serif font-semibold text-xl text-church-navy mb-3">{t.title}</h3>
                  <p className="font-sans text-church-gray leading-relaxed">{t.text}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </SectionWrapper>

      {/* Practical tips and health */}
      <SectionWrapper bg="white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Praktische Hinweise</span>
            <h2 className="text-balance mb-6">So kannst du dich vorbereiten</h2>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <ul className="space-y-4 mb-10">
              {practicalTips.map((tip) => (
                <li key={tip} className="flex gap-3 font-sans text-church-gray text-base md:text-lg leading-relaxed">
                  <span className="mt-2.5 h-2 w-2 shrink-0 rounded-full bg-church-gold" aria-hidden="true" />
                  <span>{tip}</span>
                </li>
              ))}
            </ul>
          </AnimatedSection>
          <AnimatedSection delay={0.2}>
            <div className="rounded-2xl border-l-4 border-church-gold bg-church-cream p-6 md:p-8">
              <h3 className="font-serif font-semibold text-xl text-church-navy mb-3">Hinweis zur Gesundheit</h3>
              <p className="font-sans text-church-gray leading-relaxed">
                Wer eine Erkrankung hat, regelmäßig Medikamente einnimmt, schwanger ist oder stillt, oder
                wer älter ist, sollte vor dem Fasten ärztlichen Rat einholen. Kinder und Jugendliche
                sollten nicht ohne Rücksprache mit ihren Eltern fasten. Niemand muss aus Pflichtgefühl
                fasten: Wer nicht auf Nahrung verzichten kann, kann trotzdem mitbeten oder auf etwas
                anderes verzichten.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Prayer focus */}
      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Gebetsanliegen</span>
            <h2 className="text-balance mb-6">Wofür wir beten können</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Diese Vorschläge können dir helfen, deine Gebetszeit zu gestalten:
            </p>
          </AnimatedSection>
          <AnimatedSection delay={0.1}>
            <ol className="space-y-4">
              {prayerFocus.map((item, i) => (
                <li key={item} className="flex gap-4 font-sans text-church-gray text-base md:text-lg leading-relaxed">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-church-navy font-sans text-sm font-medium text-church-gold">
                    {i + 1}
                  </span>
                  <span className="pt-0.5">{item}</span>
                </li>
              ))}
            </ol>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Ending the fast */}
      <SectionWrapper bg="white">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Das Fasten beenden</span>
            <h2 className="text-balance mb-6">Gemeinsamer Abschluss</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed mb-5">
              Wir beenden unsere Fasten- und Gebetszeit am{' '}
              <strong className="text-church-navy">Donnerstag, 31. Dezember 2026, um 16:00 Uhr</strong> mit
              einem Gebets- und Lobpreistreffen in Stuttgart-Vaihingen (Schulze-Delitzsch-Straße 30,
              70565 Stuttgart). Dort danken wir Gott gemeinsam, loben ihn und legen das neue Jahr in
              seine Hände.
            </p>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Beende dein Fasten behutsam: Beginne mit einer leichten Mahlzeit und iss zunächst kleine
              Portionen, damit sich dein Körper wieder an die Nahrung gewöhnen kann. Brich dein Fasten
              mit Freude und Dankbarkeit.
            </p>
          </AnimatedSection>
        </div>
      </SectionWrapper>
    </div>
  );
}
