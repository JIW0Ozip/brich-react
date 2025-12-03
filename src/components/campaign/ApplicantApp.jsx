import ApplicantList from "./ApplicantList.jsx";

export default function ApplicantApp() {
  return (
    <div className="campaign-wrapper">
      <div className="campaign-list-wrapper">
        <ApplicantList.header
          rcrtEndDt="2025-12-03"
          adoptCount={5}
          rcrtPrsnn={5}
        />
        <ApplicantList.item
          pnltCnt={5}
          cmpnPstAdptId="test"
          logId="test"
          usrId="test"
          blgAddrs="test"
          avrgVstrCnt={5312}
          blgNghbrCnt={3312}
          scrpCnt={5432}
          ttlVstrCnt={4123}
          sttsCd="test"
        />
      </div>
    </div>
  );
}
