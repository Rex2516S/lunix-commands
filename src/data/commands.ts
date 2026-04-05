export interface CommandOption {
  flag: string;
  description: string;
}

export interface CommandExample {
  code: string;
  description: string;
}

export interface Command {
  id: string;
  name: string;
  category: string;
  description: string;
  syntax: string;
  options: CommandOption[];
  examples: CommandExample[];
}

export const categories = [
  "全部",
  "文件管理",
  "系统信息",
  "进程管理",
  "网络",
  "权限",
  "归档",
  "搜索与文本"
];

export const commands: Command[] = [
  {
    id: "ls",
    name: "ls",
    category: "文件管理",
    description: "列出目录内容。",
    syntax: "ls [选项]... [文件]...",
    options: [
      { flag: "-l", description: "使用长格式列出详细信息。" },
      { flag: "-a", description: "显示所有文件，包括以 . 开头的隐藏文件。" },
      { flag: "-h", description: "与 -l 结合使用，以人类可读的格式显示文件大小（例如 1K 234M 2G）。" },
      { flag: "-t", description: "按修改时间排序，最新的在最前面。" }
    ],
    examples: [
      { code: "ls -la", description: "以长格式列出所有文件（包括隐藏文件）。" },
      { code: "ls -lh", description: "以人类可读的文件大小列出文件。" }
    ]
  },
  {
    id: "cd",
    name: "cd",
    category: "文件管理",
    description: "切换当前工作目录。",
    syntax: "cd [目录]",
    options: [],
    examples: [
      { code: "cd /var/log", description: "切换到 /var/log 目录。" },
      { code: "cd ..", description: "返回上一级目录。" },
      { code: "cd ~", description: "切换到当前用户的家目录。" },
      { code: "cd -", description: "切换到上一个所在的目录。" }
    ]
  },
  {
    id: "pwd",
    name: "pwd",
    category: "文件管理",
    description: "打印当前工作目录的绝对路径。",
    syntax: "pwd [选项]...",
    options: [
      { flag: "-L", description: "打印逻辑路径（包含符号链接）。" },
      { flag: "-P", description: "打印物理路径（解析所有符号链接）。" }
    ],
    examples: [
      { code: "pwd", description: "显示当前所在的目录路径。" }
    ]
  },
  {
    id: "cp",
    name: "cp",
    category: "文件管理",
    description: "复制文件和目录。",
    syntax: "cp [选项]... 源文件 目标文件",
    options: [
      { flag: "-r, -R", description: "递归复制目录及其内容。" },
      { flag: "-i", description: "覆盖前提示确认。" },
      { flag: "-v", description: "显示正在执行的操作（详细模式）。" }
    ],
    examples: [
      { code: "cp file.txt copy.txt", description: "将 file.txt 复制为 copy.txt。" },
      { code: "cp -r dir1 dir2", description: "递归地将 dir1 复制到 dir2。" }
    ]
  },
  {
    id: "mv",
    name: "mv",
    category: "文件管理",
    description: "移动或重命名文件。",
    syntax: "mv [选项]... 源文件 目标文件",
    options: [
      { flag: "-i", description: "覆盖前提示确认。" },
      { flag: "-f", description: "强制覆盖，不提示。" },
      { flag: "-v", description: "显示正在执行的操作。" }
    ],
    examples: [
      { code: "mv oldname.txt newname.txt", description: "重命名文件。" },
      { code: "mv file.txt /path/to/dest/", description: "将文件移动到指定目录。" }
    ]
  },
  {
    id: "rm",
    name: "rm",
    category: "文件管理",
    description: "删除文件或目录。",
    syntax: "rm [选项]... 文件...",
    options: [
      { flag: "-r, -R", description: "递归删除目录及其内容。" },
      { flag: "-f", description: "强制删除，忽略不存在的文件，从不提示。" },
      { flag: "-i", description: "每次删除前提示确认。" }
    ],
    examples: [
      { code: "rm file.txt", description: "删除一个文件。" },
      { code: "rm -rf dir/", description: "强制删除一个目录及其所有内容（危险操作）。" }
    ]
  },
  {
    id: "mkdir",
    name: "mkdir",
    category: "文件管理",
    description: "创建新目录。",
    syntax: "mkdir [选项]... 目录...",
    options: [
      { flag: "-p", description: "递归创建目录（如果父目录不存在则一并创建），已存在不报错。" },
      { flag: "-v", description: "为每个创建的目录打印一条信息。" }
    ],
    examples: [
      { code: "mkdir newdir", description: "创建一个新目录。" },
      { code: "mkdir -p path/to/newdir", description: "创建嵌套的多级目录。" }
    ]
  },
  {
    id: "cat",
    name: "cat",
    category: "文件管理",
    description: "连接文件并打印到标准输出（常用于查看文件内容）。",
    syntax: "cat [选项]... [文件]...",
    options: [
      { flag: "-n", description: "对所有输出行进行编号。" },
      { flag: "-E", description: "在每行末尾显示 $ 符号。" }
    ],
    examples: [
      { code: "cat file.txt", description: "显示 file.txt 的内容。" },
      { code: "cat file1.txt file2.txt > combined.txt", description: "将两个文件合并为一个新文件。" }
    ]
  },
  {
    id: "less",
    name: "less",
    category: "文件管理",
    description: "分页查看文件内容（适合查看大文件）。",
    syntax: "less [选项] 文件",
    options: [
      { flag: "-N", description: "显示行号。" },
      { flag: "-S", description: "截断长行而不是换行显示。" }
    ],
    examples: [
      { code: "less largefile.log", description: "分页查看大型日志文件。" }
    ]
  },
  {
    id: "tail",
    name: "tail",
    category: "文件管理",
    description: "输出文件的末尾部分（默认最后10行）。",
    syntax: "tail [选项]... [文件]...",
    options: [
      { flag: "-n K", description: "输出最后 K 行，而不是默认的 10 行。" },
      { flag: "-f", description: "实时输出追加的数据（常用于监控日志）。" }
    ],
    examples: [
      { code: "tail -n 20 file.txt", description: "显示文件的最后 20 行。" },
      { code: "tail -f /var/log/syslog", description: "实时监控日志文件的变化。" }
    ]
  },
  {
    id: "uname",
    name: "uname",
    category: "系统信息",
    description: "打印系统信息。",
    syntax: "uname [选项]...",
    options: [
      { flag: "-a", description: "打印所有系统信息。" },
      { flag: "-r", description: "打印内核发行版本。" },
      { flag: "-m", description: "打印机器硬件名称（架构）。" }
    ],
    examples: [
      { code: "uname -a", description: "显示所有系统信息。" },
      { code: "uname -r", description: "显示内核版本。" }
    ]
  },
  {
    id: "df",
    name: "df",
    category: "系统信息",
    description: "报告文件系统磁盘空间使用情况。",
    syntax: "df [选项]... [文件]...",
    options: [
      { flag: "-h", description: "以人类可读的格式（如 1023M, 2G）打印大小。" },
      { flag: "-T", description: "打印文件系统类型。" }
    ],
    examples: [
      { code: "df -h", description: "以易读的格式显示磁盘空间使用情况。" }
    ]
  },
  {
    id: "du",
    name: "du",
    category: "系统信息",
    description: "估算文件和目录的空间使用情况。",
    syntax: "du [选项]... [文件]...",
    options: [
      { flag: "-h", description: "以人类可读的格式打印大小。" },
      { flag: "-s", description: "仅显示每个参数的总计大小。" }
    ],
    examples: [
      { code: "du -sh /var/log", description: "显示 /var/log 目录的总大小。" }
    ]
  },
  {
    id: "free",
    name: "free",
    category: "系统信息",
    description: "显示系统中空闲和已使用的内存量。",
    syntax: "free [选项]",
    options: [
      { flag: "-h", description: "以人类可读的格式显示输出。" },
      { flag: "-m", description: "以兆字节 (MB) 为单位显示输出。" }
    ],
    examples: [
      { code: "free -h", description: "以易读的格式显示内存使用情况。" }
    ]
  },
  {
    id: "top",
    name: "top",
    category: "进程管理",
    description: "实时显示 Linux 系统的进程和资源占用状况。",
    syntax: "top [选项]",
    options: [
      { flag: "-u 用户名", description: "仅显示指定用户的进程。" },
      { flag: "-d 秒数", description: "设置屏幕刷新的延迟时间。" }
    ],
    examples: [
      { code: "top", description: "启动 top 交互式进程查看器。" }
    ]
  },
  {
    id: "ps",
    name: "ps",
    category: "进程管理",
    description: "报告当前系统的进程快照。",
    syntax: "ps [选项]",
    options: [
      { flag: "aux", description: "以详细格式显示所有用户的所有进程。" },
      { flag: "-ef", description: "使用标准语法显示所有进程。" }
    ],
    examples: [
      { code: "ps aux", description: "列出所有正在运行的进程。" },
      { code: "ps aux | grep nginx", description: "查找与 nginx 相关的进程。" }
    ]
  },
  {
    id: "kill",
    name: "kill",
    category: "进程管理",
    description: "向进程发送信号（通常用于终止进程）。",
    syntax: "kill [选项] PID",
    options: [
      { flag: "-9", description: "发送 SIGKILL 信号（强制终止）。" },
      { flag: "-15", description: "发送 SIGTERM 信号（优雅终止，默认）。" }
    ],
    examples: [
      { code: "kill 1234", description: "优雅地终止 PID 为 1234 的进程。" },
      { code: "kill -9 1234", description: "强制终止 PID 为 1234 的进程。" }
    ]
  },
  {
    id: "ping",
    name: "ping",
    category: "网络",
    description: "向网络主机发送 ICMP 回显请求，测试网络连通性。",
    syntax: "ping [选项] 目标地址",
    options: [
      { flag: "-c 次数", description: "发送指定次数的请求后停止。" },
      { flag: "-i 秒数", description: "设置发送每个数据包之间的间隔时间。" }
    ],
    examples: [
      { code: "ping google.com", description: "持续 ping google.com。" },
      { code: "ping -c 4 8.8.8.8", description: "向 8.8.8.8 发送 4 次 ping 请求。" }
    ]
  },
  {
    id: "curl",
    name: "curl",
    category: "网络",
    description: "通过 URL 传输数据（支持 HTTP, HTTPS, FTP 等）。",
    syntax: "curl [选项] URL",
    options: [
      { flag: "-O", description: "将输出写入本地文件，文件名与远程文件相同。" },
      { flag: "-I", description: "仅获取 HTTP 响应头。" },
      { flag: "-X 方法", description: "指定使用的请求方法（如 POST, GET）。" }
    ],
    examples: [
      { code: "curl http://example.com", description: "获取并显示 example.com 的 HTML 源码。" },
      { code: "curl -O http://example.com/file.zip", description: "下载 file.zip 文件。" }
    ]
  },
  {
    id: "chmod",
    name: "chmod",
    category: "权限",
    description: "更改文件或目录的权限。",
    syntax: "chmod [选项]... 模式 文件...",
    options: [
      { flag: "-R", description: "递归更改文件和目录的权限。" },
      { flag: "+x", description: "添加可执行权限。" }
    ],
    examples: [
      { code: "chmod +x script.sh", description: "使 script.sh 具有可执行权限。" },
      { code: "chmod 755 dir/", description: "将目录权限设置为 rwxr-xr-x。" }
    ]
  },
  {
    id: "chown",
    name: "chown",
    category: "权限",
    description: "更改文件或目录的所有者和所属组。",
    syntax: "chown [选项]... [所有者][:[组]] 文件...",
    options: [
      { flag: "-R", description: "递归更改文件和目录的所有者。" }
    ],
    examples: [
      { code: "chown user:group file.txt", description: "将文件的所有者更改为 'user'，组更改为 'group'。" },
      { code: "chown -R user:user dir/", description: "递归更改目录的所有者和组。" }
    ]
  },
  {
    id: "tar",
    name: "tar",
    category: "归档",
    description: "打包和解包文件的归档工具。",
    syntax: "tar [选项...] [文件]...",
    options: [
      { flag: "-c", description: "创建一个新的归档文件。" },
      { flag: "-x", description: "从归档文件中提取文件。" },
      { flag: "-v", description: "显示处理过程中的详细信息。" },
      { flag: "-f", description: "指定归档文件的名称。" },
      { flag: "-z", description: "通过 gzip 压缩或解压归档文件。" }
    ],
    examples: [
      { code: "tar -czvf archive.tar.gz dir/", description: "将 dir/ 目录打包并使用 gzip 压缩。" },
      { code: "tar -xzvf archive.tar.gz", description: "解压 gzip 压缩的 tar 归档文件。" }
    ]
  },
  {
    id: "grep",
    name: "grep",
    category: "搜索与文本",
    description: "在文件中搜索匹配指定模式的行并打印出来。",
    syntax: "grep [选项...] 模式 [文件...]",
    options: [
      { flag: "-i", description: "忽略大小写。" },
      { flag: "-r, -R", description: "递归读取目录下的所有文件。" },
      { flag: "-v", description: "反向选择，显示不匹配的行。" },
      { flag: "-n", description: "在输出的每行前面加上行号。" }
    ],
    examples: [
      { code: "grep 'error' /var/log/syslog", description: "在 syslog 中搜索 'error'。" },
      { code: "grep -r 'TODO' src/", description: "在 src/ 目录中递归搜索 'TODO'。" }
    ]
  },
  {
    id: "find",
    name: "find",
    category: "搜索与文本",
    description: "在目录层次结构中搜索文件和目录。",
    syntax: "find [路径...] [表达式]",
    options: [
      { flag: "-name 模式", description: "按文件名搜索（支持通配符）。" },
      { flag: "-type 类型", description: "按文件类型搜索（如 'f' 代表普通文件，'d' 代表目录）。" },
      { flag: "-size 大小", description: "按文件大小搜索（如 +100M 表示大于 100MB）。" }
    ],
    examples: [
      { code: "find . -name '*.txt'", description: "在当前目录及子目录中查找所有 .txt 文件。" },
      { code: "find /var/log -type f -size +50M", description: "在 /var/log 中查找大于 50MB 的文件。" }
    ]
  }
];
