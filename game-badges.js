// ==========================================
// FILE: game-badges.js
// TÍNH NĂNG: GAMING HUB (Đã tối ưu Vue - Chỉ chứa Logic Game)
// ==========================================

import { startMathMaze } from './games/math-maze.js';
import './games/dungeon-adventure.js'; 

export function initGameBadges() {
    // Hàm này sẽ tìm các nút bấm (đã được Vue tạo sẵn trong index.html) và gắn tính năng vào
    const setupGameListeners = () => {
        const mathBtn = document.getElementById('open-math-maze-btn');
        const dungeonBtn = document.getElementById('open-dungeon-btn');

        if (mathBtn && !mathBtn.dataset.bound) {
            mathBtn.dataset.bound = "true"; // Đánh dấu để không gắn sự kiện 2 lần
            mathBtn.onclick = () => {
                const hubLobby = document.getElementById('gaming-hub-lobby');
                const dynamicContainer = document.getElementById('dynamic-game-container');
                startMathMaze(hubLobby, dynamicContainer);
            };
        }

        if (dungeonBtn && !dungeonBtn.dataset.bound) {
            dungeonBtn.dataset.bound = "true";
            dungeonBtn.onclick = () => {
                const hubLobby = document.getElementById('gaming-hub-lobby');
                const dynamicContainer = document.getElementById('dynamic-game-container');
                if (hubLobby) hubLobby.classList.add('hidden');
                dynamicContainer.classList.remove('hidden');

                if (window.DungeonAdventure && typeof window.DungeonAdventure.start === 'function') {
                    window.DungeonAdventure.start(dynamicContainer, { topic: "Cực trị hàm số", difficulty: "Medium" });
                }

                window.addEventListener('da-exit-hub', () => {
                    if (window.DungeonAdventure) window.DungeonAdventure.destroy();
                    dynamicContainer.classList.add('hidden');
                    if (hubLobby) hubLobby.classList.remove('hidden');
                }, { once: true });
            };
        }
    };

    // Chờ 1 giây để đảm bảo Vue đã render xong HTML rồi mới gắn tính năng
    setTimeout(setupGameListeners, 1000);
}