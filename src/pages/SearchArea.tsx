import { Helmet } from "react-helmet-async";
import { Link, useParams } from "react-router-dom";
import BuyerRequests from "./BuyerRequests";
import NotFound from "./NotFound";

import { areas } from "@/data/searchAreas";

export default function SearchArea() {
  const {slug} = useParams();
  const area = areas.find(a=>a.slug===slug);
  if (!area) return <NotFound/>;
  return <main><Helmet><title>{area.name} home search | Emily Russell</title><meta name="description" content={area.intro}/><link rel="canonical" href={"https://alamocitydesigns.com/search-areas/"+area.slug}/></Helmet>
    <article className="mx-auto max-w-3xl px-6 py-12 space-y-5"><Link to="/">Home</Link><h1 className="font-display text-5xl">{area.name} home search</h1><p>{area.intro}</p><ul className="list-disc pl-6 space-y-3">{area.steps.map(s=><li key={s}>{s}</li>)}</ul>
    <h2 className="font-display text-2xl">Verify schools for the property</h2><p>Use the exact address or lot to identify the district, then ask its enrollment office to confirm the campus for your grade and school year.</p>
    <a className="underline" href="https://tea.texas.gov/families-and-students/school-district-locator">Texas school district locator</a>
    {slug==="pcs-jbsa" && <p><a className="underline" href="https://www.jbsa.mil/Resources/Housing/">Official JBSA housing offices</a></p>}
    <p><Link className="underline" to={area.guide}>{area.label}</Link></p></article>
    <BuyerRequests initialOffer={slug==="pcs-jbsa"?"relocation":"shortlist"}/><footer className="p-6"><Link to="/trec">Texas real estate disclosures</Link> · <Link to="/fair-housing">Fair housing</Link></footer></main>;
}
