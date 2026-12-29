import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

const prayerFocus = [
  'Thanksgiving for God\'s goodness, faithfulness, and protection throughout the past year',
  'Repentance and renewed dedication to the Lord',
  'The new year: committing it completely into God\'s hands',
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
            <p className="font-sans text-white/80 text-base md:text-lg max-w-2xl mx-auto mt-4">
              We warmly invite you to join us during this time of seeking God.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Purpose */}
      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection className="text-center mb-10">
            <span className="section-label block mb-3">Why We Fast</span>
            <h2 className="text-balance mb-6">Seeking God with Our Whole Heart</h2>
            <p className="font-sans text-church-gray text-base md:text-lg leading-relaxed mb-5">
              Fasting means voluntarily going without food for a set period of time in order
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
                without food, you can still join us in prayer.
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
              We will end our time of fasting and prayer with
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
