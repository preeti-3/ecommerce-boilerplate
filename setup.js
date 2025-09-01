const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🚀 Setting up Ecommerce Boilerplate...\n');

// Check if .env files exist
const backendEnvPath = path.join(__dirname, 'backend', '.env');
const frontendEnvPath = path.join(__dirname, 'frontend', '.env');

if (!fs.existsSync(backendEnvPath)) {
  console.log('❌ Backend .env file not found!');
  console.log('📝 Please copy backend/env.example to backend/.env and configure your environment variables.');
  console.log('🔧 Required variables: DATABASE_URL, JWT_SECRET, STRIPE_SECRET_KEY');
  process.exit(1);
}

if (!fs.existsSync(frontendEnvPath)) {
  console.log('❌ Frontend .env file not found!');
  console.log('📝 Please copy frontend/env.example to frontend/.env and configure your environment variables.');
  console.log('🔧 Required variables: NEXT_PUBLIC_API_URL, NEXT_PUBLIC_STRIPE_PUBLIC_KEY');
  process.exit(1);
}

console.log('✅ Environment files found');

// Install backend dependencies
console.log('\n📦 Installing backend dependencies...');
try {
  execSync('npm install', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
  console.log('✅ Backend dependencies installed');
} catch (error) {
  console.error('❌ Failed to install backend dependencies:', error.message);
  process.exit(1);
}

// Install frontend dependencies
console.log('\n📦 Installing frontend dependencies...');
try {
  execSync('npm install', { cwd: path.join(__dirname, 'frontend'), stdio: 'inherit' });
  console.log('✅ Frontend dependencies installed');
} catch (error) {
  console.error('❌ Failed to install frontend dependencies:', error.message);
  process.exit(1);
}

// Generate Prisma client
console.log('\n🔧 Generating Prisma client...');
try {
  execSync('npm run db:generate', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
  console.log('✅ Prisma client generated');
} catch (error) {
  console.error('❌ Failed to generate Prisma client:', error.message);
  process.exit(1);
}

// Push database schema
console.log('\n🗄️ Setting up database...');
try {
  execSync('npm run db:push', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
  console.log('✅ Database schema pushed');
} catch (error) {
  console.error('❌ Failed to push database schema:', error.message);
  console.log('💡 Make sure your database is running and DATABASE_URL is correct');
  process.exit(1);
}

// Seed database
console.log('\n🌱 Seeding database...');
try {
  execSync('npm run db:seed', { cwd: path.join(__dirname, 'backend'), stdio: 'inherit' });
  console.log('✅ Database seeded');
} catch (error) {
  console.error('❌ Failed to seed database:', error.message);
  process.exit(1);
}

console.log('\n🎉 Setup completed successfully!');
console.log('\n📋 Next steps:');
console.log('1. Start the backend: cd backend && npm run start:dev');
console.log('2. Start the frontend: cd frontend && npm run dev');
console.log('3. Open http://localhost:3000 in your browser');
console.log('\n🔑 Sample login credentials:');
console.log('Admin: admin@example.com / admin123');
console.log('Customer: customer@example.com / customer123');
console.log('\n📚 API Documentation: http://localhost:3001/api');
