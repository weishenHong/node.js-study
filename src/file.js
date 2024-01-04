// NOTE:
/**
 * path.resolve 方法可以将相对路径解析为绝对路径。
   __dirname 是 Node.js 中一个全局变量，表示当前脚本所在的目录。
   使用 path.resolve(__dirname, "../files") 确保了 watchDir 是一个绝对路径。这是为了避免相对路径在不同的工作目录下导致路径错误。
 */
/**
 * path.join 方法用于连接路径，确保在构建文件路径时使用正确的路径分隔符。
   在 this.emit("process", path.join(this.watchDir, file)); 中，使用 path.join 将 watchDir 和文件名 file 连接在一起，确保得到正确的文件路径。
 */

const fs = require("fs");
const path = require("path");
const events = require("events");

class Watcher extends events.EventEmitter {
  constructor(watchDir, processedDir) {
    super();
    this.watchDir = watchDir;
    this.processedDir = processedDir;
  }

  watch() {
    fs.readdir(this.watchDir, (err, files) => {
      if (err) {
        console.error(`Error reading directory: ${this.watchDir}`);
        return;
      }

      for (const file of files) {
        this.emit("process", path.join(this.watchDir, file));
      }
    });
  }

  start() {
    fs.watch(this.watchDir, () => {
      console.log(`Change detected in ${this.watchDir}`);
      this.watch();
    });
  }
}

const watcher = new Watcher(
  path.resolve(__dirname, "../files"),
  path.resolve(__dirname, "../done")
);

watcher.on("process", (file) => {
  console.log(`Processing file: ${file}`);
});

watcher.start();
