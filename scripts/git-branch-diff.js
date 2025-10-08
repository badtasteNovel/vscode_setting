const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');
const os = require('os');

const filePath = process.argv[2];
const sourceBranch = process.argv[3];
const targetBranch = process.argv[4];

console.log('🔍 開始文件比較...');
console.log(`📁 文件: ${filePath}`);
console.log(`🔄 分支: ${sourceBranch} → ${targetBranch}`);

if (!filePath || !sourceBranch || !targetBranch) {
    console.error('❌ 錯誤: 缺少必要參數');
    process.exit(1);
}

try {
    // 轉換路徑為 Git 格式
    const gitFilePath = filePath.replace(/\\/g, '/');
    
    // 創建臨時文件
    const tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'git-diff-'));
    const sourceFile = path.join(tempDir, `source_${sourceBranch.replace(/\//g, '_')}`);
    const targetFile = path.join(tempDir, `target_${targetBranch.replace(/\//g, '_')}`);
    
    console.log('💾 下載文件中...');
    const sourceContent = execSync(`git show ${sourceBranch}:${gitFilePath}`).toString();
    const targetContent = execSync(`git show ${targetBranch}:${gitFilePath}`).toString();
    
    fs.writeFileSync(sourceFile, sourceContent);
    fs.writeFileSync(targetFile, targetContent);
    
    console.log('🚀 在當前視窗開啟 diff 分頁...');
    
   // 簡化 VS Code 命令，讓系統自動處理
    execSync(`code --diff "${targetFile}" "${sourceFile}"`, { stdio: 'inherit' });
    
    console.log('✅ 完成！Diff 已開啟在當前視窗的分頁中');
    console.log(`📁 臨時文件: ${tempDir}`);
    
} catch (error) {
    console.error('❌ 錯誤:', error.message);
    process.exit(1);
}