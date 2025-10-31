function copyToClipboard(element) {
  const text = element.innerText; // 获取文本内容
  navigator.clipboard.writeText(text).then(() => {
    alert('文本已复制到剪贴板！'); // 提示用户
  }).catch(err => {
    console.error('复制失败:', err);
    alert('复制失败，请手动复制！');
  });
}