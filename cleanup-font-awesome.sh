#!/bin/bash
# Font Awesome Cleanup Script
# Removes old Font Awesome files after migration to unified version

echo "🧹 Cleaning up old Font Awesome files..."

rm -f "homepage_files/font-awesome.css"
rm -f "homepage_files/font-awesome.min.css"
rm -f "buy-tickets_files/font-awesome.css"
rm -f "buy-tickets_files/font-awesome.min.css"
rm -f "dining_files/font-awesome.css"
rm -f "dining_files/font-awesome.min.css"
rm -f "employment_files/font-awesome.css"
rm -f "employment_files/font-awesome.min.css"
rm -f "groups_files/font-awesome.css"
rm -f "groups_files/font-awesome.min.css"
rm -f "keansburg-park_files/font-awesome.css"
rm -f "keansburg-park_files/font-awesome.min.css"
rm -f "media-press_files/font-awesome.css"
rm -f "media-press_files/font-awesome.min.css"
rm -f "plan-visit_files/font-awesome.css"
rm -f "plan-visit_files/font-awesome.min.css"
rm -f "privacy-policy_files/font-awesome.css"
rm -f "privacy-policy_files/font-awesome.min.css"
rm -f "runaway-rapids_files/font-awesome.css"
rm -f "runaway-rapids_files/font-awesome.min.css"

echo "✅ Cleanup complete!"
echo "📁 Old Font Awesome files removed"
echo "🎯 Now using: assets/css/font-awesome-unified.css"
