import type { Metadata } from 'next';
import SectionWrapper from '@/components/ui/SectionWrapper';
import AnimatedSection from '@/components/ui/AnimatedSection';
import BibleVerseSection from '@/components/sections/BibleVerseSection';
import PodcastPlayer from '@/components/sections/PodcastPlayer';
import type { Episode } from '@/components/sections/PodcastPlayer';
import { RiYoutubeFill, RiHeadphoneLine, RiLiveLine } from 'react-icons/ri';

export const metadata: Metadata = {
  title: 'Sermons',
  description:
    'Listen to sermons from Victory Baptist Church Stuttgart — available as audio podcast, video on YouTube, and live streamed every Sunday.',
};

export const revalidate = 3600;

// ── RSS helpers ──────────────────────────────────────────────────────────────

function between(xml: string, open: string, close: string): string {
  const i = xml.indexOf(open);
  if (i === -1) return '';
  const j = xml.indexOf(close, i + open.length);
  if (j === -1) return '';
  return xml.slice(i + open.length, j).trim();
}

function formatDuration(secs: number): string {
  if (!secs) return '';
  return `${Math.floor(secs / 60)} min`;
}

async function getPodcastEpisodes(): Promise<Episode[]> {
  try {
    const res = await fetch('https://feed.podbean.com/parole-de-vie/feed.xml', {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const xml = await res.text();
    const items = xml.match(/<item>[\s\S]*?<\/item>/g) ?? [];
    return items.map((item) => {
      const title     = between(item, '<title>', '</title>');
      const link      = between(item, '<link>', '</link>');
      const pubDate   = between(item, '<pubDate>', '</pubDate>');
      const durStr    = between(item, '<itunes:duration>', '</itunes:duration>');
      const descRaw   = between(between(item, '<description>', '</description>'), '<![CDATA[', ']]>');
      const preacher  = descRaw.replace(/<[^>]+>/g, '').trim();
      const enclosure = between(item, '<enclosure ', '/>');
      const audioUrl  = between(enclosure, 'url="', '"');
      const audioType = between(enclosure, 'type="', '"') || 'audio/mpeg';
      const date = pubDate
        ? new Date(pubDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
        : '';
      return { title, link, date, audioUrl, audioType, duration: formatDuration(parseInt(durStr || '0', 10)), preacher };
    });
  } catch {
    return [];
  }
}


// ── YouTube helpers ──────────────────────────────────────────────────────────

const YT_CHANNEL_ID = 'UCeo8fvQnPp5bpEZ7DyO4WUw';
const YT_FEED_URL = `https://www.youtube.com/feeds/videos.xml?channel_id=${YT_CHANNEL_ID}`;

type YouTubeVideo = { id: string; title: string; date: string };

function decodeEntities(text: string): string {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'");
}

// Reads the public channel feed. Shorts (links containing /shorts/) are skipped,
// so only full services and sermons are shown.
async function getLatestYouTubeVideos(limit = 6): Promise<YouTubeVideo[]> {
  try {
    const res = await fetch(YT_FEED_URL, { next: { revalidate: 3600 } });
    if (!res.ok) return [];
    const xml = await res.text();
    const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];
    const videos: YouTubeVideo[] = [];
    for (const entry of entries) {
      const href = between(between(entry, '<link rel="alternate"', '/>'), 'href="', '"');
      if (!href || href.includes('/shorts/')) continue;
      const id = between(entry, '<yt:videoId>', '</yt:videoId>');
      const title = decodeEntities(between(entry, '<title>', '</title>'));
      const published = between(entry, '<published>', '</published>');
      if (!id || !title) continue;
      const date = published
        ? new Date(published).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
        : '';
      videos.push({ id, title, date });
      if (videos.length >= limit) break;
    }
    return videos;
  } catch {
    return [];
  }
}

// ── Static data ──────────────────────────────────────────────────────────────

const mediaChannels = [
  { icon: RiYoutubeFill,   label: 'YouTube',     desc: 'Video recordings of every sermon, available after each service.', href: 'https://www.youtube.com/@VbcStuttgart' },
  { icon: RiHeadphoneLine, label: 'Podcast',     desc: 'Audio sermons available on Podbean — listen anytime, anywhere.',  href: 'https://parole-de-vie.podbean.com/' },
  { icon: RiLiveLine,      label: 'Live Stream', desc: 'Watch our Sunday morning service live every week online.',         href: 'https://www.youtube.com/@VbcStuttgart/streams' },
];

// ── Page ─────────────────────────────────────────────────────────────────────

export default async function SermonsPage() {
  const [episodes, videos] = await Promise.all([
    getPodcastEpisodes().then((e) => e.slice(0, 10)),
    getLatestYouTubeVideos(6),
  ]);
  const [latest, ...recent] = videos;

  return (
    <>
      {/* Hero */}
      <section className="bg-church-navy section-padding pt-40">
        <div className="container-base text-center">
          <AnimatedSection>
            <span className="section-label block mb-4 text-church-gold">Hear God&apos;s Word</span>
            <h1 className="text-white text-5xl md:text-6xl mb-6">Sermons</h1>
            <p className="font-lora italic text-white/80 text-xl max-w-2xl mx-auto">
              Faithful, expository preaching from the King James Bible — online and on-demand.
            </p>
          </AnimatedSection>
        </div>
      </section>

      {/* Latest sermons on YouTube */}
      {latest && (
        <SectionWrapper bg="white">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label block mb-3">Watch Online</span>
            <h2>Latest Sermons on YouTube</h2>
            <p className="font-sans text-church-gray text-base max-w-2xl mx-auto mt-3 leading-relaxed">
              Our newest Sunday services and Bible lessons from Victory Baptist Church Stuttgart,
              updated automatically from our YouTube channel.
            </p>
          </AnimatedSection>

          <div className="max-w-3xl mx-auto">
            <div className="relative w-full overflow-hidden rounded-xl shadow-md" style={{ aspectRatio: '16 / 9' }}>
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${latest.id}`}
                title={latest.title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
            <p className="font-sans text-church-gray text-sm mt-3 text-center">
              <span className="font-semibold text-church-navy">{latest.title}</span>
              {latest.date ? ` · ${latest.date}` : ''}
            </p>
          </div>

          {recent.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
              {recent.map((v) => (
                <a
                  key={v.id}
                  href={`https://www.youtube.com/watch?v=${v.id}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card-base overflow-hidden hover:shadow-md transition-shadow duration-200 group"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={`https://i.ytimg.com/vi/${v.id}/hqdefault.jpg`}
                    alt=""
                    loading="lazy"
                    className="w-full aspect-video object-cover"
                  />
                  <div className="p-5">
                    <h3 className="text-base mb-1 group-hover:text-church-gold transition-colors">{v.title}</h3>
                    {v.date && <p className="font-sans text-church-gray text-sm">{v.date}</p>}
                  </div>
                </a>
              ))}
            </div>
          )}

          <div className="text-center mt-10">
            <a
              href="https://www.youtube.com/@VbcStuttgart/streams"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-church-gold hover:text-church-navy transition-colors underline underline-offset-2"
            >
              See all sermons on YouTube →
            </a>
          </div>
        </SectionWrapper>
      )}

      {/* Media channels */}
      <SectionWrapper bg="cream">
        <AnimatedSection className="text-center mb-12">
          <span className="section-label block mb-3">Listen & Watch</span>
          <h2>How to Access Our Sermons</h2>
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {mediaChannels.map((ch) => {
            const Icon = ch.icon;
            return (
              <a
                key={ch.label}
                href={ch.href}
                target="_blank"
                rel="noopener noreferrer"
                className="card-base p-7 flex flex-col items-center text-center hover:shadow-md transition-shadow duration-200 group"
              >
                <div className="w-14 h-14 rounded-2xl bg-church-navy/8 flex items-center justify-center mb-4 group-hover:bg-church-gold/10 transition-colors">
                  <Icon size={28} className="text-church-navy group-hover:text-church-gold transition-colors" aria-hidden="true" />
                </div>
                <h3 className="text-base mb-2">{ch.label}</h3>
                <p className="font-sans text-church-gray text-sm leading-relaxed">{ch.desc}</p>
              </a>
            );
          })}
        </div>
      </SectionWrapper>

      {/* Podcast player */}
      {episodes.length > 0 && (
        <SectionWrapper bg="white">
          <AnimatedSection className="text-center mb-12">
            <span className="section-label block mb-3">Audio Sermons</span>
            <h2>Listen to Sermons</h2>
            <p className="font-lora italic text-church-gray text-base max-w-2xl mx-auto mt-3 leading-relaxed">
              How then shall they call on him in whom they have not believed? and how shall they
              believe in him of whom they have not heard? ...So then Faith cometh by hearing and
              hearing by the word of God.
            </p>
          </AnimatedSection>

          <PodcastPlayer episodes={episodes} />

          <div className="text-center mt-10">
            <a
              href="https://parole-de-vie.podbean.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-sans text-sm text-church-gold hover:text-church-navy transition-colors underline underline-offset-2"
            >
              View all sermons on Podbean →
            </a>
          </div>
        </SectionWrapper>
      )}

      <BibleVerseSection />
    </>
  );
}
