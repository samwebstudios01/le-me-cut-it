import { createFileRoute } from "@tanstack/react-router";

import catCutout from "@/assets/cat-cutout.webp.asset.json";
import catPhoto from "@/assets/cat.jpg.asset.json";
import logoWithTagline from "@/assets/leme-cut-it-logo-tagline.png.asset.json";
import logo from "@/assets/leme-cut-it-logo.png.asset.json";
import portraitCutout from "@/assets/portrait-cutout.webp.asset.json";
import portraitPhoto from "@/assets/portrait.jpg.asset.json";
import { CutCompare } from "@/components/cut-compare";
import { Workspace } from "@/components/workspace";

const TITLE = "Le'me cut it: remove image backgrounds, free";
const DESCRIPTION =
  "Remove the background from a JPG, PNG or WEBP photo in your browser and download a transparent PNG at full size.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const PHOTO_STEPS = [
  {
    title: "You pick a photo",
    text: "We check that it's a real JPG, PNG or WEBP and no bigger than 10 MB.",
  },
  {
    title: "The original goes to private storage",
    text: "Nobody can browse it, and it has no public address.",
  },
  {
    title: "The cut happens in your browser",
    text: "An AI model finds the subject. Your photo's own pixels stay as they were.",
  },
  {
    title: "The original is deleted",
    text: "That happens once your cutout is saved, or if you cancel. Only people with your link can open the cutout, and the link stops working after 24 hours.",
  },
];

function Index() {
  return (
    <>
      <header className="mx-auto flex max-w-6xl items-center px-4 pt-5 sm:px-6">
        <img
          src={logo.url}
          alt="Le'me cut it"
          width={900}
          height={204}
          className="h-12 w-auto sm:h-16"
        />
      </header>

      <main className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="pt-10 pb-8 sm:pt-14 sm:pb-10">
          <h1 className="text-[clamp(2.5rem,7.5vw,5.25rem)] leading-[1.02] font-extrabold tracking-tight text-balance italic">
            Remove Backgrounds. <span className="pr-2 text-brand">Instantly.</span>
          </h1>
          <p className="mt-5 max-w-xl text-lg text-muted-foreground">
            Pick a photo and get a clean, transparent PNG at its original size. Free, with no
            account.
          </p>
        </div>

        <Workspace />

        <section aria-labelledby="examples" className="pt-24 sm:pt-32">
          <h2 id="examples" className="text-3xl font-extrabold tracking-tight sm:text-4xl">
            Hair, fur and whiskers
          </h2>
          <p className="mt-3 max-w-xl text-muted-foreground">
            Drag the scissors to see what was there before the cut.
          </p>
          <div className="mt-8 grid gap-5 md:grid-cols-[1fr_1.9fr]">
            <CutCompare
              fill
              before={portraitPhoto.url}
              after={portraitCutout.url}
              subject="Laughing woman in a red top"
              width={1000}
              height={1500}
              start={45}
              className="aspect-[4/5] rounded-3xl md:aspect-auto md:h-[30rem]"
            />
            <CutCompare
              fill
              before={catPhoto.url}
              after={catCutout.url}
              subject="Tabby cat lying on a sofa"
              width={1400}
              height={934}
              start={55}
              className="aspect-[4/3] rounded-3xl md:aspect-auto md:h-[30rem]"
            />
          </div>
        </section>

        <section
          aria-labelledby="handling"
          className="grid gap-10 pt-24 sm:pt-32 lg:grid-cols-[1fr_1.6fr] lg:gap-16"
        >
          <h2
            id="handling"
            className="text-3xl font-extrabold tracking-tight text-balance sm:text-4xl"
          >
            What happens to your photo
          </h2>
          <ol className="border-l-2 border-dashed border-brand-blue">
            {PHOTO_STEPS.map((step) => (
              <li key={step.title} className="pb-9 pl-8 last:pb-0">
                <h3 className="text-lg font-bold">{step.title}</h3>
                <p className="mt-1.5 max-w-prose text-muted-foreground">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>
      </main>

      <footer className="border-t">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
          <img
            src={logoWithTagline.url}
            alt="Le'me cut it. Remove Backgrounds. Instantly."
            width={1100}
            height={272}
            loading="lazy"
            className="h-20 w-auto sm:h-24"
          />
        </div>
      </footer>
    </>
  );
}
