// ============================================
// TOOPIC SEARCH - Koristi SerpAPI
// ============================================

// Tvoj SerpAPI ključ (iz https://serpapi.com)
const SERP_API_KEY = 'a3e823821825f367b71d7ea198b397adc59fc213';

async function search() {
    const query = document.getElementById('searchInput').value.trim();
    const resultsDiv = document.getElementById('results');
    const statusDiv = document.getElementById('status');
    
    if (!query) {
        statusDiv.textContent = '⚠️ Unesi pojam za pretragu';
        return;
    }
    
    // Proveri da li je korisnik ulogovan
    const auth = localStorage.getItem('toopic_auth');
    if (!auth) {
        statusDiv.textContent = '❌ Moraš biti ulogovan!';
        return;
    }
    
    const user = JSON.parse(auth);
    
    statusDiv.textContent = '🔍 Pretražujem...';
    resultsDiv.innerHTML = '';
    
    // SerpAPI URL
    const url = `https://serpapi.com/search.json?q=${encodeURIComponent(query)}&hl=sr&gl=rs&google_domain=google.rs&api_key=${SERP_API_KEY}`;
    
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (data.error) {
            statusDiv.textContent = '❌ ' + data.error;
            return;
        }
        
        const results = data.organic_results || [];
        
        if (results.length === 0) {
            resultsDiv.innerHTML = '<p style="text-align:center;color:#9aa0a6;">Nema rezultata 😕</p>';
            statusDiv.textContent = '';
            return;
        }
        
        // Prikaži rezultate
        let html = '';
        results.forEach(r => {
            html += `
                <div class="result-item">
                    <div class="url">${r.displayed_link || r.link}</div>
                    <a href="${r.link}" target="_blank">${r.title}</a>
                    <p>${r.snippet || ''}</p>
                </div>
            `;
        });
        
        resultsDiv.innerHTML = html;
        statusDiv.textContent = `✅ ${data.search_information?.total_results || results.length} rezultata za "${query}"`;
        
    } catch (error) {
        statusDiv.textContent = '❌ Greška pri pretrazi! Proveri internet.';
        console.error(error);
    }
}

// Enter klik
document.getElementById('searchInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter') search();
});