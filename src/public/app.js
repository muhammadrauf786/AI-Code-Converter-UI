document.addEventListener('DOMContentLoaded', () => {
  const sourceCode = document.getElementById('sourceCode');
  const targetLanguage = document.getElementById('targetLanguage');
  const convertBtn = document.getElementById('convertBtn');
  const outputCode = document.getElementById('outputCode');
  const outputPre = document.getElementById('outputPre');
  const placeholder = document.getElementById('placeholder');
  const copyBtn = document.getElementById('copyBtn');
  const errorMsg = document.getElementById('errorMsg');
  const charCount = document.getElementById('charCount');
  const btnText = document.querySelector('.btn-text');
  const loader = document.querySelector('.loader');
  const toast = document.getElementById('toast');

  const MAX_CHARS = 5000;

  // Track character count and enforce limit
  sourceCode.addEventListener('input', () => {
    const len = sourceCode.value.length;
    charCount.textContent = `${len} / ${MAX_CHARS}`;
    
    if (len > MAX_CHARS) {
      charCount.classList.add('limit-reached');
      convertBtn.disabled = true;
    } else {
      charCount.classList.remove('limit-reached');
      convertBtn.disabled = false;
    }
  });

  convertBtn.addEventListener('click', async () => {
    const code = sourceCode.value.trim();
    const targetLang = targetLanguage.value;

    if (!code) {
      showError('Please enter some source code.');
      return;
    }

    if (code.length > MAX_CHARS) {
      showError(`Code exceeds ${MAX_CHARS} characters limit.`);
      return;
    }

    setLoading(true);
    hideError();

    try {
      const response = await fetch('/api/convert-code', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, targetLanguage: targetLang })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Failed to convert code');
      }

      // Hide placeholder, render code
      placeholder.style.display = 'none';
      
      // Update the class for Prism.js highlighting
      outputCode.className = `language-${targetLang}`;
      
      // Escape HTML to prevent accidental rendering, though textContent does this automatically
      outputCode.textContent = data.translatedCode;
      
      // Trigger Prism.js highlighting
      if (window.Prism) {
        Prism.highlightElement(outputCode);
      }

      copyBtn.disabled = false;
      
    } catch (err) {
      showError(err.message);
    } finally {
      setLoading(false);
    }
  });

  copyBtn.addEventListener('click', () => {
    const textToCopy = outputCode.textContent;
    navigator.clipboard.writeText(textToCopy);
    showToast();
  });

  function setLoading(isLoading) {
    if (isLoading) {
      convertBtn.disabled = true;
      btnText.classList.add('hidden');
      loader.classList.remove('hidden');
    } else {
      convertBtn.disabled = false;
      btnText.classList.remove('hidden');
      loader.classList.add('hidden');
    }
  }

  function showError(msg) {
    errorMsg.textContent = msg;
    errorMsg.classList.remove('hidden');
  }

  function hideError() {
    errorMsg.textContent = '';
    errorMsg.classList.add('hidden');
  }

  let toastTimeout;
  function showToast() {
    clearTimeout(toastTimeout);
    toast.classList.remove('hidden');
    toastTimeout = setTimeout(() => {
      toast.classList.add('hidden');
    }, 2000);
  }
});
