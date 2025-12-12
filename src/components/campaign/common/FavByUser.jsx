import { useContext, useEffect, useState } from "react";
import { UserContext } from "../../../contexts/UserContext";
import { fetchLoveYN } from "../../../http/campaign/campaignFetch";

export default function FavByUser({ campaignList, whereClass }) {
  const { user } = useContext(UserContext);
  const [isLoved, setIsLoved] = useState(false);
  const roles = user?.roles || [];

  useEffect(() => {
    setIsLoved(campaignList?.favYn === "Y");
  }, [campaignList?.favYn]);

  // 이 유저가 하트를 볼 수 있는 권한인지
  const canShowHeart =
    (roles.includes("ROLE_BLG_SUB") || roles.includes("ROLE_BLG")) &&
    !roles.includes("ROLE_ADMIN");

  const HandleLoveYN = async (e) => {
    // NavLink로 이벤트 안 올라가게 막기
    e.preventDefault();
    e.stopPropagation();
    await fetchLoveYN({ cmpnId: campaignList.cmpnId, loginId: user.usrId });
    setIsLoved((prev) => !prev);
  };
  if (!user) return null;
  if (!canShowHeart) return null;

  return (
    <div className={`campaign-fav ${whereClass} love-${campaignList?.favYn}`}>
      <div
        className={`love-on ${isLoved ? "" : "display-none"}`}
        onClick={HandleLoveYN}
      ></div>
      <div
        className={`love-off ${isLoved ? "display-none" : ""}`}
        onClick={HandleLoveYN}
      ></div>
    </div>
  );
}
