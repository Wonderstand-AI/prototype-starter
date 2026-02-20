#!/usr/bin/env bash
set -e

if [ -z "$1" ]; then
  echo "Usage: ./setup.sh <project-name>"
  echo "Example: ./setup.sh my-cool-prototype"
  exit 1
fi

PROJECT_NAME="$1"
# Convert to title case for display (my-cool-prototype → My Cool Prototype)
DISPLAY_NAME=$(echo "$PROJECT_NAME" | sed 's/-/ /g' | awk '{for(i=1;i<=NF;i++) $i=toupper(substr($i,1,1)) tolower(substr($i,2))}1')

echo "Setting up: $PROJECT_NAME ($DISPLAY_NAME)"
echo "──────────────────────────────────────"

# 1. Update package.json name
echo "→ Updating package.json"
sed -i '' "s/\"name\": \".*\"/\"name\": \"$PROJECT_NAME\"/" package.json

# 2. Update layout metadata
echo "→ Updating layout metadata"
sed -i '' "s/title: \".*\"/title: \"$DISPLAY_NAME\"/" src/app/layout.tsx

# 3. Update nav brand
echo "→ Updating nav brand"
sed -i '' "s/>Prototype</>$DISPLAY_NAME</" src/components/layout/nav.tsx

# 4. Clean generated files
echo "→ Cleaning generated files"
rm -rf node_modules .next src/generated/prisma prisma/dev.db prisma/dev.db-journal

# 5. Remove old git history and start fresh
echo "→ Initializing fresh git repo"
rm -rf .git
git init -q

# 6. Create .env.local from example
echo "→ Creating .env.local from template"
cp .env.example .env.local

# 7. Install dependencies
echo "→ Installing dependencies"
npm install --silent

# 8. Generate Prisma client and run migrations
echo "→ Setting up database"
npx prisma generate --no-hints 2>/dev/null
npx prisma migrate dev --name init --skip-seed 2>/dev/null

# 9. Initial commit
echo "→ Creating initial commit"
git add -A
git commit -q -m "Initial setup: $DISPLAY_NAME"

echo "──────────────────────────────────────"
echo "Done!"
echo ""
echo "Next steps:"
echo "  1. Add your OpenAI key to .env.local"
echo "  2. Run: npm run dev"
