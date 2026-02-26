#!/bin/bash

echo "🌾 FarmConnect Setup Script"
echo "============================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js v16 or higher."
    exit 1
fi

echo "✅ Node.js version: $(node --version)"

# Check if PostgreSQL is installed
if ! command -v psql &> /dev/null; then
    echo "❌ PostgreSQL is not installed. Please install PostgreSQL v13 or higher."
    exit 1
fi

echo "✅ PostgreSQL is installed"

# Check if Redis is installed
if ! command -v redis-cli &> /dev/null; then
    echo "⚠️  Redis is not installed. Install Redis for caching features."
else
    echo "✅ Redis is installed"
fi

echo ""
echo "📦 Installing dependencies..."
npm install

if [ $? -ne 0 ]; then
    echo "❌ Failed to install dependencies"
    exit 1
fi

echo "✅ Dependencies installed"
echo ""

# Check if .env exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env file with your configuration"
    echo ""
fi

# Database setup
echo "🗄️  Database Setup"
echo "=================="
read -p "Do you want to create the database? (y/n): " create_db

if [ "$create_db" = "y" ]; then
    read -p "Enter database name (default: farmconnect): " db_name
    db_name=${db_name:-farmconnect}
    
    echo "Creating database: $db_name"
    createdb $db_name 2>/dev/null
    
    if [ $? -eq 0 ]; then
        echo "✅ Database created"
    else
        echo "⚠️  Database might already exist or creation failed"
    fi
    
    echo ""
    read -p "Do you want to run the schema? (y/n): " run_schema
    
    if [ "$run_schema" = "y" ]; then
        echo "Running schema..."
        psql -d $db_name -f server/database/schema.sql
        
        if [ $? -eq 0 ]; then
            echo "✅ Schema created successfully"
        else
            echo "❌ Schema creation failed"
            exit 1
        fi
    fi
    
    echo ""
    read -p "Do you want to load sample data? (y/n): " load_seed
    
    if [ "$load_seed" = "y" ]; then
        echo "Loading sample data..."
        psql -d $db_name -f server/database/seed.sql
        
        if [ $? -eq 0 ]; then
            echo "✅ Sample data loaded"
        else
            echo "⚠️  Sample data loading failed"
        fi
    fi
fi

echo ""
echo "✅ Setup Complete!"
echo ""
echo "📋 Next Steps:"
echo "1. Edit .env file with your configuration"
echo "2. Start Redis: redis-server"
echo "3. Start backend: npm run dev"
echo "4. Open index.html in browser or serve with: npx http-server -p 8000"
echo ""
echo "📚 Documentation: See README_FULLSTACK.md"
echo ""
echo "🚀 Happy farming!"
