import type { Metadata } from "next";
import { authorChannels } from "@/config/author-channels";
import Image from "next/image";
import { PageCover } from "@/components/page-cover";
import { authorProfile } from "@/content/author-profile";
import { MalaysiaYears } from "@/components/malaysia-years";
import "./about.css";

export const metadata: Metadata = {
  title: "Esther Cho · Cho Sungyeon",
  description:
    "Meet Esther Cho, the international author name of Korean writer and artist Cho Sungyeon (조성연).",
};

const education = authorProfile.education;

export default function AboutPage() {
  return (
    <main>
      <PageCover
        eyebrow="ESTHER"
        title="Esther Cho"
        description={authorProfile.roles.en.join(" · ")}
        image="/media/covers/esther-standing-original-20261118-desktop.webp"
        mobileImage="/media/covers/esther-standing-original-20261118-mobile.webp"
        alt="Esther Cho standing beside a sunlit window in a navy jacket"
        objectPosition="center center"
        mobileObjectPosition="center center"
        align="left"
        shade="medium"
      />

      <article className="esther-page">
        <header className="container esther-hero">
          <div className="esther-hero-copy">
            <p className="esther-eyebrow">ABOUT</p>

            <h2>
              {authorProfile.globalName} {"\u00B7"}{" "}
              {authorProfile.koreanName}
            </h2>

            <p className="esther-deck">
              Esther Cho is the international author name of Korean writer and
              artist {authorProfile.romanizedName} ({authorProfile.koreanName}).
            </p>

            <p className="esther-intro">
              She writes and draws from what she has lived and remembered:
              Christian faith, family, art, meals, and life at home.
            </p>
            <p className="esther-intro">
              One morning, the book of Titus brought Cinderella to mind.
              She began to see the gospel in the fairy tales she had loved as a child.
              Before long, she wanted to read them all over again.
            </p>

            <a
              className="esther-author-link"
              href={authorChannels.amazonAuthor}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit Sung Yeon Cho’s Amazon Author Page
              <span aria-hidden="true">↗</span>
            </a>
          </div>
        </header>

        <section className="container esther-section esther-education-section">
          <div className="esther-split esther-split-reverse">
            <div className="esther-copy">
              <p className="esther-eyebrow">ART</p>

              <h2>Years of art study.</h2>

              <p>
                She studied at Yewon School and Seoul Arts High School, then
                Oriental Painting at Seoul National University. She later
                completed graduate coursework in Art Education at Ewha Womans
                University.
              </p>

              <ol
                className="esther-timeline"
                aria-label="Education chronology"
              >
                {education.map((item) => (
                  <li key={item.year}>
                    <span className="esther-year">{item.year}</span>
                    <span>{item.detail.en}</span>
                  </li>
                ))}
              </ol>
            </div>

            <figure className="esther-figure esther-portrait-figure">
              <Image
                src="/media/esther/young-artist.jpg"
                alt="Esther Cho during her university years"
                width={1500}
                height={1125}
                sizes="(max-width: 899px) 100vw, 42vw"
                priority
              />

              <figcaption>University years</figcaption>
            </figure>
          </div>
        </section>

        <section className="esther-section esther-home-section">
          <div className="container esther-home-grid esther-home-copy-only">
            <div className="esther-copy">
              <p className="esther-eyebrow">HOME AND FAITH</p>

              <h2>Life happens at the table.</h2>

              <p>
                Writing and drawing sit alongside meals, family routines, prayer,
                and everyday care. They are not separate parts of her life.
              </p>

              <p>
                At the morning table, breakfast and a verse can end up beside the
                same notebook.
              </p>
            </div>
          </div>
        </section>

        <MalaysiaYears locale="en" />

        <section className="container esther-section esther-service-section esther-service-continuation">
          <div className="esther-service-grid">
            <figure className="esther-figure esther-service-figure">
              <Image
                src="/media/esther/bangladesh-service.jpg"
                alt="Esther Cho during volunteer service in Bangladesh"
                width={625}
                height={769}
                sizes="(max-width: 899px) 100vw, 36vw"
              />

              <figcaption>Volunteer service in Bangladesh</figcaption>
            </figure>

            <div className="esther-copy">
              <p className="esther-eyebrow">BANGLADESH</p>

              <h2>Service in Bangladesh.</h2>

              <p>
                She participated in mission and volunteer work in Bangladesh.
                She has also mentored North Korean refugees.
              </p>
            </div>
          </div>
        </section>

        <section className="esther-section esther-making-section">
          <div className="container esther-making-grid esther-making-copy-only">
            <div className="esther-copy">
              <p className="esther-eyebrow">STILL MAKING</p>

              <h2>She still makes things.</h2>

              <p>
                She continues to write prose and devotional reflections and to
                draw scenes by hand.
              </p>

              <p>
                Some drawings stay as they are. Some become the starting point
                for later editorial reinterpretation, which is labeled
                separately.
              </p>
            </div>
          </div>
        </section>

        <footer className="container esther-closing">
          <p className="esther-eyebrow">
            {authorProfile.globalName} {"\u00B7"}{" "}
            {authorProfile.koreanName}
          </p>

          <p>She keeps writing and drawing.</p>
          <p>What will I discover about God today?</p>
        </footer>
      </article>
    </main>
  );
}
