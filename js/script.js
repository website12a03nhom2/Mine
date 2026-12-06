// Hàm tính điểm bài test và hiển thị gợi ý khối thi / ngành nghề
function tinhDiemAndGoiY(event) {
    // 1. Ngăn chặn hành vi nộp form mặc định (tránh làm tải lại trang)
    event.preventDefault();

    // 2. Khai báo các biến đếm điểm cho 3 nhóm lĩnh vực
    let diemTuNhien = 0;
    let diemXaHoi = 0;
    let diemCongNghe = 0;

    // 3. Lấy giá trị được chọn từ các ô radio input trong Form
    const q1 = document.querySelector('input[name="q1"]:checked').value;
    const q2 = document.querySelector('input[name="q2"]:checked').value;
    const q3 = document.querySelector('input[name="q3"]:checked').value;

    // 4. Đưa câu trả lời vào mảng để duyệt tính điểm
    const answers = [q1, q2, q3];

    // 5. Sử dụng vòng lặp duyệt mảng để cộng điểm cho từng lĩnh vực
    answers.forEach(answer => {
        if (answer === "TUNHIEN") {
            diemTuNhien++;
        } else if (answer === "XAHHOI") {
            diemXaHoi++;
        } else if (answer === "CONGNGHE") {
            diemCongNghe++;
        }
    });

    // 6. Truy xuất đến thẻ div chứa kết quả trên trang HTML
    const resultDiv = document.getElementById('resultContent');

    // 7. Khai báo biến lưu trữ nội dung tư vấn
    let goiYNganhNghe = "";

    // 8. So sánh điểm số để xác định nhóm môn học thế mạnh nổi trội nhất
    if (diemTuNhien >= diemXaHoi && diemTuNhien >= diemCongNghe) {
        goiYNganhNghe = `
            <h3 style="color: #0056b3;">Thế Mạnh Nổi Trội: KHOA HỌC TỰ NHIÊN (Toán, Lý, Hóa, Sinh)</h3>
            <p><strong>Khối thi gợi ý:</strong> Khối A00 (Toán - Lý - Hóa), Khối A01 (Toán - Lý - Anh), Khối B00 (Toán - Hóa - Sinh).</p>
            <p><strong>Ngành nghề phù hợp:</strong> Công nghệ sinh học, Y Dược, Tài chính - Ngân hàng, Kỹ thuật Công nghiệp, Quản trị Kinh doanh.</p>
        `;
    } else if (diemXaHoi >= diemTuNhien && diemXaHoi >= diemCongNghe) {
        goiYNganhNghe = `
            <h3 style="color: #d39e00;">Thế Mạnh Nổi Trội: KHOA HỌC XÃ HỘI & NGÔN NGỮ (Văn, Sử, Địa, Tiếng Anh)</h3>
            <p><strong>Khối thi gợi ý:</strong> Khối C00 (Văn - Sử - Địa), Khối D01 (Văn - Toán - Anh), Khối D14 (Văn - Sử - Anh).</p>
            <p><strong>Ngành nghề phù hợp:</strong> Báo chí - Truyền thông, Luật học, Sư phạm, Quan hệ Quốc tế, Du dịch & Ngoại ngữ.</p>
        `;
    } else {
        goiYNganhNghe = `
            <h3 style="color: #28a745;">Thế Mạnh Nổi Trội: CÔNG NGHỆ THÔNG TIN & KỸ THUẬT SỐ</h3>
            <p><strong>Khối thi gợi ý:</strong> Khối A01 (Toán - Lý - Anh), Khối A00 (Toán - Lý - Hóa), Khối D07 (Toán - Hóa - Anh).</p>
            <p><strong>Ngành nghề phù hợp:</strong> Khoa học Máy tính, Công nghệ Phần mềm, An toàn Thông tin, Thiết kế Đồ họa, Trí tuệ Nhân tạo (AI).</p>
        `;
    }

    // 9. Cập nhật mã HTML nội dung kết quả hiển thị lên giao diện Web
    resultDiv.innerHTML = `
        <p><strong>Tổng Điểm Khảo Sát:</strong> Tự nhiên: ${diemTuNhien} | Xã hội: ${diemXaHoi} | Công nghệ: ${diemCongNghe}</p>
        <hr style="margin: 10px 0;">
        ${goiYNganhNghe}
    `;

    // 10. Cuộn màn hình tự động xuống khu vực hiển thị kết quả
    document.getElementById('ketqua').scrollIntoView({ behavior: 'smooth' });
}

// Xử lý bật/tắt menu 3 gạch trên thanh điều hướng
const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

if (menuBtn && navMenu) {
    menuBtn.addEventListener("click", function () {
        navMenu.classList.toggle("show");
    });

    const navLinks = navMenu.querySelectorAll("a");
    navLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            navMenu.classList.remove("show");
        });
    });
}
