#!/bin/bash

# Git Hooks Installation Script for B2B-Revamp-UI
# This script sets up Git hooks to maintain code quality

echo "🔧 Installing Git hooks for B2B-Revamp-UI..."

# Get the root directory of the git repository
GIT_ROOT=$(git rev-parse --show-toplevel 2>/dev/null)

if [ -z "$GIT_ROOT" ]; then
    echo "❌ Error: This is not a Git repository"
    exit 1
fi

# Define paths
HOOKS_DIR="$GIT_ROOT/.githooks"
GIT_HOOKS_DIR="$GIT_ROOT/.git/hooks"

# Check if .githooks directory exists
if [ ! -d "$HOOKS_DIR" ]; then
    echo "❌ Error: .githooks directory not found at $HOOKS_DIR"
    exit 1
fi

echo "📁 Git repository: $GIT_ROOT"
echo "📁 Hooks source: $HOOKS_DIR"
echo "📁 Git hooks target: $GIT_HOOKS_DIR"

# Configure Git to use the .githooks directory
echo "⚙️  Configuring Git to use custom hooks directory..."
git config core.hooksPath .githooks

# Make all hook files executable
echo "🔐 Making hook files executable..."
for hook in "$HOOKS_DIR"/*; do
    if [ -f "$hook" ]; then
        chmod +x "$hook"
        echo "  ✅ Made $(basename "$hook") executable"
    fi
done

# Test if hooks are working
echo "🧪 Testing hook installation..."
if git config --get core.hooksPath > /dev/null; then
    echo "  ✅ Git hooks path configured successfully"
else
    echo "  ❌ Failed to configure Git hooks path"
    exit 1
fi

echo ""
echo "🎉 Git hooks installed successfully!"
echo ""
echo "📋 Available hooks:"
for hook in "$HOOKS_DIR"/*; do
    if [ -f "$hook" ]; then
        echo "  • $(basename "$hook")"
    fi
done

echo ""
echo "💡 What happens next:"
echo "  • Pre-commit: Runs ESLint, TypeScript checks, and quality checks"
echo "  • Pre-push: Validates build and runs comprehensive tests"
echo "  • Commit-msg: Ensures commit messages follow conventions"
echo ""
echo "🔧 To disable hooks temporarily: git commit --no-verify"
echo "🔧 To uninstall hooks: git config --unset core.hooksPath"
echo ""
echo "Happy coding! 🚀"
