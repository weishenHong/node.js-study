const fs = require("fs");
// NOTE:
// fs.readFileSync 读取(同步)
// fs.writeFileSync 写入(同步)
// fs.readFile 读取(异步)
// fs.writeFile 写入(异步)

// 阻塞代码 同步
const textIn = fs.readFileSync("./files/1.txt", "utf-8");
const textOut = `this is textIn  ${textIn} \n Created on ${Date.now()}`;
console.log("textOut: ", textOut);
fs.writeFileSync("./files/output.txt", textOut);

// 非阻塞代码
fs.readFile("./files/1.txt", "utf-8", (err, data) => {
  if (err) throw err;
  console.log("async data: ", data);
  // fs.writeFileSync("./files/output.txt", `this is textIn  ${data} \n Created on ${Date.now()}`);
});
