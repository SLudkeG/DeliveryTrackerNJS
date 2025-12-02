#!/usr/bin/env node

console.log('🚀 Starting services...');
console.log('⏳ Waiting for PostgreSQL and RabbitMQ to be ready...');

// Wait 5 seconds for services to start
setTimeout(() => {
  console.log('✅ Services should be ready now!');
  console.log('🚀 Starting the application...');
}, 5000);
