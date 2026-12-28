document.addEventListener('DOMContentLoaded', function () {
    const note = document.getElementById('note');
    const status = document.getElementById('status');
  
    // Load saved note
    chrome.storage.sync.get('noteContent', function (data) {
      note.value = data.noteContent || '';
    });
  
    // Auto-save note with debounce
    let timeoutId;
    note.addEventListener('input', function () {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        chrome.storage.sync.set({ noteContent: note.value }, function () {
          status.textContent = 'Tersimpan ✅';
          setTimeout(() => { status.textContent = ''; }, 1000);
        });
      }, 500);
    });
  });
  