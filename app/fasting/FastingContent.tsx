import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';

const introduction = [
  'We have fixed prayer times at the usual mealtimes: 7:00-8:00 AM, 12:00-1:00 PM, and 6:00-8:00 PM.',
  'As far as medically possible, we drink only water, meaning no juice and no sweet drinks. We go without food to draw closer to God.',
  'Avoid distractions. Take plenty of time to read the Bible, pray, and reflect.',
];

const prayerSteps = [
  'Sing a spiritual song.',
  'Read Psalm 100.',
  'Praise God for who He is. Name three things. For example: He is holy, infinitely wise, righteous, merciful, the Creator, the everlasting God, the Most High God, the Judge of all the earth.',
  'Write down five things you want to give thanks for, and thank God: salvation, the Holy Spirit, the Bible, family, job, health, protection, etc.',
  'Confess your sins.',
  'Read Matthew 7:7-12 aloud.',
  'Write down three personal prayer requests, for yourself and your family, and three requests for the ministry (for the kingdom of God and the church). Pray for example for the salvation of souls, fruitfulness, spiritual growth, holiness, wisdom, discernment, labourers in the church, your pastor, specific missionaries, etc.',
  'Read Mark 11:24.',
  'Thank God that He answers your prayers.',
];

export default function FastingContent() {
  return (
    <div lang="en">
      <section className="bg-church-navy section-padding pt-40">
        <div className="container-base text-center">
          <AnimatedSection>
            <h1 className="text-white text-5xl md:text-6xl">Fasting</h1>
          </AnimatedSection>
        </div>
      </section>

      <SectionWrapper bg="cream">
        <div className="max-w-3xl mx-auto">
          <AnimatedSection>
            <div className="space-y-5">
              {introduction.map((paragraph) => (
                <p key={paragraph} className="font-sans text-church-gray text-base md:text-lg leading-relaxed">
                  {paragraph}
                </p>
              ))}
            </div>

            <h2 className="font-serif font-semibold text-2xl md:text-3xl text-church-navy mt-10 mb-6">
              Suggestion for Each Prayer Time (during the usual meal times)
            </h2>
            <ol className="list-decimal space-y-4 pl-6 marker:font-semibold marker:text-church-navy">
              {prayerSteps.map((step) => (
                <li key={step} className="pl-2 font-sans text-church-gray text-base md:text-lg leading-relaxed">
                  {step}
                </li>
              ))}
            </ol>
          </AnimatedSection>
        </div>
      </SectionWrapper>
    </div>
  );
}
