/**
 * 工具函数库
 * 智能文件整理助手
 */

const fs = require('fs').promises;
const path = require('path');
const crypto = require('crypto');

/**
 * 获取文件类型分类
 */
function getFileTypeCategory(filePath) {
  const ext = path.extname(filePath).toLowerCase();
  
  const categories = {
    // 文档
    '.pdf': 'documents',
    '.doc': 'documents',
    '.docx': 'documents',
    '.txt': 'documents',
    '.rtf': 'documents',
    '.odt': 'documents',
    '.pages': 'documents',
    
    // 表格
    '.xls': 'spreadsheets',
    '.xlsx': 'spreadsheets',
    '.csv': 'spreadsheets',
    '.ods': 'spreadsheets',
    '.numbers': 'spreadsheets',
    
    // 演示文稿
    '.ppt': 'presentations',
    '.pptx': 'presentations',
    '.key': 'presentations',
    '.odp': 'presentations',
    
    // 图片
    '.jpg': 'images',
    '.jpeg': 'images',
    '.png': 'images',
    '.gif': 'images',
    '.bmp': 'images',
    '.svg': 'images',
    '.webp': 'images',
    '.tiff': 'images',
    '.ico': 'images',
    
    // 视频
    '.mp4': 'videos',
    '.avi': 'videos',
    '.mov': 'videos',
    '.wmv': 'videos',
    '.flv': 'videos',
    '.mkv': 'videos',
    '.webm': 'videos',
    
    // 音频
    '.mp3': 'audio',
    '.wav': 'audio',
    '.flac': 'audio',
    '.aac': 'audio',
    '.ogg': 'audio',
    '.m4a': 'audio',
    
    // 压缩文件
    '.zip': 'archives',
    '.rar': 'archives',
    '.7z': 'archives',
    '.tar': 'archives',
    '.gz': 'archives',
    
    // 代码文件
    '.js': 'code',
    '.ts': 'code',
    '.py': 'code',
    '.java': 'code',
    '.cpp': 'code',
    '.c': 'code',
    '.html': 'code',
    '.css': 'code',
    '.json': 'code',
    '.xml': 'code',
    '.yml': 'code',
    '.yaml': 'code',
    '.md': 'code',
    
    // 可执行文件
    '.exe': 'executables',
    '.msi': 'executables',
    '.dmg': 'executables',
    '.app': 'executables',
    '.bat': 'executables',
    '.sh': 'executables',
    
    // 字体
    '.ttf': 'fonts',
    '.otf': 'fonts',
    '.woff': 'fonts',
    '.woff2': 'fonts',
    
    // 其他
    '.iso': 'disk_images',
    '.dmg': 'disk_images',
    '.img': 'disk_images'
  };
  
  return categories[ext] || 'other';
}

/**
 * 格式化日期
 */
function formatDate(date, format = 'YYYY-MM-DD') {
  const d = new Date(date);
  
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  const hours = String(d.getHours()).padStart(2, '0');
  const minutes = String(d.getMinutes()).padStart(2, '0');
  const seconds = String(d.getSeconds()).padStart(2, '0');
  
  const formats = {
    'YYYY-MM-DD': `${year}-${month}-${day}`,
    'YYYY-MM': `${year}-${month}`,
    'YYYY/MM/DD': `${year}/${month}/${day}`,
    'YYYYMMDD': `${year}${month}${day}`,
    'YYYY-MM-DD HH:mm:ss': `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`,
    'YYYYMMDD_HHmmss': `${year}${month}${day}_${hours}${minutes}${seconds}`
  };
  
  return formats[format] || `${year}-${month}-${day}`;
}

/**
 * 获取文件大小分类
 */
function getSizeCategory(sizeInBytes) {
  const KB = 1024;
  const MB = KB * 1024;
  const GB = MB * 1024;
  
  if (sizeInBytes < 100 * KB) {
    return 'tiny';
  } else if (sizeInBytes < 1 * MB) {
    return 'small';
  } else if (sizeInBytes < 10 * MB) {
    return 'medium';
  } else if (sizeInBytes < 100 * MB) {
    return 'large';
  } else if (sizeInBytes < 1 * GB) {
    return 'huge';
  } else {
    return 'enormous';
  }
}

/**
 * 解决文件名冲突
 */
async function resolveFileNameConflict(filePath) {
  let counter = 1;
  let newPath = filePath;
  const dir = path.dirname(filePath);
  const ext = path.extname(filePath);
  const baseName = path.basename(filePath, ext);
  
  while (true) {
    try {
      await fs.access(newPath);
      // 文件存在，尝试下一个名称
      newPath = path.join(dir, `${baseName}_${counter}${ext}`);
      counter++;
    } catch (error) {
      // 文件不存在，可以使用这个名称
      break;
    }
  }
  
  return newPath;
}

/**
 * 计算文件哈希值（简化版）
 */
async function calculateFileHash(filePath, algorithm = 'md5') {
  try {
    // 简化实现：使用文件大小和修改时间作为哈希
    const stats = await fs.stat(filePath);
    const content = `${filePath}-${stats.size}-${stats.mtime.getTime()}`;
    return crypto.createHash(algorithm).update(content).digest('hex');
  } catch (error) {
    // 如果出错，返回基于文件名的哈希
    return crypto.createHash(algorithm).update(filePath).digest('hex');
  }
}

/**
 * 选择要保留的文件
 */
function selectFileToKeep(file1, file2, strategy = 'newer') {
  switch (strategy) {
    case 'newer':
      return file1.mtime > file2.mtime ? file1 : file2;
    case 'older':
      return file1.mtime < file2.mtime ? file1 : file2;
    case 'larger':
      return file1.size > file2.size ? file1 : file2;
    case 'smaller':
      return file1.size < file2.size ? file1 : file2;
    case 'first':
      return file1;
    case 'second':
      return file2;
    default:
      return file1.mtime > file2.mtime ? file1 : file2;
  }
}

/**
 * 清理文件名
 */
function cleanFileName(fileName) {
  // 移除特殊字符，保留字母、数字、中文、下划线、连字符
  return fileName
    .replace(/[<>:"/\\|?*]/g, '_')  // 移除Windows非法字符
    .replace(/\s+/g, '_')           // 空格替换为下划线
    .replace(/_{2,}/g, '_')         // 多个下划线合并为一个
    .replace(/^_+|_+$/g, '');       // 移除开头和结尾的下划线
}

/**
 * 格式化文件大小
 */
function formatFileSize(bytes) {
  if (bytes === 0) return '0 B';
  
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

/**
 * 转换文件格式（简化版，实际需要相应库）
 */
async function convertFileFormat(filePath, targetFormat, options = {}) {
  // 这里是一个简化实现
  // 实际的文件转换需要相应的库，如：
  // - 图片转换：sharp, jimp
  // - 文档转换：pdf-lib, mammoth
  // - 音频/视频转换：ffmpeg
  
  const ext = path.extname(filePath).toLowerCase();
  const basePath = filePath.substring(0, filePath.length - ext.length);
  const newPath = `${basePath}.${targetFormat}`;
  
  try {
    // 简化实现：直接复制文件并修改扩展名
    // 实际应用中应该使用相应的转换库
    await fs.copyFile(filePath, newPath);
    return true;
  } catch (error) {
    console.warn(`文件转换失败 ${filePath} -> ${newPath}:`, error.message);
    return false;
  }
}

/**
 * 验证文件路径安全性
 */
function validateFilePath(filePath) {
  // 防止目录遍历攻击
  const normalizedPath = path.normalize(filePath);
  
  // 检查是否包含危险的路径模式
  const dangerousPatterns = [
    /\.\./g,           // 目录遍历
    /\/\/+/g,          // 多个斜杠
    /\\+/g,            // 多个反斜杠
    /^[a-zA-Z]:\\/g    // Windows驱动器（需要额外检查）
  ];
  
  for (const pattern of dangerousPatterns) {
    if (pattern.test(normalizedPath)) {
      return false;
    }
  }
  
  return true;
}

/**
 * 获取文件信息
 */
async function getFileInfo(filePath) {
  try {
    const stats = await fs.stat(filePath);
    
    return {
      path: filePath,
      name: path.basename(filePath),
      extension: path.extname(filePath).toLowerCase(),
      size: stats.size,
      sizeFormatted: formatFileSize(stats.size),
      created: stats.birthtime,
      modified: stats.mtime,
      accessed: stats.atime,
      isDirectory: stats.isDirectory(),
      isFile: stats.isFile(),
      permissions: {
        readable: true, // 简化，实际需要检查
        writable: true,
        executable: false
      }
    };
  } catch (error) {
    throw new Error(`无法获取文件信息 ${filePath}: ${error.message}`);
  }
}

/**
 * 批量处理文件
 */
async function batchProcessFiles(files, processFunction, options = {}) {
  const results = {
    processed: 0,
    success: 0,
    failed: 0,
    errors: []
  };
  
  const concurrency = options.concurrency || 5;
  const batches = [];
  
  // 将文件分成批次
  for (let i = 0; i < files.length; i += concurrency) {
    batches.push(files.slice(i, i + concurrency));
  }
  
  // 并行处理每个批次
  for (const batch of batches) {
    const promises = batch.map(async (file) => {
      try {
        await processFunction(file);
        results.success++;
        return { success: true, file };
      } catch (error) {
        results.failed++;
        results.errors.push({
          file: file.path || file,
          error: error.message
        });
        return { success: false, file, error: error.message };
      }
    });
    
    await Promise.all(promises);
    results.processed += batch.length;
    
    // 进度回调
    if (options.onProgress) {
      options.onProgress({
        processed: results.processed,
        total: files.length,
        success: results.success,
        failed: results.failed
      });
    }
  }
  
  return results;
}

module.exports = {
  getFileTypeCategory,
  formatDate,
  getSizeCategory,
  resolveFileNameConflict,
  calculateFileHash,
  selectFileToKeep,
  cleanFileName,
  formatFileSize,
  convertFileFormat,
  validateFilePath,
  getFileInfo,
  batchProcessFiles
};