import type { Metadata } from "next";

const CONTACT_EMAIL = "privacy@fiveamsoftware.com";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Sumaya handles your data: what stays on your phone, what the app sends us, and why.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <div className="bg-[#F7F5F2] min-h-screen">
      <div className="bg-[#FFFDF9] border-b border-[#E7E1D8] py-14">
        <div className="max-w-2xl mx-auto px-6">
          <h1 className="text-3xl md:text-4xl font-bold text-[#1A1A2E] leading-tight mb-4">
            Privacy Policy
          </h1>
          <p className="text-sm text-[#6F6B66]">
            Last updated December 23, 2026
          </p>
        </div>
      </div>

      <div className="max-w-2xl mx-auto px-6 py-14">
        <article className="prose prose-neutral max-w-none text-[#1A1A2E] prose-headings:text-[#1A1A2E] prose-headings:font-bold prose-p:text-[#4a4844] prose-p:leading-relaxed prose-a:text-[#7B68B5] prose-a:no-underline hover:prose-a:underline">
          <p>
            Sumaya is made by Five AM Software (“we”). This policy covers the
            Sumaya app for iPhone and Android and this website. We never sell
            your data.
          </p>

          <h2>What stays on your phone</h2>
          <p>
            Your session history, streaks, settings and how you say you feel
            after a session are saved on your phone. We never receive your
            moods. There’s no account.
          </p>

          <h2>What the app sends us</h2>
          <p>
            Starting with version 1.2.2, the app sends anonymous usage events,
            such as meditations and breathing exercises started and finished,
            how long a meditation was and which screens were opened, together
            with the app version and whether the phone runs iOS or Android. They
            carry a random ID created when the app is first opened, which is not
            connected to your name or email. We store them with our hosting
            providers (Heroku and Supabase) and use them to improve the app.
          </p>

          <h2>Notifications</h2>
          <p>
            If you allow notifications, you can choose a daily reminder time.
            Reminders are scheduled on your phone. The app also registers with
            Expo, the notification service it’s built with, which receives a
            notification token for your phone. We don’t receive or store that
            token. You can turn notifications off in your phone’s settings.
          </p>

          <h2>This website</h2>
          <p>
            This website uses our own analytics, with no cookies. We record the
            pages viewed, the site or campaign link that brought you here, your
            country, store buttons clicked and which breathing demos were
            started and finished. To count visitors, we turn your IP address and
            browser type into a code that changes every day. We store the code
            with these records, but not your IP address. We use this to improve
            the site. It is not used for advertising.
          </p>

          <h2>Advertising</h2>
          <p>Sumaya has no ads and no advertising trackers.</p>

          <h2>Children</h2>
          <p>
            Sumaya is not directed at children under 13, and we do not knowingly
            collect personal information from them.
          </p>

          <h2>Changes</h2>
          <p>
            If this policy changes, we’ll update this page and the date at the
            top.
          </p>

          <h2>Contact</h2>
          <p>
            Questions? Email{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
          </p>
        </article>
      </div>
    </div>
  );
}
