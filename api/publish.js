const https = require('https');

// Helper: Make HTTP request using native 'https' module
function githubApiRequest(method, path, body, token) {
    return new Promise((resolve, reject) => {
        const options = {
            hostname: 'api.github.com',
            port: 443,
            path: path,
            method: method,
            headers: {
                'Authorization': `token ${token}`,
                'User-Agent': 'AntiGravity-Web-Automation',
                'Content-Type': 'application/json'
            }
        };

        const req = https.request(options, (res) => {
            let data = '';
            res.on('data', chunk => { data += chunk; });
            res.on('end', () => {
                let parsed = null;
                try {
                    parsed = JSON.parse(data);
                } catch (e) {
                    parsed = data;
                }
                resolve({ statusCode: res.statusCode, body: parsed });
            });
        });

        req.on('error', reject);
        if (body) {
            req.write(JSON.stringify(body));
        }
        req.end();
    });
}

module.exports = async (req, res) => {
    // Only allow POST requests
    if (req.method !== 'POST') {
        return res.status(455).json({ error: 'Method not allowed. Use POST.' });
    }

    const {
        title,
        date,
        slug,
        category,
        description,
        rating,
        affiliate_link,
        affiliate_button_text,
        pros,
        cons,
        content
    } = req.body || {};

    // Validate core fields
    if (!title || !slug || !category || !content) {
        return res.status(400).json({ error: 'Missing required fields: title, slug, category, and content are required.' });
    }

    // Construct front matter & markdown body
    const formattedDate = date ? new Date(date).toISOString() : new Date().toISOString();
    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-_]/g, '');
    const prosArray = Array.isArray(pros) ? pros : [];
    const consArray = Array.isArray(cons) ? cons : [];

    const markdownContent = `---
title: "${title.replace(/"/g, '\\"')}"
date: ${formattedDate}
slug: ${cleanSlug}
category: "${category}"
description: "${(description || '').slice(0, 160).replace(/"/g, '\\"')}"
rating: ${parseFloat(rating) || 4.5}
affiliate_link: "${affiliate_link || 'https://alza.cz'}"
affiliate_button_text: "${affiliate_button_text || 'Koupit'}"
pros:
${prosArray.map(p => `  - "${p.replace(/"/g, '\\"')}"`).join('\n')}
cons:
${consArray.map(c => `  - "${c.replace(/"/g, '\\"')}"`).join('\n')}
---
${content}
`;

    // GitHub Integration credentials
    const token = process.env.GITHUB_TOKEN;
    const repo = process.env.GITHUB_REPO; // e.g. "username/repo"
    const branch = process.env.GITHUB_BRANCH || 'main';

    // Fallback: if environment variables are not configured, output markdown content for local logs
    if (!token || !repo) {
        console.warn('GITHUB_TOKEN or GITHUB_REPO env variables not set. File compiled but not pushed.');
        return res.status(200).json({
            message: 'Webhook received. GITHUB integration env variables missing, showing compiled file.',
            filename: `content/reviews/${cleanSlug}.md`,
            content: markdownContent
        });
    }

    try {
        const filePath = `/repos/${repo}/contents/content/reviews/${cleanSlug}.md`;
        
        // 1. Check if file already exists to get its SHA
        let sha = null;
        const checkRes = await githubApiRequest('GET', filePath + `?ref=${branch}`, null, token);
        if (checkRes.statusCode === 200 && checkRes.body && checkRes.body.sha) {
            sha = checkRes.body.sha;
        }

        // 2. Commit file to GitHub via API
        const commitBody = {
            message: `Auto-publish: ${title}`,
            content: Buffer.from(markdownContent).toString('base64'),
            branch: branch
        };
        if (sha) {
            commitBody.sha = sha; // Overwrite existing file
        }

        const commitRes = await githubApiRequest('PUT', filePath, commitBody, token);

        if (commitRes.statusCode === 200 || commitRes.statusCode === 201) {
            return res.status(200).json({
                success: true,
                message: `Successfully published and committed to GitHub: content/reviews/${cleanSlug}.md`,
                commit: commitRes.body.commit.sha
            });
        } else {
            console.error('GitHub API error response:', commitRes.body);
            return res.status(commitRes.statusCode).json({
                error: 'Failed to commit file to GitHub',
                details: commitRes.body
            });
        }
    } catch (err) {
        console.error('Error during Git commit webhook:', err);
        return res.status(500).json({ error: 'Internal Server Error', message: err.message });
    }
};
