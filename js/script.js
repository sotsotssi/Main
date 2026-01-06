function switchTab(tabId) {
    const contents = document.querySelectorAll('.tab-content');
    contents.forEach(content => {
        content.classList.remove('active');
        setTimeout(() => {
            if(content.id !== tabId) content.style.display = 'none';
        }, 300); 
    });

    const buttons = document.querySelectorAll('.nav-btn');
    buttons.forEach(btn => {
        btn.classList.remove('text-emerald-800', 'font-bold', 'border-b-2', 'border-emerald-500');
        btn.classList.add('text-stone-400');
    });

    const selectedContent = document.getElementById(tabId);
    selectedContent.style.display = 'flex';
    setTimeout(() => {
        selectedContent.classList.add('active');
    }, 10);

    const selectedBtn = document.getElementById(`btn-${tabId}`);
    selectedBtn.classList.remove('text-stone-400');
    selectedBtn.classList.add('text-emerald-800', 'font-bold', 'border-b-2', 'border-emerald-500');
}

document.addEventListener('DOMContentLoaded', () => {
    const homeBtn = document.getElementById('btn-home');
    homeBtn.classList.remove('text-stone-400');
    homeBtn.classList.add('text-emerald-800', 'font-bold', 'border-b-2', 'border-emerald-500');
});