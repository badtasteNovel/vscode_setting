const fs = require('fs');
const path = require('path');

function removeEmptyLines(filePath) {
    try {
        console.log(`📁 處理文件: ${filePath}`);
        
        // 讀取文件內容
        const content = fs.readFileSync(filePath, 'utf8');
        
        // 分割成行，過濾掉空白行
        const lines = content.split('\n');
        const newContent = lines
            .filter(line => line.trim() !== '')
            .join('\n');
        
        // 寫回文件，不使用 BOM
        fs.writeFileSync(filePath, newContent, 'utf8');
        
        console.log(`✅ 完成！已移除 ${lines.length - newContent.split('\n').length} 個空白行`);
        
    } catch (error) {
        console.error(`❌ 錯誤: ${error.message}`);
        process.exit(1);
    }
}

// 從命令行參數獲取文件路徑
const filePath = process.argv[2];

if (!filePath) {
    console.error('❌ 請提供文件路徑');
    console.log('用法: node remove-empty-lines.js <文件路徑>');
    process.exit(1);
}

if (!fs.existsSync(filePath)) {
    console.error(`❌ 文件不存在: ${filePath}`);
    process.exit(1);
}

removeEmptyLines(filePath);