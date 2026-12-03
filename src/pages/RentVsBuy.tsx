import { useEffect } from "react";

const RentVsBuy = () => {
  useEffect(() => {
    window.location.replace("/rent-vs-buy.html" + window.location.search);
  }, []);
  return null;
};

export default RentVsBuy;
