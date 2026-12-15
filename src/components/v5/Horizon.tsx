import { ScrollVar } from "@/components/home/ScrollVar";

/**
 * The v5 horizon as a background for inner-page heroes: the sky drifts down
 * and the planet rises as you scroll. Place as the first child of a hero
 * section that has the `hz-host` class.
 */
export function Horizon({ id }: { id: string }) {
  return (
    <>
      <ScrollVar selector={`[data-hz="${id}"]`} />
      <div className="hz-sky" aria-hidden="true" />
      <div className="hz-planet" aria-hidden="true" />
    </>
  );
}
