# .vscode(`C:\Users\<user>\.vscode`)中設定
# keybindings(`C:\Users\<user>\.vscode\keybindings.json`)
```json
[
    {
        "key": "ctrl+l",
        "command": "workbench.action.tasks.runTask",
        "args": "Remove Extra Blank Lines"
    },
    {
        "key": "ctrl+*",
        "command": "workbench.action.tasks.runTask",
        "args": "test-user-task"
    }
]
```
# tasks(`C:\Users\<user>\.vscode\tasks.json`)
```json
{
    "version": "2.0.0",
    "tasks": [
        {
            "label": "Remove Extra Blank Lines",
            "type": "shell",
            "command": "sed -i 's/\\n\\{3,\\}/\\n\\n/g' ${file}",
            "problemMatcher": [],
            "presentation": {
                "echo": true, // 是否在终端显示执行的命令
                "reveal": "always", // 何时显示终端面板
                "focus": false // 是否聚焦到终端
            }
        },
        {
            "label": "test-user-task",
            "type": "shell",
            "command": "echo",
            "args": [
                "=== 用户任务执行成功! ==="
            ],
            "problemMatcher": [], //內置解析器用來進行錯誤分析
            "presentation": {
                "echo": true, // 是否在终端显示执行的命令
                "reveal": "always", // 何时显示终端面板
                "focus": false // 是否聚焦到终端
            }
        }
    ]
}
```
# debug模式
<kbd>F1</kbd>+`Developer: Toggle Keyboard Shortcuts Troubleshooting`