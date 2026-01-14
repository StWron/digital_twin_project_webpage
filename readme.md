\[Technical Spec] Logistics Digital Twin Dashboard (Vanilla JS Version)

1\. 프로젝트 개요

기술 스택: HTML5, CSS3, Vanilla JavaScript (No Framework / No Build Tools)



구조: 로그인, 사용자(모니터링), 관리자(제어) 3개의 물리적 페이지로 구성



목적: 서버 담당자가 React 등 프레임워크 설정 없이도 즉시 API를 연동하고 데이터를 바인딩할 수 있는 가벼운 프론트엔드 환경 제공



2\. 파일 구성 (File Structure)

login.html: 사용자/관리자 권한 식별 및 게이트웨이 페이지



user.html: 실시간 상태 모니터링 전용 페이지 (조작 UI 제거)



admin.html: 실시간 모니터링 + 장비 제어 및 추가 기능 포함 페이지



style.css: 공통 디자인 시스템 (Industrial Dark Theme, Grid Layout)



script.js: 데이터 렌더링, 실시간 시뮬레이션, 권한 가드 로직 통합 관리



3\. 데이터 규격 (Data Schema)

서버에서 하드웨어 리스트 송신 시 아래 JSON 형식을 권장합니다.



JSON



{

&nbsp; "devices": \[

&nbsp;   {

&nbsp;     "id": "string",

&nbsp;     "name": "string",

&nbsp;     "type": "AMR | AGV | ARM",

&nbsp;     "battery": 0-100 (number),

&nbsp;     "x": float (coordinates),

&nbsp;     "y": float (coordinates),

&nbsp;     "status": "online | warning | offline",

&nbsp;     "lastUpdate": "string"

&nbsp;   }

&nbsp; ]

}

4\. 백엔드 연동 가이드 (Integration Points)

4-1. 사용자 인증 및 권한 (handleLogin 함수)

현재 로직: 입력된 ID가 admin이면 ADMIN, 그 외에는 USER 권한을 부여하고 localStorage에 저장합니다.



수정 사항: 실제 서버의 Auth API와 연동 후 응답받은 JWT 토큰이나 권한 정보를 기반으로 리다이렉트되도록 수정이 필요합니다.



4-2. 실시간 데이터 바인딩 (setInterval 로직)

현재 로직: script.js 내의 devices 배열을 랜덤 수치로 업데이트하며 1초마다 renderDevices()를 실행합니다.



수정 사항: 시뮬레이션 로직을 제거하고, fetch 혹은 WebSocket을 통해 서버의 최신 장비 상태를 수신하여 devices 배열에 할당하도록 변경하십시오.



4-3. 하드웨어 제어 및 추가 (sendCommand, addNewDevice)

제어 명령: 버튼 클릭 시 sendCommand(msg)가 호출됩니다. 각 액션(MOVE, STOP 등)에 맞는 POST 요청을 구현하십시오.



장비 추가: 관리자 페이지의 addNewDevice() 내부에 DB 등록을 위한 API 통신 로직을 추가하십시오.



5\. UI/UX 구현 참고 사항

중앙 메인 뷰어 (main-viewer): 유니티 WebGL 빌드본(iframe 또는 canvas)이나 비디오 스트림 주소를 꽂을 수 있도록 레이아웃이 정중앙에 고정되어 있습니다.



보안 가드 (checkAccess): 각 페이지 상단에서 localStorage를 검사합니다. 서버 세션 체크와 병행하여 파일 접근 권한을 강화하십시오.



우측 메트릭 영역: 현재 정적 텍스트로 구성되어 있습니다. 통계 API 연동 시 id를 부여하여 동적으로 값을 갱신하기 용이한 구조입니다.

