document.addEventListener("DOMContentLoaded", function () {
  const mapElement = document.getElementById("map");
  const search = mapElement.dataset.location; // "서울특별시 중구 세종대로 110"

  var mapContainer = document.getElementById("map");
  var mapOption = {
    center: new kakao.maps.LatLng(33.450701, 126.570667), // 지도의 중심좌표
    level: 3, // 지도의 확대 레벨
  };

  var map = new kakao.maps.Map(mapContainer, mapOption);

  var geocoder = new kakao.maps.services.Geocoder();

  console.log(search);

  geocoder.addressSearch(search, function (result, status) {
    if (status === kakao.maps.services.Status.OK) {
      var coords = new kakao.maps.LatLng(result[0].y, result[0].x);

      var marker = new kakao.maps.Marker({
        map: map,
        position: coords,
      });

      map.setCenter(coords);
    }
  });
});
