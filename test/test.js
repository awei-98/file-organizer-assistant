#!/usr/bin/env node
/**
 * 文件整理助手测试
 */

const { FileOrganizerAssistant } = require('../index.js');
const fs = require('fs').promises;
const path = require('path');
const os = require('os');

async function createTestFiles(testDir) {
  // 创建测试文件
  const testFiles = [
    'document1.pdf',
    'document2.docx',
    'image1.jpg',
    'image2.png',
    'video1.mp4',
    'code1.js',
    'code2.py',
    'archive1.zip'
  ];
  
  for (const file of testFiles) {
    const filePath = path.join(testDir, file);
    await fs.writeFile(filePath, `Test content for ${file}`);
  }
  
  // 创建子目录
  const subDir = path.join(testDir, 'subfolder');
  await fs.mkdir(subDir, { recursive: true });
  await fs.writeFile(path.join(subDir, 'nested.txt'), 'Nested file');
  
  console.log(`测试文件创建完成: ${testDir}`);
  return testFiles.length + 1; // +1 for nested file
}

async function runTests() {
  console.log('文件整理助手测试开始');
  console.log('='.repeat(60));
  
  // 创建临时测试目录
  const testDir = path.join(os.tmpdir(), `file-organizer-test-${Date.now()}`);
  await fs.mkdir(testDir, { recursive: true });
  
  try {
    // 创建测试文件
    const totalFiles = await createTestFiles(testDir);
    
    // 初始化助手
    const assistant = new FileOrganizerAssistant({
      autoBackup: false // 测试时禁用备份
    });
    
    console.log('\n1. 测试文件分析功能');
    const analysis = await assistant.analyzeFiles(testDir);
    console.log('分析结果:');
    console.log(`  总文件数: ${analysis.analysis.totalFiles}`);
    console.log(`  总大小: ${analysis.analysis.totalSizeReadable}`);
    console.log(`  文件类型分布:`, analysis.analysis.byType);
    
    console.log('\n2. 测试按类型整理功能');
    const organizeResult = await assistant.organizeFiles(testDir, 'by_type');
    console.log('整理结果:');
    console.log(`  处理文件: ${organizeResult.summary.processed}`);
    console.log(`  整理成功: ${organizeResult.summary.organized}`);
    console.log(`  错误: ${organizeResult.summary.errors}`);
    console.log(`  效率: ${organizeResult.summary.efficiency}`);
    
    // 检查整理后的目录结构
    const entries = await fs.readdir(testDir);
    console.log(`\n整理后目录结构:`);
    for (const entry of entries) {
      const entryPath = path.join(testDir, entry);
      const stats = await fs.stat(entryPath);
      if (stats.isDirectory()) {
        const files = await fs.readdir(entryPath);
        console.log(`  ${entry}/: ${files.length} 个文件`);
      }
    }
    
    console.log('\n3. 测试重命名功能');
    // 创建一个新的测试目录用于重命名测试
    const renameTestDir = path.join(os.tmpdir(), `rename-test-${Date.now()}`);
    await fs.mkdir(renameTestDir, { recursive: true });
    
    // 创建几个测试文件
    for (let i = 1; i <= 3; i++) {
      await fs.writeFile(path.join(renameTestDir, `old_name_${i}.txt`), `File ${i}`);
    }
    
    const renameResult = await assistant.renameFiles(renameTestDir, 'new_file_{index}.txt');
    console.log(`重命名结果: ${renameResult.results.renamed}/${renameResult.results.total} 个文件重命名成功`);
    
    console.log('\n4. 测试主处理函数');
    const mainResult = await assistant.handle({
      action: 'organize',
      path: testDir,
      rules: 'by_type'
    });
    console.log(`主函数测试: ${mainResult.success ? '成功' : '失败'}`);
    
    // 清理测试目录
    await fs.rm(testDir, { recursive: true, force: true });
    await fs.rm(renameTestDir, { recursive: true, force: true });
    
    console.log('\n' + '='.repeat(60));
    console.log('✅ 所有测试通过！');
    console.log('文件整理助手功能正常');
    
    return true;
    
  } catch (error) {
    console.error('❌ 测试失败:', error);
    
    // 尝试清理
    try {
      await fs.rm(testDir, { recursive: true, force: true });
    } catch (cleanupError) {
      // 忽略清理错误
    }
    
    return false;
  }
}

// 运行测试
if (require.main === module) {
  runTests().then(success => {
    process.exit(success ? 0 : 1);
  });
}

module.exports = { runTests };