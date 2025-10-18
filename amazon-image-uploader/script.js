document.getElementById('uploadBtn').addEventListener('click', async () => {
  const fileInput = document.getElementById('fileInput');
  const file = fileInput.files[0];
  if (!file) {
    alert('请先选择一张图片！');
    return;
  }

  const progress = document.getElementById('progress');
  progress.textContent = '上传中...';

  const formData = new FormData();
  formData.append('smfile', file);

  try {
    const response = await fetch('https://sm.ms/api/v2/upload', {
      method: 'POST',
      body: formData
    });
    const data = await response.json();

    if (data.success) {
      const url = data.data.url;
      document.getElementById('result').innerHTML = `
        <p>✅ 上传成功！</p>
        <img src="${url}" alt="preview" style="max-width: 100%; border-radius: 8px;"/><br>
        <p><b>图片直链：</b><br><code>${url}</code></p>
        <p><b>Markdown：</b><br><code>![](${url})</code></p>
        <p><b>HTML：</b><br><code>&lt;img src="${url}" /&gt;</code></p>
      `;
    } else {
      document.getElementById('result').innerHTML = `<p style='color:red;'>上传失败：${data.message}</p>`;
    }
  } catch (err) {
    document.getElementById('result').innerHTML = `<p style='color:red;'>网络错误或图床服务异常。</p>`;
  } finally {
    progress.textContent = '';
  }
});
