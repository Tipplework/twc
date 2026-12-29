import { Pic } from "./Pic";

/** Packaging for three restaurant brands, one in each circle of the logo. */
export function Discs() {
  return (
    <div className="k-discs">
      <div className="dot-0" data-roll="-1"><Pic name="k-china-bags" alt="China South paper bags" sizes="30vw" /></div>
      <div className="dot-1" data-roll="0"><Pic name="k-buns-fries" alt="Buns & Slices fries boxes" sizes="30vw" /></div>
      <div className="dot-2" data-roll="1"><Pic name="k-desi-tray" alt="Desi Streat food tray" sizes="30vw" /></div>
    </div>
  );
}
