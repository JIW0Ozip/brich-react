import { useState } from "react";
import { CampaignContext } from "./CampaignContext";

export default function CampaignContextProvider({ children }) {
  const [campaign, setCampaign] = useState({});

  const contextActions = {
    campaign,
    init: (campaignInfo) => {
      setCampaign(campaignInfo);
    },
  };

  return (
    <CampaignContext.Provider value={contextActions}>
      {children}
    </CampaignContext.Provider>
  );
}
