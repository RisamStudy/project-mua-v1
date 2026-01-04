#!/usr/bin/env node

const fs = require('fs');
const path = require('path');

console.log('🔍 Validating deployment readiness...\n');

let errors = [];
let warnings = [];

// Check environment variables
function checkEnvironmentVariables() {
  console.log('📋 Checking environment variables...');
  
  const requiredEnvVars = [
    'DATABASE_URL',
    'JWT_SECRET',
    'NODE_ENV'
  ];
  
  const envFile = '.env.production';
  if (!fs.existsSync(envFile)) {
    errors.push(`❌ Missing ${envFile} file`);
    return;
  }
  
  const envContent = fs.readFileSync(envFile, 'utf8');
  
  requiredEnvVars.forEach(varName => {
    if (!envContent.includes(`${varName}=`) || envContent.includes(`${varName}="CHANGE-THIS`)) {
      errors.push(`❌ ${varName} not properly configured in ${envFile}`);
    } else {
      console.log(`  ✅ ${varName} configured`);
    }
  });
  
  // Check JWT secret strength
  const jwtMatch = envContent.match(/JWT_SECRET="([^"]+)"/);
  if (jwtMatch && jwtMatch[1].length < 32) {
    warnings.push(`⚠️  JWT_SECRET should be at least 32 characters long`);
  }
  
  // Check database URL format for cPanel
  const dbMatch = envContent.match(/DATABASE_URL="([^"]+)"/);
  if (dbMatch && !dbMatch[1].includes('connection_limit')) {
    warnings.push(`⚠️  DATABASE_URL should include connection_limit parameter`);
  }
}

// Check required files
function checkRequiredFiles() {
  console.log('\n📁 Checking required files...');
  
  const requiredFiles = [
    'package.json',
    'next.config.js',
    'middleware.ts',
    'lib/prisma.ts',
    'app/api/health/route.ts'
  ];
  
  requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
      console.log(`  ✅ ${file} exists`);
    } else {
      errors.push(`❌ Missing required file: ${file}`);
    }
  });
}
// Check package.json dependencies
function checkDependencies() {
  console.log('\n📦 Checking dependencies...');
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  // Check for problematic dependencies
  const problematicDeps = {
    'puppeteer': 'Heavy dependency, consider using jsPDF instead'
  };
  
  Object.keys(problematicDeps).forEach(dep => {
    if (packageJson.dependencies[dep]) {
      warnings.push(`⚠️  ${dep}: ${problematicDeps[dep]}`);
    }
  });
  
  // Check for required dependencies
  const requiredDeps = ['@prisma/client', 'next', 'react'];
  requiredDeps.forEach(dep => {
    if (packageJson.dependencies[dep]) {
      console.log(`  ✅ ${dep} installed`);
    } else {
      errors.push(`❌ Missing required dependency: ${dep}`);
    }
  });
}

// Check build configuration
function checkBuildConfig() {
  console.log('\n🔧 Checking build configuration...');
  
  const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
  
  if (packageJson.scripts.build && packageJson.scripts.build.includes('NEXT_DISABLE_TURBOPACK=1')) {
    console.log('  ✅ Turbopack disabled (good for cPanel)');
  } else {
    warnings.push('⚠️  Consider disabling Turbopack for cPanel compatibility');
  }
  
  if (packageJson.scripts.start) {
    console.log('  ✅ Start script configured');
  } else {
    errors.push('❌ Missing start script in package.json');
  }
}

// Check memory configuration
function checkMemoryConfig() {
  console.log('\n💾 Checking memory configuration...');
  
  const envFile = '.env.production';
  if (fs.existsSync(envFile)) {
    const envContent = fs.readFileSync(envFile, 'utf8');
    
    if (envContent.includes('NODE_OPTIONS')) {
      console.log('  ✅ NODE_OPTIONS configured');
    } else {
      warnings.push('⚠️  Consider setting NODE_OPTIONS for memory management');
    }
  }
}

// Check security configuration
function checkSecurity() {
  console.log('\n🔒 Checking security configuration...');
  
  if (fs.existsSync('middleware.ts')) {
    const middlewareContent = fs.readFileSync('middleware.ts', 'utf8');
    
    if (middlewareContent.includes('rateLimit')) {
      console.log('  ✅ Rate limiting implemented');
    } else {
      warnings.push('⚠️  Rate limiting not found in middleware');
    }
    
    if (middlewareContent.includes('X-Frame-Options')) {
      console.log('  ✅ Security headers configured');
    } else {
      warnings.push('⚠️  Security headers not found');
    }
  }
}

// Main validation function
function runValidation() {
  checkEnvironmentVariables();
  checkRequiredFiles();
  checkDependencies();
  checkBuildConfig();
  checkMemoryConfig();
  checkSecurity();
  
  console.log('\n' + '='.repeat(50));
  console.log('📊 VALIDATION SUMMARY');
  console.log('='.repeat(50));
  
  if (errors.length === 0 && warnings.length === 0) {
    console.log('🎉 All checks passed! Ready for deployment.');
    process.exit(0);
  }
  
  if (errors.length > 0) {
    console.log('\n🚨 CRITICAL ERRORS (must fix before deployment):');
    errors.forEach(error => console.log(error));
  }
  
  if (warnings.length > 0) {
    console.log('\n⚠️  WARNINGS (recommended to fix):');
    warnings.forEach(warning => console.log(warning));
  }
  
  console.log('\n📝 NEXT STEPS:');
  if (errors.length > 0) {
    console.log('1. Fix all critical errors listed above');
    console.log('2. Run this validation script again');
    console.log('3. Only deploy after all errors are resolved');
    process.exit(1);
  } else {
    console.log('1. Consider addressing the warnings above');
    console.log('2. Test the application locally');
    console.log('3. Deploy to cPanel');
    process.exit(0);
  }
}

// Run validation
runValidation();