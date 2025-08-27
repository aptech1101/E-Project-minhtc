#!/usr/bin/env node

/**
 * Font Awesome Cleanup Script
 * 
 * This script identifies old Font Awesome files that can be safely removed
 * after migrating to the unified Font Awesome 6.5.1 setup.
 */

const fs = require('fs');
const path = require('path');

// Directories containing old Font Awesome files
const directories = [
    'homepage_files',
    'buy-tickets_files', 
    'dining_files',
    'employment_files',
    'groups_files',
    'keansburg-park_files',
    'media-press_files',
    'plan-visit_files',
    'privacy-policy_files',
    'runaway-rapids_files'
];

// Files to look for
const fontAwesomeFiles = [
    'font-awesome.css',
    'font-awesome.min.css'
];

console.log('🔍 Font Awesome Cleanup Analysis');
console.log('================================\n');

let totalFilesFound = 0;
let totalSize = 0;

directories.forEach(dir => {
    if (fs.existsSync(dir)) {
        console.log(`📁 Checking directory: ${dir}`);
        
        fontAwesomeFiles.forEach(file => {
            const filePath = path.join(dir, file);
            if (fs.existsSync(filePath)) {
                const stats = fs.statSync(filePath);
                const sizeKB = (stats.size / 1024).toFixed(2);
                totalSize += stats.size;
                totalFilesFound++;
                
                console.log(`   ❌ Found: ${file} (${sizeKB} KB)`);
            }
        });
    }
});

const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2);

console.log('\n📊 Summary:');
console.log(`   Total files found: ${totalFilesFound}`);
console.log(`   Total size: ${totalSizeMB} MB`);
console.log('\n💡 These files can be safely removed since we now use:');
console.log('   ✅ assets/css/font-awesome-unified.css (Font Awesome 6.5.1)');
console.log('\n🚀 To remove these files, run:');
console.log('   npm run cleanup-font-awesome');

// Create a cleanup script
const cleanupScript = `#!/bin/bash
# Font Awesome Cleanup Script
# Removes old Font Awesome files after migration to unified version

echo "🧹 Cleaning up old Font Awesome files..."

${directories.map(dir => 
    fontAwesomeFiles.map(file => 
        `rm -f "${dir}/${file}"`
    ).join('\n')
).join('\n')}

echo "✅ Cleanup complete!"
echo "📁 Old Font Awesome files removed"
echo "🎯 Now using: assets/css/font-awesome-unified.css"
`;

fs.writeFileSync('cleanup-font-awesome.sh', cleanupScript);
fs.chmodSync('cleanup-font-awesome.sh', '755');

console.log('\n📝 Created cleanup script: cleanup-font-awesome.sh');
console.log('   Run: ./cleanup-font-awesome.sh');
