import './style.css'

const messages = [
  "புதுமைப் பெண் திட்டம் மூலம் மாணவிகளுக்கு கல்வி தொடர ஊக்கம் வழங்கப்படுகிறது. #StalinWave2026",
  "தமிழ்நாட்டில் அரசு பள்ளி மாணவர்களுக்கு இலவச காலை உணவு திட்டம் செயல்படுகிறது. #StalinWave2026",
  "பெண்களுக்கு இலவச பேருந்து பயணம் சமூக முன்னேற்றத்திற்கு பெரிய உதவியாக உள்ளது. #StalinWave2026",
  "முதல்வரின் மருத்துவ காப்பீட்டு திட்டம் ஏழை மக்களுக்கு பாதுகாப்பாக உள்ளது. #StalinWave2026",
  "தமிழ்நாடு கல்வி வளர்ச்சியில் இந்தியாவில் முன்னணி மாநிலமாக உள்ளது. #StalinWave2026",
  "அரசு பள்ளிகளை மேம்படுத்த முதல்வர் பள்ளி மேம்பாட்டு திட்டம் செயல்படுகிறது. #StalinWave2026"
];

// Retrieve state from localStorage
function getPostedState() {
  const state = localStorage.getItem('tamil_welfare_posted_status');
  return state ? JSON.parse(state) : {};
}

// Save state to localStorage
function setPostedState(index) {
  const state = getPostedState();
  state[index] = true;
  localStorage.setItem('tamil_welfare_posted_status', JSON.stringify(state));
  renderApp(); // re-render to reflect changes
}

// Global handler for the inline onclick event
window.handlePostClick = (index, url) => {
  setPostedState(index);
  window.open(url, '_blank', 'noopener,noreferrer');
};

function renderApp() {
  const app = document.querySelector('#app');
  const postedState = getPostedState();

  const headerHtml = `
    <header class="animate-in">
      <h1>தமிழ்நாடு சமூக நலத் திட்டங்கள்</h1>
      <p class="subtitle">இந்த செய்திகளை X தளத்தில் பகிர்ந்து விழிப்புணர்வை ஏற்படுத்துங்கள்</p>
    </header>
  `;

  let rowsHtml = '';

  messages.forEach((msg, index) => {
    const encodedText = encodeURIComponent(msg);
    const intentUrl = `https://twitter.com/intent/tweet?text=${encodedText}`;

    // Highlight the hashtag
    const displayMsg = msg.replace('#StalinWave2026', '<span class="hashtag">#StalinWave2026</span>');
    const isPosted = postedState[index];

    // Button UI reflects the status
    const btnClass = isPosted ? 'share-btn btn-outline' : 'share-btn';
    const btnText = isPosted ? 'Post Again' : 'Post on X';

    rowsHtml += `
      <tr>
        <td class="msg-cell">${displayMsg}</td>
        <td class="action-cell">
          <button onclick="handlePostClick(${index}, '${intentUrl}')" class="${btnClass}">
            ${btnText}
          </button>
        </td>
      </tr>
    `;
  });

  app.innerHTML = `
    ${headerHtml}
    <main class="animate-in" style="animation-delay: 0.1s">
      <div class="table-container">
        <table>
          <thead>
            <tr>
              <th scope="col" class="th-msg" style="width: 75%;">செய்தி</th>
              <th scope="col" class="th-action" style="width: 25%;">செயல்</th>
            </tr>
          </thead>
          <tbody>
            ${rowsHtml}
          </tbody>
        </table>
      </div>
    </main>
    `;
}

renderApp();
