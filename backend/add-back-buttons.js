// Simple script to add back buttons to Settings and AI Assistant pages

// Function to add back button to a page
function addBackButton(pageName) {
    const backButtonHTML = `
        <!-- Back Button -->
        <div class="mb-6">
            <a href="dashboard.html" class="inline-flex items-center space-x-2 text-green-600 hover:text-green-700 font-medium transition-colors">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"></path>
                </svg>
                <span>Back to Dashboard</span>
            </a>
        </div>
    `;
    
    console.log(`Adding back button to ${pageName}`);
    return backButtonHTML;
}

// Instructions for manual addition:

console.log(`
=== BACK BUTTON INSTRUCTIONS ===

To add back buttons to your pages, manually add this HTML code:

${addBackButton('Settings')}

Place it right after the opening of the main content div and before the h1 title.

For example, in settings.html, add it here:
<div class="container mx-auto p-6">
    <div class="max-w-4xl mx-auto">
        <!-- ADD BACK BUTTON HERE -->
        <h1 class="text-3xl font-bold text-gray-800 mb-8">Settings</h1>

And in AI.html, add it here:
<div class="container mx-auto p-6">
    <div class="max-w-4xl mx-auto">
        <!-- ADD BACK BUTTON HERE -->
        <h1 class="text-4xl font-bold text-gray-800 mb-4">AI Agricultural Assistant</h1>

The back button will:
- Show a left arrow icon
- Say "Back to Dashboard"
- Link to dashboard.html
- Have green color with hover effects
- Be positioned above the main title
- Be responsive and accessible

=== END INSTRUCTIONS ===
`);

// Export the function for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { addBackButton };
}
