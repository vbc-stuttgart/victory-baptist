import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

const fastingTypes = [
  {
    title: 'Full Fast',
    text: 'You go without all solid food for the duration of the fast and drink only water or unsweetened tea.',
  },
  {
    title: 'Partial Fast',
    text: 'You skip certain meals, such as lunch, and set that time aside for prayer.',
  },
  {
    title: 'Daniel Fast',
    text: 'You have only simple foods and drink, such as vegetables, fruit, legumes, and water, and avoid meat, sweets, and other treats (see Daniel 1:12 and Daniel 10:3).',
  },
  {
    title: 'Other Forms of Fasting',
    text: 'If you cannot give up food for health reasons, you can give up something else instead, such as media, your phone, or television, and devote that time to the Lord.',
  },
];

const prayerFocus = [
  'Thanksgiving for God\'s goodness, faithfulness, and protection throughout 2026',
  'Repentance and renewed dedication to the Lord',
  'The new year 2027: committing it completely into God\'s hands',
  'Our families, marriages, children, and young people',
  'Healing and comfort for the sick, the weary, and those who are grieving',
  'Our church, its leadership, and all of its ministries',
  'The missionaries we support and those who do not yet know Jesus',
];

const practicalTips = [
  'Prepare your heart: think about what you want to pray for and write down your prayer requests.',
  'Drink plenty of water or unsweetened tea.',
  'Use the time you would normally spend eating for prayer, Bible reading, and praise.',
  'Keep your fast between you and God, and do not draw attention to it (Matthew 6:16-18).',
  'Make time to rest and avoid strenuous physical activity.',
];

export default function FastingContent() {
  return (
    <div lang="en">
      {/* Page header */}
      <section className="bg-church-navy section-padding pt-40">
        <div className="container-base text-center">
          <AnimatedSection>
            <span className="section-label block mb-4 text-church-gold">Time of Fasting and Prayer</span>
            <h1 className="text-white text-5xl md:text-6xl mb-6">Fasting and Prayer</h1>
            <p className="font-lora italic text-white/80 text-xl max-w-2xl mx-auto text-balance">
              Closing the year together in prayer and fasting before the Lord.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Schedule */}
      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Schedule</span>
            <h2 className="text-balance mb-6">Our Time of Fasting and Prayer</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              We warmly invite you to join us during this time of seeking God.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="bg-church-navy text-white rounded-2xl p-8 md:p-10 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 border-b border-white/10 pb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Begins
                </span>
                <span className="font-sans text-white">
                  <strong className="font-medium">Wednesday, 30 December 2026, at 14:00</strong>
                  <br />
                  <span className="text-white/70">Our time of fasting and prayer begins</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6 border-b border-white/10 pb-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Ends
                </span>
                <span className="font-sans text-white">
                  <strong className="font-medium">Thursday, 31 December 2026, at 16:00</strong>
                  <br />
                  <span className="text-white/70">Prayer and praise meeting in Stuttgart-Vaihingen</span>
                </span>
              </div>
              <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-6">
                <span className="font-sans text-xs uppercase tracking-widest text-church-gold w-32 shrink-0 pt-1">
                  Location
                </span>
                <span className="font-sans text-white">
                  Victory Baptist Church Stuttgart
                  <br />
                  Schulze-Delitzsch-Straße 30, 70565 Stuttgart-Vaihingen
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
            <span className="section-label block mb-3">Why We Fast</span>
            <h2 className="text-balance mb-6">Seeking God with Our Whole Heart</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed mb-5">
              Fasting means voluntarily going without food or something else for a set period of time in order
              to focus fully on God. It is not about forcing God to do anything. It is about drawing closer
              to Him, humbling our hearts, and bringing our concerns to Him in prayer.
            </p>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              At the end of the year, this is a good opportunity to thank God for His goodness, to repent,
              and to intentionally begin the new year with Him.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <blockquote className="bible-quote text-lg md:text-xl leading-relaxed mb-3 text-center">
              Moreover when ye fast, be not, as the hypocrites, of a sad countenance: for they disfigure their faces, that they may appear unto men to fast. Verily I say unto you, They have their reward. But thou, when thou fastest, anoint thine head, and wash thy face; That thou appear not unto men to fast, but unto thy Father which is in secret: and thy Father, which seeth in secret, shall reward thee openly.
            </blockquote>
            <p className="font-sans text-sm uppercase tracking-widest text-church-gold text-center">
              Matthew 6:16-18 (KJV)
            </p>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Types */}
      <SectionWrapper bg="cream">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Ways to Participate</span>
            <h2 className="text-balance mb-6">Different Kinds of Fasting</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              Each person is free to decide before God how to fast. What matters most is not the kind of fast,
              but a heart that seeks God.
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
            <span className="section-label block mb-3">Practical Tips</span>
            <h2 className="text-balance mb-6">How to Prepare</h2>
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
              <h3 className="font-serif font-semibold text-xl text-church-navy mb-3">A Note About Your Health</h3>
              <p className="font-sans text-church-gray leading-relaxed">
                If you have a medical condition, take medication regularly, are pregnant or breastfeeding, or
                are elderly, please consult a doctor before fasting. Children and teenagers should not fast
                without consulting their parents. No one should feel obligated to fast: if you cannot go
                without food, you can still join us in prayer or give up something else.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </SectionWrapper>

      {/* Prayer focus */}
      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Prayer Requests</span>
            <h2 className="text-balance mb-6">What We Can Pray For</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              These suggestions may help you use your time in prayer:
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
            <span className="section-label block mb-3">Ending the Fast</span>
            <h2 className="text-balance mb-6">Closing Together</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed mb-5">
              We will end our time of fasting and prayer on{' '}
              <strong className="text-church-navy">Thursday, 31 December 2026, at 16:00</strong> with
              a prayer and praise meeting at Victory Baptist Church Stuttgart (Schulze-Delitzsch-Straße 30,
              70565 Stuttgart-Vaihingen). There we will thank God together, praise Him, and commit the new
              year into His hands.
            </p>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
              End your fast gently: start with a light meal and eat small portions at first, so your body can
              get used to food again. Break your fast with joy and thanksgiving.
            </p>
          </AnimatedSection>
        </div>
      </SectionWrapper>
    </div>
  );
}
