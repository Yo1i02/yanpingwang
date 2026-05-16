document.addEventListener("DOMContentLoaded", () => {
    const btnTop = document.getElementById("btn-top");
    const btnBottom = document.getElementById("btn-bottom");

    // 1. 右側按鈕：回到頂部
    btnTop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });
    });

    // 2. 右側按鈕：前往末尾（動態抓取當前網頁最後一個可見的 section）
    btnBottom.addEventListener("click", () => {
        const visibleSections = document.querySelectorAll("section:not(.hidden)");
        const lastSection = visibleSections[visibleSections.length - 1];
        if (lastSection) {
            lastSection.scrollIntoView({ behavior: "smooth" });
        }
    });
});

// 抉擇分支控制：是(yes) 還是 否(no)
function choosePath(choice) {
    // 隱藏所有的分支
    document.querySelectorAll('.branch').forEach(el => el.classList.add('hidden'));
    
    if (choice === 'yes') {
        const target = document.getElementById('stage-2-1');
        target.classList.remove('hidden');
        target.scrollIntoView({ behavior: 'smooth' });
    } else {
        const target = document.getElementById('stage-2-2');
        target.classList.remove('hidden');
        target.scrollIntoView({ behavior: 'smooth' });
    }
}

// 通用下一關顯現控制
function nextStage(stageNumber) {
    const nextSection = document.getElementById(`stage-${stageNumber}`);
    if (nextSection) {
        nextSection.classList.remove('hidden');
        // 延遲一點點滾動，確保 DOM 已經渲染出來
        setTimeout(() => {
            nextSection.scrollIntoView({ behavior: 'smooth' });
        }, 50.);
    }
}