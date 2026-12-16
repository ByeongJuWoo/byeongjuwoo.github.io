import Image from "next/image";
import {
  Mail,
  Github,
  Twitter,
  Linkedin,
  GraduationCap,
  Download,
  MapPin,
} from "lucide-react";

import { Navbar } from "@/components/navbar";
// import { ETTime } from "@/components/et-time";
import { MapMyVisitors } from "@/components/map-my-visitors";
import { PublicationEntry } from "@/components/publication-entry";
import { ExperienceEntry } from "@/components/experience-entry";

import { aboutMe } from "@/data/aboutme";
import { newsData } from "@/data/news";
import { publicationData } from "@/data/publication";
import { experienceData } from "@/data/experience";

export default function Home() {
  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Navbar />

      <main className="pt-16">

        {/* ════════════════════════════════════════
            HOME / ABOUT
        ════════════════════════════════════════ */}
        <section id="home" className="bg-[#FFFFFF] py-10 md:py-12">
          <div className="max-w-[980px] mx-auto px-6">

            {/* Profile row: photo + info */}
            <div className="flex flex-col sm:flex-row gap-8 sm:gap-12 mb-4">
              {aboutMe.imageUrl && (
                <div className="flex-shrink-0">
                  <div className="relative w-[168px] h-[176px] sm:w-[202px] sm:h-[218px]">
                    <Image
                      src={aboutMe.imageUrl}
                      alt={aboutMe.name}
                      fill
                      priority
                      className="object-cover rounded-xl"
                    />
                  </div>
                </div>
              )}

              <div className="flex flex-col">
                {/* Top: name + title + institution */}
                <div className="pt-3">
                  <h1 className="font-sans text-[2.2rem] leading-tight font-bold text-[#2E2E2F] tracking-[0.01em] mb-2">
                    {aboutMe.name}
                  </h1>
                  {aboutMe.altName && (
                    <p className="text-[#2E2E2F] text-sm mb-2">{aboutMe.altName}</p>
                  )}
                  <p className="text-[#2E2E2F] text-sm">{aboutMe.title}</p>
                  {aboutMe.department && (
                    <p className="text-[#2E2E2F] text-sm">{aboutMe.department}</p>
                  )}
                  <p className="text-[#2E2E2F] text-sm">
                    {aboutMe.institutionUrl ? (
                      <a
                        href={aboutMe.institutionUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:opacity-70 transition-opacity"
                      >
                        {aboutMe.institution}
                      </a>
                    ) : (
                      aboutMe.institution
                    )}
                  </p>
                </div>

                {/* Spacer */}
                <div className="flex-grow" />

                {/* Bottom: location + contact links */}
                <div>
                  {/* Location — own line */}
                  {aboutMe.addressOffice && aboutMe.addressURL && (
                    <div className="mb-2">
                      <a
                        href={aboutMe.addressURL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <MapPin size={14} />
                        {aboutMe.addressOffice}
                      </a>
                    </div>
                  )}

                  {/* Contact links */}
                  <div className="flex flex-wrap gap-x-5 gap-y-2">
                    {aboutMe.cvUrl && (
                      <a
                        href={aboutMe.cvUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <Download size={14} />
                        CV
                      </a>
                    )}
                    {aboutMe.googleScholarUrl && (
                      <a
                        href={aboutMe.googleScholarUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <GraduationCap size={14} />
                        Scholar
                      </a>
                    )}
                    <a
                      href={`mailto:${aboutMe.email}`}
                      className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                    >
                      <Mail size={14} />
                      Email
                    </a>
                    {aboutMe.linkedinUsername && (
                      <a
                        href={`https://www.linkedin.com/in/${aboutMe.linkedinUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <Linkedin size={14} />
                        LinkedIn
                      </a>
                    )}
                    {aboutMe.twitterUsername && (
                      <a
                        href={`https://twitter.com/${aboutMe.twitterUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <Twitter size={14} />
                        Twitter
                      </a>
                    )}
                    {aboutMe.githubUsername && (
                      <a
                        href={`https://github.com/${aboutMe.githubUsername}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 text-sm text-[#2E2E2F] hover:opacity-70 transition-opacity"
                      >
                        <Github size={14} />
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Bio + Research Interests */}
            {aboutMe.description && (
              <div className="pt-2">
                <p
                  className="font-serif text-[0.97rem] leading-relaxed text-[#2E2E2F] [&_a]:underline [&_a]:text-[#2E2E2F] [&_a:hover]:opacity-70 mb-3"
                  dangerouslySetInnerHTML={{ __html: aboutMe.description }}
                />
                {/*
                <p className="font-serif text-[0.97rem] leading-relaxed text-[#2E2E2F] mb-5">
                  Please feel free to reach out to me at{' '}
                  <a href={`mailto:${aboutMe.email}`} className="underline text-[#2E2E2F] hover:opacity-70">
                    {aboutMe.email}
                  </a>
                  {' '}— it&apos;s <ETTime /> for me right now.
                </p>
                */}
                <p className="mb-3 font-serif text-[0.97rem] leading-relaxed text-[#2E2E2F]">
                  {aboutMe.researchSummary}
                </p>
                {aboutMe.researchInterests && (
                  <details className="mb-4">
                    <summary className="cursor-pointer select-none font-serif text-sm text-stone-600 mb-1 tracking-wide">
                      Research
                    </summary>
                    <div
                      className="mt-2 space-y-3 font-serif text-[0.97rem] leading-relaxed text-stone-700 [&_a]:underline [&_a:hover]:opacity-70"
                      dangerouslySetInnerHTML={{ __html: aboutMe.researchInterests }}
                    />
                  </details>
                )}
                {aboutMe.lastUpdated && (
                  <p className="text-xs text-stone-400 mt-6">
                    Last updated: {aboutMe.lastUpdated}
                  </p>
                )}
              </div>
            )}
          </div>
        </section>

        {/* ════════════════════════════════════════
            NEWS
        ════════════════════════════════════════ */}
        {newsData.length > 0 && (
          <section id="news" className="bg-[#FAFAFA] py-7">
            <div className="max-w-[980px] mx-auto px-6">
              <h2 className="font-sans text-[1.65rem] font-bold text-[#2E2E2F] mb-6">
                News
              </h2>
              <div className="space-y-2">
                {newsData.slice(0, 5).map((news, i) => (
                  <div key={i} className="flex flex-col sm:flex-row gap-1 sm:gap-8">
                    <span className="text-[0.97rem] text-stone-700 whitespace-nowrap sm:w-24 flex-shrink-0 pt-px">
                      {news.date}
                    </span>
                    <div>
                      <p className="text-[0.97rem] text-stone-700 font-medium">
                        {news.titleHtml ? (
                          <span dangerouslySetInnerHTML={{ __html: news.titleHtml }} />
                        ) : (
                          <>
                            {news.title}
                            {news.link && (
                              <a href={news.link} target="_blank" rel="noopener noreferrer" className="ml-2 text-stone-400 hover:text-stone-700 transition-colors">↗</a>
                            )}
                          </>
                        )}
                      </p>
                      {news.description && (
                        <p className="text-[0.97rem] text-stone-500 mt-0.5">{news.description}</p>
                      )}
                    </div>
                  </div>
                ))}
                {newsData.length > 5 && (
                  <details className="group mt-2.5">
                    <summary className="[&::-webkit-details-marker]:hidden list-none cursor-pointer select-none text-[0.97rem] text-stone-500 hover:text-stone-700 transition-colors">
                      <span className="group-open:hidden">Older news ▸</span>
                      <span className="hidden group-open:inline">Older news ▾</span>
                    </summary>
                    <div className="space-y-2 mt-2">
                      {newsData.slice(5).map((news, i) => (
                        <div key={i} className="flex flex-col sm:flex-row gap-1 sm:gap-8">
                          <span className="text-[0.97rem] text-stone-700 whitespace-nowrap sm:w-24 flex-shrink-0 pt-px">
                            {news.date}
                          </span>
                          <div>
                            <p className="text-[0.97rem] text-stone-700 font-medium">
                              {news.titleHtml ? (
                                <span dangerouslySetInnerHTML={{ __html: news.titleHtml }} />
                              ) : (
                                <>
                                  {news.title}
                                  {news.link && (
                                    <a href={news.link} target="_blank" rel="noopener noreferrer" className="ml-2 text-stone-400 hover:text-stone-700 transition-colors">↗</a>
                                  )}
                                </>
                              )}
                            </p>
                            {news.description && (
                              <p className="text-[0.97rem] text-stone-500 mt-0.5">{news.description}</p>
                            )}
                          </div>
                        </div>
                      ))}
                    </div>
                  </details>
                )}
              </div>
            </div>
          </section>
        )}

        {/* ════════════════════════════════════════
            PUBLICATIONS
        ════════════════════════════════════════ */}
        {publicationData.length > 0 && (
          <section id="publications" className="bg-[#FFFFFF] py-7">
            <div className="max-w-[980px] mx-auto px-6">
              <h2 className="font-sans text-[1.65rem] font-bold text-[#2E2E2F] mb-6">
                Selected Publications
              </h2>
              <div className="space-y-0">
                {publicationData.map((pub, i) => (
                  <div key={i}>
                    <PublicationEntry publication={pub} />
                    {i < publicationData.length - 1 && (
                      <div className="h-px bg-stone-200 my-10" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ════════════════════════════════════════
            WORK EXPERIENCE
        ════════════════════════════════════════ */}
        {experienceData.length > 0 && (
          <section className="bg-[#FAFAFA] py-7">
            <div className="max-w-[980px] mx-auto px-6">
              <h2 className="font-sans text-[1.65rem] font-bold text-[#2E2E2F] mb-6">
                Work Experience
              </h2>
              <div className="space-y-6">
                {experienceData.map((exp, i) => (
                  <ExperienceEntry key={i} experience={exp} />
                ))}
              </div>
            </div>
          </section>
        )}

        {/* ════════════════════════════════════════
            FOOTER
        ════════════════════════════════════════ */}
        <footer className="bg-[#FFFFFF] border-t border-stone-200 py-8">
          <div className="max-w-[980px] mx-auto px-6 flex items-start justify-between flex-wrap gap-4">
            <div className="flex items-center gap-4 flex-wrap">
              <p className="text-xs text-stone-400">
                © {new Date().getFullYear()} {aboutMe.name}
              </p>
              <a
                href="/cocktail/"
                className="text-xs text-stone-400 hover:text-stone-600 transition-colors"
              >
                🍹 Cocktail
              </a>
            </div>
            <MapMyVisitors />
          </div>
        </footer>

      </main>
    </div>
  );
}
