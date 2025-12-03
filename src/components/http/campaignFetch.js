export const fetchGetMyCampaigns = async (id) => {
  const response = await fetch(
    `http://localhost:8080/api/v1/campaign/list/${id}`
  );

  const campaignJson = response.json();
  console.log(campaignJson);
  const campaignList = campaignJson.body;
  return campaignList;
};
