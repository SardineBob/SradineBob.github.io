// RPA錄製與播放系統 - JavaScript功能

// 全域變數
let isRecording = false;
let recordedSteps = [];
let currentStepCount = 0;
let deleteScriptId = null;

// 頁面載入完成後初始化
document.addEventListener('DOMContentLoaded', function() {
    initializePage();
});

// 初始化頁面
function initializePage() {
    // 根據當前頁面執行相應的初始化
    if (window.location.pathname.includes('add-script.html')) {
        initializeAddScriptPage();
    } else {
        initializeHomePage();
    }
}

// 初始化首頁
function initializeHomePage() {
    updateScriptCount();
    // 可以添加其他首頁特定的初始化邏輯
}

// 初始化新增劇本頁面
function initializeAddScriptPage() {
    // 設定預設劇本名稱
    const scriptNameInput = document.getElementById('scriptName');
    if (scriptNameInput) {
        const now = new Date();
        const timestamp = now.toLocaleString('zh-TW', {
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        });
        scriptNameInput.value = `新劇本_${timestamp}`;
    }
}

// 頁面導航功能
function navigateToHome() {
    window.location.href = 'index.html';
}

function navigateToAddScript() {
    window.location.href = 'add-script.html';
}

// 劇本管理功能
function editScript(scriptId) {
    // 模擬編輯功能
    showNotification('進入編輯模式', 'info');
    // 實際應用中會導航到編輯頁面
    console.log('編輯劇本 ID:', scriptId);
}

function executeScript(scriptId) {
    // 模擬執行功能
    showNotification('開始執行劇本...', 'info');
    
    // 模擬執行過程
    setTimeout(() => {
        showNotification('劇本執行完成！', 'success');
    }, 2000);
    
    console.log('執行劇本 ID:', scriptId);
}

function deleteScript(scriptId) {
    deleteScriptId = scriptId;
    const scriptName = getScriptNameById(scriptId);
    document.getElementById('deleteScriptName').textContent = scriptName;
    document.getElementById('deleteModal').style.display = 'block';
}

function confirmDelete() {
    if (deleteScriptId) {
        // 模擬刪除功能
        showNotification('劇本已刪除', 'success');
        closeDeleteModal();
        
        // 更新劇本計數
        updateScriptCount();
        
        console.log('刪除劇本 ID:', deleteScriptId);
        deleteScriptId = null;
    }
}

function closeDeleteModal() {
    document.getElementById('deleteModal').style.display = 'none';
    deleteScriptId = null;
}

// 根據ID獲取劇本名稱
function getScriptNameById(scriptId) {
    const scriptNames = {
        1: '網站登入自動化',
        2: '資料匯出流程',
        3: '報表生成自動化'
    };
    return scriptNames[scriptId] || '未知劇本';
}

// 更新劇本計數
function updateScriptCount() {
    const totalScriptsElement = document.getElementById('totalScripts');
    if (totalScriptsElement) {
        // 模擬從後端獲取實際數量
        const currentCount = parseInt(totalScriptsElement.textContent);
        totalScriptsElement.textContent = currentCount;
    }
}

// 錄製功能
function startRecording() {
    isRecording = true;
    currentStepCount = 0;
    recordedSteps = [];
    
    // 更新UI狀態
    document.getElementById('startRecordingBtn').disabled = true;
    document.getElementById('pauseRecordingBtn').disabled = false;
    document.getElementById('stopRecordingBtn').disabled = false;
    document.getElementById('recordingStatus').textContent = '正在錄製...';
    document.getElementById('recordingStatus').style.color = '#dc3545';
    document.getElementById('stepCount').textContent = '已錄製 0 個步驟';
    
    // 清空步驟列表
    clearStepsList();
    
    showNotification('開始錄製操作步驟', 'info');
    console.log('開始錄製');
}

function pauseRecording() {
    isRecording = false;
    
    // 更新UI狀態
    document.getElementById('startRecordingBtn').disabled = false;
    document.getElementById('pauseRecordingBtn').disabled = true;
    document.getElementById('recordingStatus').textContent = '錄製已暫停';
    document.getElementById('recordingStatus').style.color = '#ffc107';
    
    showNotification('錄製已暫停', 'warning');
    console.log('暫停錄製');
}

function stopRecording() {
    isRecording = false;
    
    // 更新UI狀態
    document.getElementById('startRecordingBtn').disabled = false;
    document.getElementById('pauseRecordingBtn').disabled = true;
    document.getElementById('stopRecordingBtn').disabled = true;
    document.getElementById('recordingStatus').textContent = '錄製完成';
    document.getElementById('recordingStatus').style.color = '#28a745';
    
    showNotification(`錄製完成，共錄製 ${currentStepCount} 個步驟`, 'success');
    console.log('停止錄製，共錄製步驟:', currentStepCount);
}

function clearSteps() {
    if (confirm('確定要清除所有錄製的步驟嗎？')) {
        recordedSteps = [];
        currentStepCount = 0;
        clearStepsList();
        document.getElementById('stepCount').textContent = '已錄製 0 個步驟';
        showNotification('已清除所有步驟', 'info');
    }
}

// 清空步驟列表顯示
function clearStepsList() {
    const stepsList = document.getElementById('stepsList');
    if (stepsList) {
        stepsList.innerHTML = `
            <div class="empty-steps">
                <i class="fas fa-mouse-pointer"></i>
                <h4>尚未開始錄製</h4>
                <p>點擊「開始錄製」按鈕開始錄製操作步驟</p>
                <p>您的每個操作都會被記錄在這裡</p>
            </div>
        `;
    }
}

// 模擬操作錄製
function simulateClick() {
    if (isRecording) {
        addRecordedStep('點擊', '按鈕', '點擊了示範按鈕');
    }
    showNotification('模擬點擊操作', 'info');
}

function simulateInput() {
    if (isRecording) {
        addRecordedStep('輸入', '文字框', '在文字框中輸入內容');
    }
    showNotification('模擬輸入操作', 'info');
}

function simulateSelect() {
    if (isRecording) {
        addRecordedStep('選擇', '下拉選單', '從下拉選單中選擇選項');
    }
    showNotification('模擬選擇操作', 'info');
}

// 添加錄製步驟
function addRecordedStep(action, element, details) {
    currentStepCount++;
    const step = {
        id: currentStepCount,
        action: action,
        element: element,
        details: details,
        timestamp: new Date().toLocaleTimeString('zh-TW')
    };
    
    recordedSteps.push(step);
    updateStepsList();
    document.getElementById('stepCount').textContent = `已錄製 ${currentStepCount} 個步驟`;
}

// 更新步驟列表顯示
function updateStepsList() {
    const stepsList = document.getElementById('stepsList');
    if (!stepsList) return;
    
    if (recordedSteps.length === 0) {
        clearStepsList();
        return;
    }
    
    let html = '';
    recordedSteps.forEach(step => {
        html += `
            <div class="step-item">
                <div class="step-number">${step.id}</div>
                <div class="step-content">
                    <div class="step-action">${step.action} - ${step.element}</div>
                    <div class="step-details">${step.details} (${step.timestamp})</div>
                </div>
                <div class="step-actions">
                    <button class="btn btn-sm btn-warning" onclick="editStep(${step.id})" title="編輯">
                        <i class="fas fa-edit"></i>
                    </button>
                    <button class="btn btn-sm btn-danger" onclick="deleteStep(${step.id})" title="刪除">
                        <i class="fas fa-trash"></i>
                    </button>
                </div>
            </div>
        `;
    });
    
    stepsList.innerHTML = html;
}

// 編輯步驟
function editStep(stepId) {
    const step = recordedSteps.find(s => s.id === stepId);
    if (step) {
        const newDetails = prompt('請輸入新的步驟描述:', step.details);
        if (newDetails && newDetails.trim()) {
            step.details = newDetails.trim();
            updateStepsList();
            showNotification('步驟已更新', 'success');
        }
    }
}

// 刪除步驟
function deleteStep(stepId) {
    if (confirm('確定要刪除這個步驟嗎？')) {
        recordedSteps = recordedSteps.filter(s => s.id !== stepId);
        currentStepCount = recordedSteps.length;
        updateStepsList();
        document.getElementById('stepCount').textContent = `已錄製 ${currentStepCount} 個步驟`;
        showNotification('步驟已刪除', 'info');
    }
}

// 瀏覽器控制功能
function refreshBrowser() {
    showNotification('重新整理瀏覽器', 'info');
    // 實際應用中會重新整理嵌入的瀏覽器元件
}

function goBack() {
    showNotification('返回上一頁', 'info');
    // 實際應用中會控制瀏覽器返回
}

function goForward() {
    showNotification('前往下一頁', 'info');
    // 實際應用中會控制瀏覽器前進
}

function navigateToUrl() {
    const urlInput = document.getElementById('urlInput');
    const url = urlInput.value.trim();
    if (url) {
        showNotification(`導航到: ${url}`, 'info');
        // 實際應用中會導航到指定URL
    } else {
        showNotification('請輸入有效的網址', 'warning');
    }
}

// 步驟匯入匯出功能
function exportSteps() {
    if (recordedSteps.length === 0) {
        showNotification('沒有步驟可以匯出', 'warning');
        return;
    }
    
    const dataStr = JSON.stringify(recordedSteps, null, 2);
    const dataBlob = new Blob([dataStr], {type: 'application/json'});
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'rpa_steps.json';
    link.click();
    
    URL.revokeObjectURL(url);
    showNotification('步驟已匯出', 'success');
}

function importSteps() {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = function(e) {
        const file = e.target.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = function(e) {
                try {
                    const importedSteps = JSON.parse(e.target.result);
                    if (Array.isArray(importedSteps)) {
                        recordedSteps = importedSteps;
                        currentStepCount = recordedSteps.length;
                        updateStepsList();
                        document.getElementById('stepCount').textContent = `已錄製 ${currentStepCount} 個步驟`;
                        showNotification('步驟已匯入', 'success');
                    } else {
                        showNotification('無效的檔案格式', 'error');
                    }
                } catch (error) {
                    showNotification('檔案解析失敗', 'error');
                }
            };
            reader.readAsText(file);
        }
    };
    input.click();
}

// 劇本預覽功能
function previewScript() {
    const scriptName = document.getElementById('scriptName').value;
    const scriptDescription = document.getElementById('scriptDescription').value;
    
    if (!scriptName.trim()) {
        showNotification('請輸入劇本名稱', 'warning');
        return;
    }
    
    if (recordedSteps.length === 0) {
        showNotification('請先錄製一些操作步驟', 'warning');
        return;
    }
    
    // 更新預覽內容
    document.getElementById('previewName').textContent = scriptName;
    document.getElementById('previewDescription').textContent = scriptDescription || '無描述';
    document.getElementById('previewStepCount').textContent = recordedSteps.length;
    
    // 生成預覽步驟列表
    const previewStepsList = document.getElementById('previewStepsList');
    let html = '';
    recordedSteps.forEach(step => {
        html += `
            <div class="step-item">
                <div class="step-number">${step.id}</div>
                <div class="step-content">
                    <div class="step-action">${step.action} - ${step.element}</div>
                    <div class="step-details">${step.details} (${step.timestamp})</div>
                </div>
            </div>
        `;
    });
    previewStepsList.innerHTML = html;
    
    // 顯示預覽對話框
    document.getElementById('previewModal').style.display = 'block';
}

function closePreviewModal() {
    document.getElementById('previewModal').style.display = 'none';
}

// 儲存劇本功能
function saveScript() {
    const scriptName = document.getElementById('scriptName').value;
    const scriptDescription = document.getElementById('scriptDescription').value;
    
    if (!scriptName.trim()) {
        showNotification('請輸入劇本名稱', 'warning');
        return;
    }
    
    if (recordedSteps.length === 0) {
        showNotification('請先錄製一些操作步驟', 'warning');
        return;
    }
    
    // 模擬儲存功能
    const scriptData = {
        name: scriptName,
        description: scriptDescription,
        steps: recordedSteps,
        createdAt: new Date().toISOString(),
        stepCount: recordedSteps.length
    };
    
    // 實際應用中會發送到後端儲存
    console.log('儲存劇本:', scriptData);
    
    showNotification('劇本儲存成功！', 'success');
    
    // 延遲後返回首頁
    setTimeout(() => {
        navigateToHome();
    }, 1500);
}

// 快速操作功能
function showRecentExecutions() {
    showNotification('顯示執行歷史功能', 'info');
    // 實際應用中會顯示執行歷史頁面
}

function showSystemStatus() {
    showNotification('顯示系統狀態功能', 'info');
    // 實際應用中會顯示系統狀態頁面
}

function showSettings() {
    showNotification('顯示系統設定功能', 'info');
    // 實際應用中會顯示設定頁面
}

function showHelp() {
    showNotification('顯示說明文件功能', 'info');
    // 實際應用中會顯示說明頁面
}

// 通知功能
function showNotification(message, type = 'info') {
    // 創建通知元素
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <i class="fas fa-${getNotificationIcon(type)}"></i>
        <span>${message}</span>
    `;
    
    // 添加樣式
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${getNotificationColor(type)};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 10000;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        font-weight: 500;
        animation: slideInRight 0.3s ease;
        max-width: 400px;
    `;
    
    // 添加到頁面
    document.body.appendChild(notification);
    
    // 自動移除
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => {
            if (notification.parentNode) {
                notification.parentNode.removeChild(notification);
            }
        }, 300);
    }, 3000);
}

function getNotificationIcon(type) {
    const icons = {
        'success': 'check-circle',
        'error': 'exclamation-circle',
        'warning': 'exclamation-triangle',
        'info': 'info-circle'
    };
    return icons[type] || 'info-circle';
}

function getNotificationColor(type) {
    const colors = {
        'success': '#28a745',
        'error': '#dc3545',
        'warning': '#ffc107',
        'info': '#17a2b8'
    };
    return colors[type] || '#17a2b8';
}

// 添加CSS動畫
const style = document.createElement('style');
style.textContent = `
    @keyframes slideInRight {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOutRight {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// 鍵盤快捷鍵
document.addEventListener('keydown', function(e) {
    // Ctrl + S 儲存劇本
    if (e.ctrlKey && e.key === 's') {
        e.preventDefault();
        if (window.location.pathname.includes('add-script.html')) {
            saveScript();
        }
    }
    
    // Ctrl + R 開始/停止錄製
    if (e.ctrlKey && e.key === 'r') {
        e.preventDefault();
        if (window.location.pathname.includes('add-script.html')) {
            if (isRecording) {
                stopRecording();
            } else {
                startRecording();
            }
        }
    }
    
    // ESC 關閉對話框
    if (e.key === 'Escape') {
        const modals = document.querySelectorAll('.modal');
        modals.forEach(modal => {
            if (modal.style.display === 'block') {
                modal.style.display = 'none';
            }
        });
    }
});

// 點擊對話框外部關閉
window.onclick = function(event) {
    const modals = document.querySelectorAll('.modal');
    modals.forEach(modal => {
        if (event.target === modal) {
            modal.style.display = 'none';
        }
    });
}
