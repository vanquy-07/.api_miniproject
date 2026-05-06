

function parseLog(log){   // chuyển một log thành dạng object có 3 thành phần
  const parts = log.split(" | ")	
const [timestamp, level, message] = parts;
return {
  timestamp,
  level,
  message,
};
}


function parseLogs(logs){  // đưa từng log của một logs vào trong hàm parselog để tạo ra một mảng chứa các obj đã được parse
  return logs.map(parseLog)
}
function countLogLevel(logs){
 return logs.reduce((acc, log) => { // đưa các giá trị acc(là giá trị ban đầu) và log( là từng log )
  const level = log.level;  // gán level như giá trị level của log
  if (!acc[level]) {  // nếu thành phần level chưa có thì gán bằng 0
    acc[level] = 0;
  } 

  acc[level]++;

  return acc;
}, {})
}


function searchLogs(logs, keyword) { // đưa log mesage vào filter, chuyển thành in thường cả message lẫn input
 return logs.filter(log => log.message.toLowerCase().includes(keyword.toLowerCase())
)
}


function queryLogs(logs, options) { return logs.filter(log => {  
  if(options.level !== undefined){      // nếu level tồn tại thì so sánh với giá trị của logs_level nếu bằng pass sang lệnh tiếp theo
    const isMatch1 = log.level.toLowerCase().includes(options.level.toLowerCase())
    if(!isMatch1) return false
  }
  if(options.keyword !== undefined){    // nếu level tồn tại thì so sánh với giá trị của logs.message nếu bằng pass sang lệnh tiếp theo
    const isMatch2 =  log.message.toLowerCase().includes(options.keyword.toLowerCase())
    if(!isMatch2) return false
}
return true // sau khi pass qua 2 lệnh if thì vượt qua 2 bài test trả về log phù hợp
}
  ) } 
function queryLogsAdvanced(logs, options){ 
 return Pagination( sortLogs( queryLogs(logs , options), options), options)

 } 

function sortLogs(logs , options){
return [...logs].sort((a , b)  => {
if(options.order === "desc") return new Date(b.timestamp) -  new Date(a.timestamp)
else return  new Date(a.timestamp) - new Date(b.timestamp) 
})
}


function Pagination(Logs , options ){
   if( (isNaN(options.page) == true || isNaN(options.pageSize) == true ) || (options.page == undefined || options.pageSize == undefined) ){ 
    options.page = 1;
    options.pageSize = 10 ;
   } // default value


if(options.pageSize > 100){
options.pageSize = 10
}

if(options.page < 0 || options.pageSize < 0) {
  options.pageSize = 0
}
  const p = Number(options.page);
  const ps = Number(options.pageSize)
 
  const start = (p - 1) * ps

return Logs.slice(start , start+ps)
}




const {logs} = require("./data")


module.exports = {
  queryLogsAdvanced,
  parseLogs
};
