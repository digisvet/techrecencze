const fs = require('fs');
const path = require('path');

module.exports = (req, res) => {
    // Get slug from query parameters
    const { slug } = req.query;

    if (!slug) {
        return res.status(302).redirect('/');
    }

    try {
        // Read redirects mapping compiled during build
        const redirectsPath = path.join(__dirname, 'redirects.json');
        
        if (!fs.existsSync(redirectsPath)) {
            console.error('redirects.json not found at:', redirectsPath);
            return res.status(302).redirect('/');
        }

        const redirects = JSON.parse(fs.readFileSync(redirectsPath, 'utf-8'));
        const targetUrl = redirects[slug];

        if (targetUrl) {
            // Set security and cache headers
            res.setHeader('Cache-Control', 'public, max-age=86400'); // Cache for 24 hours
            res.setHeader('X-Robots-Tag', 'noindex, nofollow'); // Prevent search engines from indexing redirects
            
            // Redirect using 302 (Temporary Redirect) so search engines don't transfer page rank
            return res.status(302).redirect(targetUrl);
        } else {
            console.warn(`Redirect target not found for slug: ${slug}`);
            return res.status(302).redirect('/');
        }
    } catch (error) {
        console.error('Error handling redirect:', error);
        return res.status(302).redirect('/');
    }
};
