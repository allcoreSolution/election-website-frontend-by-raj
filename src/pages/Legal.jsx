import { PageHero, Section, Seo } from '../components/common/ui';
import { useSettings } from '../context/SettingsContext';

const DOCS = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      ['Information we collect', 'When you use our contact, consultation or career forms we collect the details you enter, such as name, email, phone number, organisation, message and, for job applications, your resume.'],
      ['How we use it', 'We use this information only to reply to you, schedule consultations and assess job applications. We do not sell your information.'],
      ['Storage and security', 'Submissions are stored in our database and are accessible only to authorised staff. Resumes are kept for as long as needed to complete hiring.'],
      ['Your choices', 'You can ask us to correct or delete your information by writing to us at the email address on the Contact page.'],
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      ['Use of this website', 'This website provides information about MatShakti services. Content is for general information and does not create a client relationship.'],
      ['Our services', 'Services are provided under a separate written agreement. We operate within Election Commission rules and the Model Code of Conduct.'],
      ['Intellectual property', 'Text, logos and design on this website belong to MatShakti and may not be reused without permission.'],
      ['Changes', 'We may update these terms from time to time. Continued use of the website means you accept the updated terms.'],
    ],
  },
};

export default function Legal({ type }) {
  const { site } = useSettings();
  const d = DOCS[type];
  return (
    <>
      <Seo title={`${d.title} | MatShakti`} description={`${d.title} of MatShakti.`} />
      <PageHero title={d.title} crumbs={[[d.title]]} />
      <Section><div className="mx-auto max-w-3xl space-y-6">
        {d.body.map(([h, p]) => <div key={h}><h2 className="text-xl font-semibold">{h}</h2><p className="mt-2 text-muted">{p}</p></div>)}
        <p className="text-sm text-muted">Questions? Write to {site.email}.</p>
      </div></Section>
    </>
  );
}
