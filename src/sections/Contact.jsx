import SectionTitle from "../components/SectionTitle";
import Button from "../components/Button";

function Contact() {
  return (
    <section id="contact" className="border-t border-zinc-800/70 px-6 py-20">
      <div className="mx-auto w-full max-w-5xl">
        <SectionTitle
          eyebrow="Contact"
          title="Let&apos;s work together"
          subtitle="I&apos;m open to opportunities, collaborations, and meaningful projects."
        />
        <div className="mx-auto flex max-w-3xl flex-col items-center gap-5 rounded-xl border border-zinc-800 bg-zinc-900/50 p-8 text-center">
          <p className="text-sm text-zinc-400 sm:text-base">
            Reach out at{" "}
            <a
              href="mailto:mhaseebkhan.dev@gmail.com"
              className="font-medium text-zinc-200 underline decoration-zinc-600 underline-offset-4 transition hover:text-white"
            >
              mhaseebk.work@gmail.com
            </a>
          </p>
          <Button href="mailto:mhaseebk.work@gmail.com">Send Email</Button>
        </div>
      </div>
    </section>
  );
}

export default Contact;