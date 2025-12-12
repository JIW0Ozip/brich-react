// KakaoMap.jsx
import { useEffect, useRef } from "react";

export default function KakaoMap({ address }) {
  const mapRef = useRef(null);

  useEffect(() => {
    if (!address) return;
    if (!window.kakao || !window.kakao.maps) return;

    const { kakao } = window;

    const mapOption = {
      center: new kakao.maps.LatLng(33.450701, 126.570667),
      level: 3,
    };

    const map = new kakao.maps.Map(mapRef.current, mapOption);
    const geocoder = new kakao.maps.services.Geocoder();

    geocoder.addressSearch(address, function (result, status) {
      if (status === kakao.maps.services.Status.OK) {
        const coords = new kakao.maps.LatLng(result[0].y, result[0].x);

        new kakao.maps.Marker({
          map,
          position: coords,
        });

        map.setCenter(coords);
      }
    });
  }, [address]);

  return (
    <div
      id="map"
      ref={mapRef}
      style={{ width: "500px", height: "400px" }}
      data-location={address}
    />
  );
}
