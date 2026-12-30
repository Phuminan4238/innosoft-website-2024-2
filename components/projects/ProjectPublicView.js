import BackLink from "./BackLink";
import MarkdownLite from "./MarkdownLite";

/** Project detail — public view (Figma 4:9368, content frame 4:9370). */
export default function ProjectPublicView({ name, description, content, cover }) {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-5 px-4 py-10 md:px-page md:py-16">
        <BackLink />

        <div className="flex w-full flex-col items-center gap-10">
          <div className="flex w-full flex-col gap-2">
            <h1 className="text-h5 font-bold text-neutral-1000">{name}</h1>
            {description && <p className="text-[18px] font-medium leading-6 text-[#6B7080]">{description}</p>}
          </div>

          {cover && (
            <div className="relative aspect-[750/563] w-full max-w-[750px] overflow-hidden">
              <img src={cover} alt={name} className="absolute inset-0 size-full object-cover" />
            </div>
          )}

          {content && <MarkdownLite text={content} className="w-full text-body text-neutral-1000" />}
        </div>
      </div>
    </section>
  );
}
