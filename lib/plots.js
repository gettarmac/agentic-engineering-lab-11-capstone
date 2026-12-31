/** Plots: a member sees the plots they hold. */
import { findMember, findPlot, findSociety, listPlots } from "./db.js";
import { HttpError } from "./errors.js";
import { rentDuePence } from "./rent.js";

function signedIn(memberId) {
  if (memberId == null) throw new HttpError(401, "sign in first");
  return memberId;
}

/** The plot as its holder sees it: the rent owed and the contact number the committee holds. */
function holderView(plot) {
  const holder = findMember(plot.holderId);
  return {
    id: plot.id,
    number: plot.number,
    size: plot.size,
    society: findSociety(plot.societyId)?.name ?? "",
    holder: { id: holder.id, name: holder.name, phone: holder.phone },
    rentDuePence: rentDuePence(plot),
  };
}

/** GET /plots/:id. Anyone but the holder gets the same 404 as a plot that does not exist. */
export function showPlot({ memberId, params }) {
  const me = signedIn(memberId);
  const plot = findPlot(Number(params.id));
  if (!plot || plot.holderId !== me) throw new HttpError(404, "no such plot");
  return { status: 200, body: holderView(plot) };
}

/** GET /my/plots */
export function myPlots({ memberId }) {
  const me = signedIn(memberId);
  const plots = listPlots()
    .filter((plot) => plot.holderId === me)
    .map((plot) => ({ id: plot.id, number: plot.number, size: plot.size }));
  return { status: 200, body: { plots } };
}
