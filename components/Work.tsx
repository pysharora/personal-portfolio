import { toolset, workSamples } from "@/data/portfolio";
import { EngineerIcon, PmIcon } from "./ui/Icons";
import { WorkCarousel } from "./WorkCarousel";

const Work = () => {
  return (
    <section className="poster-band" id="work" aria-labelledby="work-title">
      <div className="poster-wrap">
        <h2 className="poster-display poster-heading reveal" id="work-title">
          <span data-only="normal">
            Things I&apos;ve <mark>built.</mark>
          </span>
          <span data-only="secret">
            My <mark>inventory.</mark>
          </span>
        </h2>

        <WorkCarousel samples={workSamples} />

        <p className="toolset reveal">
          <span className="poster-label-group" data-only="eng">
            <EngineerIcon className="poster-label-icon" aria-hidden="true" />
            {toolset.engineer}
          </span>
          <span className="poster-label-group" data-only="pm">
            <PmIcon className="poster-label-icon" aria-hidden="true" />
            {toolset.pm}
          </span>
        </p>
      </div>
    </section>
  );
};

export { Work };
