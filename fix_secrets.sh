#!/bin/bash

# Add .gitignore
git add .gitignore

# Remove all files and re-add (to respect .gitignore)
git rm -r --cached .
git add .

# Commit
git commit -m "Fix: Remove secrets and add .gitignore"

echo "✅ Done! Now you can run: git push -f origin main"
