#!/bin/bash
# SpendWise Launcher — run this to start the app at http://spendwise.com

echo ""
echo "🚀 SpendWise Launcher"
echo "========================"

# 1) Add spendwise.com to /etc/hosts if not already there
if grep -q "spendwise.com" /etc/hosts; then
    echo "✅ spendwise.com already in /etc/hosts"
else
    echo "🔑 Adding spendwise.com to /etc/hosts (requires password)..."
    echo "127.0.0.1  spendwise.com" | sudo tee -a /etc/hosts > /dev/null
    echo "✅ Added spendwise.com to /etc/hosts"
fi

# 2) Install Flask if needed
pip3 install flask flask-cors --quiet 2>/dev/null

# 3) Start the server on port 80 (needs sudo for <1024)
echo "🌐 Starting SpendWise at http://spendwise.com ..."
echo ""
cd "$(dirname "$0")"
sudo python3 app.py &
SERVER_PID=$!

sleep 2

# 4) Open in Chrome
if [ -d "/Applications/Google Chrome.app" ]; then
    open -a "Google Chrome" "http://spendwise.com"
    echo "✅ Opened in Google Chrome: http://spendwise.com"
else
    echo "ℹ️  Chrome not found. Open manually: http://spendwise.com"
fi

echo ""
echo "   Press Ctrl+C to stop the server"
wait $SERVER_PID
