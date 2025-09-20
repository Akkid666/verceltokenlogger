// Replace 'https://example.com' with your target URL
const targetUrl = 'https://discord.com/channels/@me';

// The code you want to run in the console
const codeToType = 'console.log("Hello from injected script!");';

// Open the website in a new tab
const newTab = window.open(targetUrl, '_blank');

if (newTab) {
  // Wait for the page to load
  newTab.onload = () => {
    // Inject a script into the page
    newTab.eval(`
      // Your code to run in the page context
      ${codeToType}
    `);
  };
} else {
  alert('Popup blocked! Please allow popups for this site.');
}
