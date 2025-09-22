/**
 * Demo Utilities for Executive Demonstration
 * Provides backup, restore, and reset functionality
 */

const fs = require('fs');
const path = require('path');

// Database file paths
const DB_PATH = path.join(__dirname, 'aigovnav.db');
const BACKUP_PATH = path.join(__dirname, 'backups');
const DEMO_BACKUP = path.join(BACKUP_PATH, 'demo-backup.db');

// Ensure backup directory exists
if (!fs.existsSync(BACKUP_PATH)) {
  fs.mkdirSync(BACKUP_PATH);
}

/**
 * Create a backup of the current database
 */
function backupDatabase() {
  const timestamp = new Date().toISOString().replace(/:/g, '-').split('.')[0];
  const backupFile = path.join(BACKUP_PATH, `backup-${timestamp}.db`);
  
  try {
    fs.copyFileSync(DB_PATH, backupFile);
    console.log(`✅ Database backed up to: ${backupFile}`);
    return backupFile;
  } catch (error) {
    console.error('❌ Backup failed:', error.message);
    return null;
  }
}

/**
 * Create a demo backup (clean state for demonstrations)
 */
function createDemoBackup() {
  try {
    fs.copyFileSync(DB_PATH, DEMO_BACKUP);
    console.log(`✅ Demo backup created at: ${DEMO_BACKUP}`);
    console.log('   This backup will be used for demo resets');
  } catch (error) {
    console.error('❌ Demo backup failed:', error.message);
  }
}

/**
 * Reset database to demo state
 */
function resetToDemo() {
  if (!fs.existsSync(DEMO_BACKUP)) {
    console.error('❌ No demo backup found. Run "node demo-utils.js create-demo" first');
    return;
  }
  
  try {
    // Create safety backup first
    const safetyBackup = backupDatabase();
    if (safetyBackup) {
      console.log(`🔒 Safety backup created: ${safetyBackup}`);
    }
    
    // Reset to demo state
    fs.copyFileSync(DEMO_BACKUP, DB_PATH);
    console.log('✅ Database reset to demo state');
    console.log('🎯 Ready for executive demonstration!');
  } catch (error) {
    console.error('❌ Reset failed:', error.message);
  }
}

/**
 * List all available backups
 */
function listBackups() {
  try {
    const files = fs.readdirSync(BACKUP_PATH);
    const backups = files.filter(f => f.endsWith('.db'));
    
    if (backups.length === 0) {
      console.log('No backups found');
      return;
    }
    
    console.log('\n📁 Available backups:');
    console.log('=' .repeat(50));
    
    backups.forEach((backup, index) => {
      const stats = fs.statSync(path.join(BACKUP_PATH, backup));
      const size = (stats.size / 1024 / 1024).toFixed(2);
      console.log(`${index + 1}. ${backup} (${size} MB)`);
    });
    
    console.log('\n💡 To restore: node demo-utils.js restore <filename>');
  } catch (error) {
    console.error('❌ Error listing backups:', error.message);
  }
}

/**
 * Restore from a specific backup
 */
function restoreBackup(filename) {
  const backupFile = path.join(BACKUP_PATH, filename);
  
  if (!fs.existsSync(backupFile)) {
    console.error(`❌ Backup file not found: ${filename}`);
    console.log('Run "node demo-utils.js list" to see available backups');
    return;
  }
  
  try {
    // Create safety backup first
    const safetyBackup = backupDatabase();
    if (safetyBackup) {
      console.log(`🔒 Safety backup created: ${safetyBackup}`);
    }
    
    // Restore
    fs.copyFileSync(backupFile, DB_PATH);
    console.log(`✅ Restored from: ${filename}`);
  } catch (error) {
    console.error('❌ Restore failed:', error.message);
  }
}

/**
 * Display demo statistics
 */
function showStats() {
  const { PrismaClient } = require('@prisma/client');
  const prisma = new PrismaClient();
  
  async function getStats() {
    try {
      const systems = await prisma.aISystem.count();
      const policyPacks = await prisma.policyPack.count();
      const users = await prisma.user.count();
      
      const riskLevels = await prisma.aISystem.groupBy({
        by: ['riskLevel'],
        _count: true
      });
      
      console.log('\n📊 Database Statistics');
      console.log('=' .repeat(50));
      console.log(`AI Systems:     ${systems}`);
      console.log(`Policy Packs:   ${policyPacks}`);
      console.log(`Users:          ${users}`);
      console.log('\nRisk Distribution:');
      
      riskLevels.forEach(level => {
        const bar = '█'.repeat(level._count * 2);
        console.log(`  ${level.riskLevel.padEnd(12)} ${bar} (${level._count})`);
      });
      
      console.log('\n✅ Database ready for demo!');
    } catch (error) {
      console.error('❌ Error getting stats:', error.message);
    } finally {
      await prisma.$disconnect();
    }
  }
  
  getStats();
}

// Command line interface
const command = process.argv[2];
const arg = process.argv[3];

switch (command) {
  case 'backup':
    backupDatabase();
    break;
    
  case 'create-demo':
    createDemoBackup();
    showStats();
    break;
    
  case 'reset':
    resetToDemo();
    break;
    
  case 'list':
    listBackups();
    break;
    
  case 'restore':
    if (!arg) {
      console.error('❌ Please specify a backup filename');
      console.log('Usage: node demo-utils.js restore <filename>');
    } else {
      restoreBackup(arg);
    }
    break;
    
  case 'stats':
    showStats();
    break;
    
  default:
    console.log('\n🎯 AI Governance Navigator - Demo Utilities');
    console.log('=' .repeat(50));
    console.log('\nCommands:');
    console.log('  backup         Create a timestamped backup');
    console.log('  create-demo    Create a clean demo backup');
    console.log('  reset          Reset to demo state');
    console.log('  list           List all backups');
    console.log('  restore <file> Restore specific backup');
    console.log('  stats          Show database statistics');
    console.log('\nExample:');
    console.log('  node demo-utils.js create-demo');
    console.log('  node demo-utils.js reset');
    break;
}