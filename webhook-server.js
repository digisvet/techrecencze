const express = require('express');
const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve the compiled static site for local preview
app.use(express.static(path.join(__dirname, 'public')));

// Webhook endpoint for local publishing and Git-sync
app.post('/api/publish', (req, res) => {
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

    if (!title || !slug || !category || !content) {
        return res.status(400).json({ error: 'Missing required fields: title, slug, category, and content are required.' });
    }

    const formattedDate = date ? new Date(date).toISOString() : new Date().toISOString();
    const cleanSlug = slug.toLowerCase().replace(/[^a-z0-9-_]/g, '');
    const prosArray = Array.isArray(pros) ? pros : [];
    const consArray = Array.isArray(cons) ? cons : [];

    // Compile Markdown Content with Front Matter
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

    const contentDir = path.join(__dirname, 'content/reviews');
    const filePath = path.join(contentDir, `${cleanSlug}.md`);

    try {
        // Ensure content directory exists
        if (!fs.existsSync(contentDir)) {
            fs.mkdirSync(contentDir, { recursive: true });
        }

        // 1. Write markdown file to local workspace
        fs.writeFileSync(filePath, markdownContent);
        console.log(`Saved review markdown locally to: ${filePath}`);

        // 2. Trigger SSG build locally to compile HTML & sitemap
        console.log('Running SSG build...');
        execSync('node src/build.js', { stdio: 'inherit' });

        // 3. Git synchronization (git add, commit, push)
        let gitPushed = false;
        let gitLog = '';
        try {
            console.log('Synchronizing with Git...');
            // Check if git is initialized
            if (fs.existsSync(path.join(__dirname, '.git'))) {
                execSync('git add .', { stdio: 'inherit' });
                execSync(`git commit -m "Auto-publish: ${title}"`, { stdio: 'inherit' });
                execSync('git push', { stdio: 'inherit' });
                gitPushed = true;
                gitLog = 'Git commit and push completed successfully.';
            } else {
                gitLog = 'Git not initialized in this directory. Skipped sync.';
            }
        } catch (gitErr) {
            console.error('Git synchronization failed:', gitErr.message);
            gitLog = `Git push failed: ${gitErr.message}. File remains saved locally.`;
        }

        return res.status(200).json({
            success: true,
            message: `Successfully published article "${title}" locally.`,
            filename: `content/reviews/${cleanSlug}.md`,
            gitStatus: gitLog,
            previewUrl: `http://localhost:${PORT}/reviews/${cleanSlug}/`
        });

    } catch (err) {
        console.error('Error during local publishing:', err);
        return res.status(500).json({ error: 'Internal Server Error', details: err.message });
    }
});

// Start the server
app.listen(PORT, () => {
    console.log(`\n==================================================`);
    console.log(`Tech-Recenze Web Server listening on port ${PORT}`);
    console.log(`Preview Site: http://localhost:${PORT}`);
    console.log(`Webhook Gateway: http://localhost:${PORT}/api/publish`);
    console.log(`==================================================\n`);
});
