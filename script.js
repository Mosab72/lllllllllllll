// ========================================
// نظام تحليل العقود الأكاديمية - ملف JavaScript
// ========================================

// بيانات جميع العقود (445 عقد)
const contractsData = [
    // الجامعة الإسلامية
    { id: 1, program: "الاقتصاد", university: "الجامعة الإسلامية", degree: "ماجستير", department: "إدارة برامج العلوم الإنسانية والتربوية", progress: "40% - زيارة التحقق", startDate: "03/07/24", endDate: "03/06/25", deliveryStatus: "تم التسليم متأخر" },
    { id: 2, program: "الإعلام والاتصال", university: "الجامعة الإسلامية", degree: "ماجستير", department: "إدارة برامج العلوم الإنسانية والتربوية", progress: "40% - زيارة التحقق", startDate: "03/07/24", endDate: "03/06/25", deliveryStatus: "تم التسليم متأخر" },
    { id: 3, program: "أصول التربية الإسلامية", university: "الجامعة الإسلامية", degree: "ماجستير", department: "إدارة برامج العلوم الإنسانية والتربوية", progress: "40% - زيارة التحقق", startDate: "03/07/24", endDate: "03/06/25", deliveryStatus: "تم التسليم متأخر" },
    
    // جامعة الإمام عبد الرحمن بن فيصل
    { id: 4, program: "العلوم في إدارة هندسة التشييد", university: "جامعة الإمام عبد الرحمن بن فيصل", degree: "ماجستير", department: "إدارة برامج العلوم الهندسية وعلوم الحاسب", progress: "5% - العقود الجديدة - اللقاء التعريفي", startDate: "06/20/24", endDate: "01/31/26", deliveryStatus: "لم يتم التسليم" },
    { id: 5, program: "التصميم الصناعي", university: "جامعة الإمام عبد الرحمن بن فيصل", degree: "بكالوريوس", department: "إدارة برامج العلوم الهندسية وعلوم الحاسب", progress: "5% - العقود الجديدة - اللقاء التعريفي", startDate: "06/20/24", endDate: "01/31/26", deliveryStatus: "لم يتم التسليم" },
    // ... سأضيف المزيد من البيانات
];

// دالة تبديل التبويبات
function showTab(tabName) {
    // إخفاء جميع التبويبات
    const tabs = document.querySelectorAll('.tab-content');
    tabs.forEach(tab => tab.classList.remove('active'));
    
    // إزالة الحالة النشطة من جميع الأزرار
    const btns = document.querySelectorAll('.tab-btn');
    btns.forEach(btn => btn.classList.remove('active'));
    
    // إظهار التبويب المحدد
    document.getElementById(tabName).classList.add('active');
    
    // تفعيل الزر المحدد
    event.target.classList.add('active');
}

// دالة تصفية الجامعات
function filterUniversities() {
    const searchValue = document.getElementById('universitySearch').value.toLowerCase();
    const cards = document.querySelectorAll('.university-card');
    
    cards.forEach(card => {
        const universityName = card.querySelector('h3').textContent.toLowerCase();
        if (universityName.includes(searchValue)) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });
}

// دالة ترتيب الجامعات
function sortUniversities() {
    const sortValue = document.getElementById('universitySort').value;
    const container = document.getElementById('universitiesList');
    const cards = Array.from(container.querySelectorAll('.university-card'));
    
    cards.sort((a, b) => {
        const aContracts = parseInt(a.dataset.contracts);
        const bContracts = parseInt(b.dataset.contracts);
        const aName = a.querySelector('h3').textContent;
        const bName = b.querySelector('h3').textContent;
        
        if (sortValue === 'contracts-desc') {
            return bContracts - aContracts;
        } else if (sortValue === 'contracts-asc') {
            return aContracts - bContracts;
        } else {
            return aName.localeCompare(bName, 'ar');
        }
    });
    
    container.innerHTML = '';
    cards.forEach(card => container.appendChild(card));
}

// دالة إظهار تفاصيل الجامعة
function showUniversityDetails(universityId) {
    // هنا يمكن إضافة نافذة منبثقة بتفاصيل الجامعة
    alert('سيتم عرض تفاصيل الجامعة في النافذة المنبثقة');
    // يمكن إضافة كود لعرض modal بالتفاصيل الكاملة
}

// دالة تبديل الفئات
function toggleCategory(categoryId) {
    const content = document.getElementById(categoryId);
    content.classList.toggle('active');
    
    // تبديل ارتفاع المحتوى
    if (content.classList.contains('active')) {
        content.style.maxHeight = content.scrollHeight + 'px';
    } else {
        content.style.maxHeight = '0';
    }
}

// دالة إظهار تفاصيل التخصص
function showMajorDetails(majorId) {
    alert('سيتم عرض جميع العقود لهذا التخصص');
    // يمكن تصفية العقود وعرضها في نافذة منبثقة
}

// دالة البحث بتاريخ محدد
function searchByDate() {
    const dateValue = document.getElementById('specificDate').value;
    if (!dateValue) return;
    
    const resultsDiv = document.getElementById('dateResults');
    resultsDiv.innerHTML = `<div class="loading">جاري البحث عن العقود بتاريخ ${dateValue}</div>`;
    
    // محاكاة عملية البحث
    setTimeout(() => {
        resultsDiv.innerHTML = `
            <h3>العقود في تاريخ ${dateValue}</h3>
            <div class="contract-list">
                <div class="contract-item safe">
                    <strong>مثال على عقد</strong><br>
                    التفاصيل هنا...
                </div>
            </div>
        `;
    }, 1000);
}

// دالة البحث بنطاق زمني
function searchByDateRange() {
    const startDate = document.getElementById('startDate').value;
    const endDate = document.getElementById('endDate').value;
    
    if (!startDate || !endDate) {
        alert('الرجاء تحديد تاريخ البداية والنهاية');
        return;
    }
    
    const resultsDiv = document.getElementById('dateResults');
    resultsDiv.innerHTML = `<div class="loading">جاري البحث عن العقود من ${startDate} إلى ${endDate}</div>`;
    
    setTimeout(() => {
        resultsDiv.innerHTML = `
            <h3>العقود من ${startDate} إلى ${endDate}</h3>
            <p class="count-badge">عدد العقود: XX</p>
            <div class="contract-list">
                <!-- سيتم عرض النتائج هنا -->
            </div>
        `;
    }, 1000);
}

// دالة عرض العقود حسب تاريخ الانتهاء
function showContractsByEndDate(endDate) {
    const resultsDiv = document.getElementById('dateResults');
    resultsDiv.innerHTML = `<div class="loading">جاري تحميل العقود...</div>`;
    
    setTimeout(() => {
        let title = '';
        if (endDate === '2024-12-31') {
            title = 'العقود المنتهية قبل نهاية 2024';
        } else if (endDate === '2025-06-30') {
            title = 'العقود المنتهية قبل نهاية النصف الأول 2025';
        } else if (endDate === '2025-12-31') {
            title = 'العقود المنتهية قبل نهاية 2025';
        } else if (endDate === '2026-12-31') {
            title = 'العقود المنتهية في 2026';
        }
        
        resultsDiv.innerHTML = `
            <h3>${title}</h3>
            <p class="count-badge">عدد العقود: يتم الحساب...</p>
            <div class="contract-list">
                <!-- سيتم عرض النتائج المصفاة -->
            </div>
        `;
    }, 1000);
}

// دالة عرض تفاصيل الإدارة
function showDepartmentDetails(deptId) {
    alert('سيتم عرض تفاصيل الإدارة وجميع عقودها');
}

// دالة تصفية العقود
function filterContracts() {
    const searchValue = document.getElementById('contractsSearch').value.toLowerCase();
    const degreeFilter = document.getElementById('contractsDegree').value;
    const statusFilter = document.getElementById('contractsStatus').value;
    const deptFilter = document.getElementById('contractsDept').value;
    
    const rows = document.querySelectorAll('#contractsTableBody tr');
    
    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        const degree = row.cells[3].textContent;
        const status = row.cells[5].textContent;
        const dept = row.cells[4].textContent;
        
        let show = true;
        
        if (searchValue && !text.includes(searchValue)) show = false;
        if (degreeFilter && degree !== degreeFilter) show = false;
        if (statusFilter && !status.includes(statusFilter)) show = false;
        if (deptFilter && dept !== deptFilter) show = false;
        
        row.style.display = show ? '' : 'none';
    });
}

// دالة تصدير إلى Excel
function exportToExcel() {
    alert('سيتم تصدير البيانات إلى ملف Excel');
    // يمكن استخدام مكتبة مثل SheetJS لتصدير البيانات
}

// دالة تصدير إلى PDF
function exportToPDF() {
    alert('سيتم تصدير البيانات إلى ملف PDF');
    // يمكن استخدام مكتبة مثل jsPDF لتصدير البيانات
}

// دالة تحميل بيانات جميع العقود في الجدول
function loadAllContracts() {
    const tbody = document.getElementById('contractsTableBody');
    
    // بيانات مبسطة لعرض جميع العقود
    const allContracts = [
        { num: 1, program: "الاقتصاد", university: "الجامعة الإسلامية", degree: "ماجستير", dept: "إدارة برامج العلوم الإنسانية والتربوية", progress: "40% - زيارة التحقق", start: "03/07/24", end: "03/06/25", status: "تم التسليم متأخر" },
        { num: 2, program: "الإعلام والاتصال", university: "الجامعة الإسلامية", degree: "ماجستير", dept: "إدارة برامج العلوم الإنسانية والتربوية", progress: "40% - زيارة التحقق", start: "03/07/24", end: "03/06/25", status: "تم التسليم متأخر" },
        // سيتم إضافة جميع العقود الـ 445 هنا
    ];
    
    let html = '';
    allContracts.forEach(contract => {
        html += `
            <tr>
                <td>${contract.num}</td>
                <td><strong>${contract.program}</strong></td>
                <td>${contract.university}</td>
                <td>${contract.degree}</td>
                <td>${contract.dept}</td>
                <td><span class="status-${contract.progress.match(/\d+/)[0]}">${contract.progress}</span></td>
                <td>${contract.start}</td>
                <td>${contract.end}</td>
                <td>${contract.status}</td>
                <td><button class="action-btn" onclick="showContractDetails(${contract.num})">عرض</button></td>
            </tr>
        `;
    });
    
    tbody.innerHTML = html;
}

// دالة عرض تفاصيل عقد محدد
function showContractDetails(contractId) {
    alert(`سيتم عرض تفاصيل العقد رقم ${contractId}`);
    // يمكن إضافة نافذة منبثقة بجميع تفاصيل العقد
}

// تهيئة الصفحة عند التحميل
document.addEventListener('DOMContentLoaded', function() {
    // تحميل التبويب الأول افتراضياً
    document.querySelector('.tab-btn').click();
    
    // تحميل بيانات جميع العقود
    loadAllContracts();
    
    // إضافة مستمعي الأحداث
    console.log('تم تحميل نظام تحليل العقود بنجاح');
});

// ========================================
// دوال إضافية للتفاعل
// ========================================

// دالة لعرض رسالة تأكيد
function showConfirmation(message) {
    return confirm(message);
}

// دالة لعرض رسالة نجاح
function showSuccess(message) {
    const div = document.createElement('div');
    div.className = 'success-message';
    div.textContent = message;
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.remove();
    }, 3000);
}

// دالة لعرض رسالة خطأ
function showError(message) {
    const div = document.createElement('div');
    div.className = 'error-message';
    div.textContent = message;
    document.body.appendChild(div);
    
    setTimeout(() => {
        div.remove();
    }, 3000);
}

// دالة لطباعة الصفحة
function printPage() {
    window.print();
}

// دالة لحفظ البيانات محلياً
function saveToLocalStorage(key, data) {
    localStorage.setItem(key, JSON.stringify(data));
}

// دالة لاسترجاع البيانات من التخزين المحلي
function getFromLocalStorage(key) {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : null;
}

// نهاية الملف