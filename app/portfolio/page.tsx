import { CTA, PageIntro, WorkGrid } from '../../components/Sections';

export const metadata = {
  title: 'Work & portfolio',
  description: 'Selected digital project stories with clear scope, contribution and supporting evidence.',
  alternates: { canonical: '/portfolio' },
};

const standards = [
  ['Context', 'Who the project was for and what they needed.'],
  ['Contribution', 'Exactly what Nestkey Digital did — and didn’t do.'],
  ['Evidence', 'Permission-cleared screenshots, links and verifiable outcomes.'],
];

export default function Portfolio() {
  return (
    <>
      <PageIntro
        label="Work & portfolio"
        title="Work with a purpose."
        description="The problem, the build and the evidence behind it."
      />
      <section className="section">
        <div className="container">
          <WorkGrid />
          <div className="standards">
            <span className="eyebrow">What every case study will include</span>
            <ul>
              {standards.map(([t, d]) => (
                <li key={t}>
                  <strong>{t}</strong>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <CTA />
    </>
  );
}
