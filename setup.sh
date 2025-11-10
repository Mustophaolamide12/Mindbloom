#!/bin/bash

echo "🌸 MoodBloom Setup Script"
echo "========================="
echo ""

# Check if npm cache needs fixing
echo "Checking npm permissions..."
if [ ! -w "$HOME/.npm" ]; then
  echo "⚠️  NPM cache folder has permission issues."
  echo "Run this command first:"
  echo "  sudo chown -R $(id -u):$(id -g) \"$HOME/.npm\""
  echo ""
  exit 1
fi

echo "✅ NPM permissions OK"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
  echo ""
  echo "❌ Installation failed. Please check the errors above."
  exit 1
fi

echo ""
echo "✅ Dependencies installed successfully!"
echo ""

# Copy env file
if [ ! -f .env ]; then
  echo "📝 Creating .env file..."
  cp .env.example .env
  echo "✅ .env file created"
else
  echo "✅ .env file already exists"
fi

echo ""
echo "🎉 Setup complete!"
echo ""
echo "Next steps:"
echo "1. Run 'npm run dev' to start the development server"
echo "2. Open http://localhost:3000 in your browser"
echo "3. Start tracking your mood!"
echo ""
