/**
 * 1. 전역 상태 및 초기 데이터
 */
let devices = [
    { id: 'AMR-001', name: 'AMR Alpha', battery: 87, x: 12.45, y: 8.32, status: 'online', type: 'AMR' },
    { id: 'AGV-001', name: 'AGV Transport-1', battery: 45, x: 5.12, y: 15.67, status: 'online', type: 'AGV' },
    { id: 'ARM-001', name: 'Robot Arm A', battery: 100, x: -0.07, y: -0.14, status: 'online', type: 'ARM' }
];

/**
 * 2. 로그인 및 권한 관리 (Role-Based Access Control)
 */
async function handleLogin() {
    const id = document.getElementById('login-id').value;
    const pw = document.getElementById('login-pw').value;
    const msg = document.getElementById('login-msg');
    const btn = document.getElementById('login-btn');

    if (!id || !pw) {
        if(msg) msg.innerText = "아이디와 비밀번호를 입력해주세요.";
        return;
    }

    btn.innerText = "AUTHENTICATING...";
    btn.disabled = true;

    try {
        // [서버 연동 포인트] 실제 환경에서는 fetch('/api/login') 사용
        await new Promise(resolve => setTimeout(resolve, 800)); // 시뮬레이션

        let role = (id === 'admin') ? 'ADMIN' : 'USER';
        
        // 브라우저 세션에 권한 저장 (임시 유지)
        localStorage.setItem('userRole', role);
        
        // 권한에 따른 자동 리다이렉트
        location.href = (role === 'ADMIN') ? 'admin.html' : 'user.html';

    } catch (error) {
        if(msg) msg.innerText = "로그인 중 오류가 발생했습니다.";
        btn.disabled = false;
        btn.innerText = "SECURE LOGIN";
    }
}

// 페이지 로드 시 권한 체크 (비정상 접근 차단)
function checkAccess(requiredRole) {
    const currentRole = localStorage.getItem('userRole');
    if (!currentRole) {
        alert("로그인이 필요합니다.");
        location.href = 'login.html';
        return;
    }
    if (requiredRole && currentRole !== requiredRole) {
        alert("접근 권한이 없습니다.");
        location.href = (currentRole === 'ADMIN') ? 'admin.html' : 'user.html';
    }
}

function logout() {
    localStorage.removeItem('userRole');
    location.href = 'login.html';
}

/**
 * 3. 하드웨어 데이터 렌더링 및 시뮬레이션
 */
function renderDevices() {
    const list = document.getElementById('device-list');
    if (!list) return;

    list.innerHTML = devices.map(d => `
        <div class="device-card">
            <div style="display:flex; justify-content:space-between; font-size:10px;">
                <span class="text-blue">[${d.type}]</span>
                <span class="status-dot"></span>
            </div>
            <div style="margin:5px 0"><strong>${d.name}</strong></div>
            <div class="battery-bar"><div class="battery-fill" style="width:${d.battery}%"></div></div>
            <div style="display:flex; justify-content:space-between; font-size:11px; color:#aaa">
                <span>Pos: ${d.x.toFixed(2)}, ${d.y.toFixed(2)}</span>
                <span>${d.battery}%</span>
            </div>
        </div>
    `).join('');
}

setInterval(() => {
    devices = devices.map(d => ({
        ...d,
        battery: Math.max(0, d.battery - (Math.random() > 0.98 ? 1 : 0)),
        x: d.x + (Math.random() - 0.5) * 0.05,
        y: d.y + (Math.random() - 0.5) * 0.05
    }));
    renderDevices();
    const pingEl = document.getElementById('ping');
    if (pingEl) pingEl.innerText = Math.floor(20 + Math.random() * 15) + 'ms';
}, 1000);

/**
 * 4. 관리자 전용 UI 조작
 */
function addNewDevice() {
    const nameInput = document.getElementById('new-name');
    if (!nameInput || !nameInput.value) return;
    devices.push({ id: Date.now(), name: nameInput.value, type: 'AMR', battery: 100, x: 5, y: 5, status: 'online' });
    renderDevices();
    nameInput.value = '';
    toggleForm();
}

function toggleForm() {
    const form = document.getElementById('add-form');
    if (form) form.style.display = (form.style.display === 'none') ? 'block' : 'none';
}

function sendCommand(msg) {
    alert(`[ADMIN] 명령 하달: ${msg}`);
}