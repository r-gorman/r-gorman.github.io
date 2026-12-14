async function updateVisitorCounter() {
    const todayEl = document.getElementById('count-today');
    const yesterdayEl = document.getElementById('count-yesterday');
    const totalEl = document.getElementById('count-total');
    if (!todayEl || !yesterdayEl || !totalEl) return;

    const WORKER_URL = 'https://counter.jaksrescue.org';

    try {
        const todayKey = new Date().toLocaleDateString('en-CA');
        const lastCountedDay = sessionStorage.getItem('jaks_visited_day');
        const endpoint = lastCountedDay === todayKey ? WORKER_URL : `${WORKER_URL}/up`;

        const res = await fetch(endpoint);
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();

        todayEl.textContent = Number(data.today ?? 0).toLocaleString();
        yesterdayEl.textContent = Number(data.yesterday ?? 0).toLocaleString();
        totalEl.textContent = Number(data.total ?? 0).toLocaleString();

        sessionStorage.setItem('jaks_visited_day', todayKey);
    } catch (err) {
        console.error('Visitor counter error:', err);
    }
}

document.addEventListener('DOMContentLoaded', updateVisitorCounter);
