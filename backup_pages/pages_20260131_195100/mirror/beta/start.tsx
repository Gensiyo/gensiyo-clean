// 获取 Beta 任务
const res = await fetch("/api/vi/mirror/beta");
const data = await res.json();
console.log(data.tasks);

