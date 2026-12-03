import BuyerRequests from "./BuyerRequests";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet-async";
export default function RequestPage({calculator=false,weekly=false}:{calculator?:boolean,weekly?:boolean}) {return <main><Helmet><title>{calculator?"Request calculator results":weekly?"Quick move-ins":"Home value review"} | Emily Russell</title></Helmet><nav className="p-6"><Link to="/">Home</Link>{calculator && <> · <a href="/rent-vs-buy">Back to calculator</a></>}</nav><BuyerRequests initialOffer={calculator?"calculator":weekly?"weekly":"valuation"}/></main>}
