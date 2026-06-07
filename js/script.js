const themeConfig = {
  background: "#FFF8FB",
  surface: "#FFFFFF",
  primary: "#8B2F5C",
  secondary: "#2F2437",
  accent: "#E59A35",
  riskRed: "#BE123C",
  safeGreen: "#0F766E",
  infoBlue: "#6D5BD0",
  border: "#E8D7E2"
};

const profileItems = [
  {
    label: "HỒ SƠ",
    title: "Thông tin học tập",
    text: "Mình hiện là sinh viên Trường Quản trị và Kinh doanh, ngành Quản trị An ninh phi truyền thống. Mình quan tâm đến cách công nghệ số, dữ liệu và trí tuệ nhân tạo có thể hỗ trợ phân tích rủi ro, quản trị khủng hoảng và ra quyết định trong môi trường biến động."
  },
  {
    label: "MỤC TIÊU",
    title: "Mục tiêu học phần",
    text: "Qua học phần này, mình muốn rèn luyện cách dùng công cụ số trong học tập: quản lý dữ liệu, tìm kiếm và đánh giá thông tin, xây dựng prompt, cộng tác trực tuyến, sáng tạo nội dung bằng AI và hiểu trách nhiệm khi sử dụng AI."
  },
  {
    label: "LÝ DO",
    title: "Lý do xây dựng portfolio",
    text: "Mình xây dựng portfolio này để hệ thống hóa kết quả học tập, lưu lại minh chứng thực hành và nhìn rõ hơn quá trình phát triển kỹ năng số qua từng bài tập. Đây cũng là cách để mình tự nhìn lại việc học dưới góc độ quản trị rủi ro."
  },
  {
    label: "NĂNG LỰC",
    title: "Kỹ năng muốn phát triển",
    text: "Mình muốn phát triển kỹ năng tổ chức tài liệu, đánh giá nguồn tin, phân tích vấn đề, viết prompt, phối hợp nhóm trực tuyến, xây dựng nội dung truyền thông và sử dụng AI có trách nhiệm trong bối cảnh an ninh phi truyền thống."
  }
];

const badges = [
  "Rủi ro",
  "Công cụ số",
  "AI",
  "Cộng tác",
  "Đạo đức",
  "Ứng phó khủng hoảng",
  "Chiến lược an ninh"
];

const records = [
  {
    number: "01",
    title: "Quản lý tệp và thư mục",
    pdf: "files/tuan1.pdf",
    highlight: false,
    riskTag: "Kiểm soát dữ liệu",
    tags: ["Mục tiêu", "Quá trình", "Kết quả", "Bài học", "Ứng dụng"],
    summary: "Rèn luyện kỹ năng tổ chức tài liệu học tập trên máy tính, giảm nguy cơ thất lạc dữ liệu và hỗ trợ quản lý hồ sơ rõ ràng.",
    details: {
      "Mục tiêu": "Rèn luyện kỹ năng quản lý tệp và thư mục trên máy tính, biết cách tạo, đổi tên, sao chép, di chuyển, xóa và khôi phục tài liệu học tập một cách khoa học.",
      "Tóm tắt quá trình": "Mình thực hành mở File Explorer, truy cập ổ đĩa, tạo thư mục cá nhân ThucHanh_CaoThuPhuong, tạo tệp GhiChu.txt, đổi tên thành GhiChuQuanTrong.txt, tạo thư mục con TaiLieu, sao chép, di chuyển, xóa và khôi phục tệp theo yêu cầu.",
      "Kết quả": "Hoàn thành đầy đủ chuỗi thao tác quản lý tệp và thư mục. Mình hình thành thói quen lưu trữ tài liệu học tập có cấu trúc, thuận tiện cho tìm kiếm, chỉnh sửa và kiểm soát phiên bản.",
      "Bài học": "Quản lý tệp là kỹ năng nền tảng trong học tập số. Khi dữ liệu được tổ chức tốt, người học giảm nguy cơ thất lạc tài liệu và nâng cao hiệu quả xử lý thông tin.",
      "Ứng dụng thực tế": "Trong quản trị an ninh phi truyền thống, việc lưu trữ báo cáo, dữ liệu sự kiện, tài liệu phân tích rủi ro và hồ sơ tình huống cần tính hệ thống cao để phục vụ phân tích và ra quyết định."
    }
  },
  {
    number: "02",
    title: "Chuyển đổi số và hiệu quả hoạt động ngân hàng thương mại",
    pdf: "files/tuan2.pdf",
    highlight: true,
    riskTag: "An ninh kinh tế",
    tags: ["Tài chính số", "Nguồn học thuật", "Rủi ro hệ thống"],
    summary: "Tìm kiếm và đánh giá tài liệu về chuyển đổi số ngân hàng, gắn với an ninh kinh tế và khả năng chống chịu của hệ thống tài chính.",
    details: {
      "Mục tiêu": "Rèn luyện khả năng tìm kiếm, chọn lọc và đánh giá thông tin học thuật về tác động của chuyển đổi số đến hiệu quả hoạt động của các ngân hàng thương mại Việt Nam giai đoạn 2019-2025.",
      "Tóm tắt quá trình": "Mình lựa chọn chủ đề tác động của chuyển đổi số đến hiệu quả hoạt động ngân hàng thương mại, sử dụng Google Scholar, Microsoft Academic, cơ sở dữ liệu học thuật và các nguồn uy tín như PwC, Deloitte, IMF, World Bank, Statista để sàng lọc tài liệu.",
      "Kết quả": "Xây dựng được danh mục tài liệu về chuyển đổi số ngân hàng, fintech, digital banking, hiệu quả hoạt động ngân hàng và tài chính số. Các nguồn được đánh giá theo độ tin cậy, tính cập nhật, phạm vi nghiên cứu và mức độ liên quan.",
      "Bài học": "Thông tin về tài chính - ngân hàng cần được kiểm chứng từ cả nguồn học thuật và báo cáo tổ chức uy tín. Nếu chỉ dựa vào tin tức phổ thông, nhận định về chuyển đổi số có thể thiếu cơ sở.",
      "Ứng dụng thực tế": "Chuyển đổi số ngân hàng liên quan trực tiếp đến an ninh kinh tế, rủi ro tài chính, bảo mật dữ liệu, fintech và khả năng chống chịu của hệ thống. Kỹ năng đánh giá thông tin giúp phân tích rủi ro phi truyền thống trong môi trường tài chính số."
    }
  },
  {
    number: "03",
    title: "Viết prompt hiệu quả",
    pdf: "files/tuan3.pdf",
    highlight: false,
    riskTag: "Phân tích bằng AI",
    tags: ["Prompt", "AI", "Phân tích tình huống"],
    summary: "Thực hành xây dựng prompt rõ vai trò, phạm vi và tiêu chí đầu ra để khai thác AI hiệu quả hơn trong học tập.",
    details: {
      "Mục tiêu": "Phát triển kỹ năng viết prompt để khai thác hiệu quả các mô hình AI trong học tập, gồm tóm tắt bài đọc học thuật, giải thích khái niệm phức tạp và tạo câu hỏi ôn tập.",
      "Tóm tắt quá trình": "Mình thử nghiệm ba tác vụ học tập: tóm tắt bài đọc học thuật, giải thích khái niệm Học sâu và tạo bộ câu hỏi ôn tập về trí tuệ nhân tạo. Mỗi tác vụ có ba mức prompt: cơ bản, cải tiến và nâng cao.",
      "Kết quả": "Prompt càng rõ vai trò, phạm vi, định dạng và tiêu chí đầu ra thì phản hồi của AI càng có cấu trúc và dễ sử dụng. Prompt nâng cao giúp nội dung đi đúng trọng tâm, giảm sự chung chung và hỗ trợ học tập tốt hơn.",
      "Bài học": "Prompt hiệu quả không chỉ là câu hỏi ngắn. Người học cần nêu rõ mục tiêu, vai trò của AI, đối tượng người đọc, độ dài, định dạng và tiêu chí đánh giá kết quả.",
      "Ứng dụng thực tế": "Trong lĩnh vực an ninh phi truyền thống, prompt tốt có thể hỗ trợ tóm tắt báo cáo rủi ro, phân tích tình huống khủng hoảng, tạo checklist đánh giá nguy cơ và xây dựng kịch bản truyền thông ứng phó."
    }
  },
  {
    number: "04",
    title: "Hợp tác trực tuyến trong dự án nhóm",
    pdf: "files/tuan4.pdf",
    highlight: false,
    riskTag: "Điều phối nhóm",
    tags: ["Trello", "Google Docs", "Drive", "Nhóm"],
    summary: "Tổ chức nhiệm vụ, tài liệu và trao đổi nhóm bằng công cụ trực tuyến để tăng tính minh bạch trong phối hợp.",
    details: {
      "Mục tiêu": "Rèn luyện kỹ năng sử dụng công cụ hợp tác trực tuyến để quản lý nhiệm vụ, soạn thảo tài liệu, lưu trữ dữ liệu và giao tiếp nhóm.",
      "Tóm tắt quá trình": "Mình sử dụng các công cụ như Trello, Google Docs, Google Drive và Zalo hoặc Microsoft Teams để tổ chức công việc nhóm, theo dõi nhiệm vụ, chỉnh sửa tài liệu chung, lưu trữ dữ liệu và trao đổi tiến độ.",
      "Kết quả": "Mình biết cách quản lý danh sách nhiệm vụ, tổ chức thư mục cá nhân, đặt tên file theo quy tắc, theo dõi tiến độ và tham gia trao đổi nhóm. Công cụ số giúp quá trình làm việc minh bạch và giảm nhầm lẫn giữa các phiên bản tài liệu.",
      "Bài học": "Hợp tác trực tuyến hiệu quả cần phân công rõ ràng, lưu trữ có hệ thống và phản hồi đúng thời điểm. Công cụ số giúp tăng hiệu quả làm việc nhưng không thay thế trách nhiệm của từng thành viên.",
      "Ứng dụng thực tế": "Trong quản trị an ninh phi truyền thống, phối hợp nhóm là năng lực quan trọng khi xử lý tình huống rủi ro, lập báo cáo, theo dõi sự kiện và phản ứng trước khủng hoảng."
    }
  },
  {
    number: "05",
    title: "Sáng tạo nội dung AI - Sống xanh là sống sành",
    pdf: "files/tuan5.pdf",
    highlight: true,
    riskTag: "Rủi ro môi trường",
    tags: ["AI tạo sinh", "Truyền thông rủi ro", "Môi trường"],
    summary: "Xử lý chủ đề sống xanh như một bài thực hành truyền thông rủi ro môi trường, có chọn lọc đầu ra AI và chỉnh sửa thông điệp.",
    details: {
      "Mục tiêu": "Thực hành sử dụng AI tạo sinh để hỗ trợ sáng tạo nội dung số, từ ý tưởng, slogan, hình ảnh đến thiết kế poster hoặc video ngắn.",
      "Tóm tắt quá trình": "Mình lựa chọn dự án Sống xanh là sống sành, sử dụng Gemini và ChatGPT để phát triển concept truyền thông, slogan và danh sách hành động bảo vệ môi trường dành cho sinh viên. Công cụ AI tạo hình ảnh và Canva AI hỗ trợ tạo visual, dàn trang và hoàn thiện sản phẩm.",
      "Kết quả": "Xây dựng được các concept như Mảnh ghép di sản và Pin Cuộc Sống, so sánh ưu điểm của từng hướng thiết kế, lựa chọn màu sắc, thông điệp và hình ảnh phù hợp với đối tượng sinh viên.",
      "Bài học": "AI có thể hỗ trợ nhanh ở giai đoạn lên ý tưởng và tạo bản thảo, nhưng sản phẩm cuối cùng vẫn cần con người chọn lọc, điều chỉnh ngôn ngữ, kiểm tra tính phù hợp và đảm bảo thông điệp rõ ràng.",
      "Ứng dụng thực tế": "Chủ đề môi trường là một phần quan trọng của an ninh phi truyền thống. Kỹ năng sáng tạo nội dung bằng AI có thể áp dụng vào truyền thông rủi ro môi trường, nâng cao nhận thức cộng đồng và thúc đẩy hành vi bền vững."
    }
  },
  {
    number: "06",
    title: "AI có trách nhiệm",
    pdf: "files/tuan6.pdf",
    highlight: true,
    riskTag: "Đạo đức AI",
    tags: ["Đạo đức AI", "Kiểm chứng", "Minh bạch"],
    summary: "Nhấn mạnh ranh giới giữa sử dụng AI hỗ trợ học tập và gian lận học thuật, đồng thời kiểm soát rủi ro thông tin sai lệch.",
    details: {
      "Mục tiêu": "Hiểu và thực hành nguyên tắc sử dụng AI có trách nhiệm trong học tập và nghiên cứu, bao gồm minh bạch, kiểm chứng, tránh đạo văn, bảo mật thông tin và phát triển năng lực tự học.",
      "Tóm tắt quá trình": "Mình nghiên cứu chính sách về AI trong môi trường học thuật, thực hiện nhiệm vụ viết đề cương bài luận về tác động của biến đổi khí hậu đến nông nghiệp vùng Đồng bằng sông Cửu Long với sự hỗ trợ của AI, ghi lại prompt, đầu ra, quá trình đánh giá, chỉnh sửa và trích dẫn việc sử dụng AI.",
      "Kết quả": "Mình hiểu ranh giới giữa sử dụng AI hợp lý và gian lận học thuật. AI có thể hỗ trợ lập dàn ý, gợi ý ý tưởng và chỉnh sửa ngôn ngữ, nhưng không được dùng để viết hộ toàn bộ bài làm hoặc nộp nguyên văn nội dung do AI tạo ra.",
      "Bài học": "Sử dụng AI có trách nhiệm đòi hỏi người học chịu trách nhiệm cuối cùng với sản phẩm, minh bạch việc sử dụng AI, kiểm chứng thông tin, bảo mật dữ liệu và không để AI thay thế quá trình tư duy.",
      "Ứng dụng thực tế": "Trong bối cảnh an ninh phi truyền thống, AI có thể hỗ trợ phân tích dữ liệu, dự báo xu hướng và xây dựng kịch bản rủi ro. Nếu dùng thiếu kiểm chứng, AI có thể tạo thông tin sai lệch và ảnh hưởng đến quyết định quản trị."
    }
  }
];

const capabilities = [
  {
    title: "Đã học được",
    text: "Qua 6 bài tập, mình học được cách quản lý tài liệu số, tìm kiếm và đánh giá thông tin học thuật, viết prompt hiệu quả, cộng tác trực tuyến, sáng tạo nội dung với AI và sử dụng AI có trách nhiệm."
  },
  {
    title: "Kỹ năng cải thiện",
    text: "Các kỹ năng được cải thiện gồm tổ chức dữ liệu, đánh giá nguồn tin, tư duy phản biện, viết prompt, làm việc nhóm, thiết kế nội dung truyền thông và kiểm soát chất lượng đầu ra của AI."
  },
  {
    title: "Khó khăn",
    text: "Khó khăn chính là chọn lọc nguồn tin đáng tin cậy, viết prompt đủ rõ, xử lý nhiều tài liệu, điều chỉnh nội dung AI tạo ra và đảm bảo sản phẩm phù hợp với yêu cầu học thuật."
  },
  {
    title: "Cách khắc phục",
    text: "Mình khắc phục bằng cách chia nhỏ nhiệm vụ, đối chiếu nhiều nguồn, tự biên tập lại nội dung, lưu lại quá trình sử dụng AI và kiểm tra sản phẩm trước khi hoàn thiện."
  },
  {
    title: "Định hướng tương lai",
    text: "Mình có thể tiếp tục áp dụng các kỹ năng này vào học tập ngành Quản trị An ninh phi truyền thống, phân tích rủi ro, lập báo cáo chiến lược, truyền thông khủng hoảng và nghiên cứu có kiểm soát."
  }
];

function applyTheme(theme) {
  const root = document.documentElement;
  root.style.setProperty("--bg", theme.background);
  root.style.setProperty("--surface", theme.surface);
  root.style.setProperty("--primary", theme.primary);
  root.style.setProperty("--secondary", theme.secondary);
  root.style.setProperty("--accent", theme.accent);
  root.style.setProperty("--risk-red", theme.riskRed);
  root.style.setProperty("--safe-green", theme.safeGreen);
  root.style.setProperty("--info-blue", theme.infoBlue);
  root.style.setProperty("--border", theme.border);
}

function renderIndex() {
  const target = document.getElementById("index-list");
  target.innerHTML = records
    .map((record) => `
      <a class="index-entry ${record.highlight ? "is-highlight" : ""}" href="#record-${record.number}">
        <b>${record.number}</b>
        <span>${record.title}</span>
        <i aria-hidden="true"></i>
      </a>
    `)
    .join("");
}

function renderProfile() {
  document.getElementById("profile-grid").innerHTML = profileItems
    .map((item) => `
      <article class="profile-card">
        <span class="profile-label">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `)
    .join("");

  document.getElementById("badge-row").innerHTML = badges
    .map((badge) => `<span class="badge">${badge}</span>`)
    .join("");
}

function renderRecords() {
  const target = document.getElementById("records-list");
  target.innerHTML = records
    .map((record) => `
      <article class="record-item ${record.highlight ? "is-highlight" : ""}" id="record-${record.number}">
        <div class="record-code">
          <span>Hồ sơ</span>
          <strong>${record.number}</strong>
        </div>
        <div class="record-content">
          <p class="kicker">${record.riskTag}</p>
          <h3>${record.title}</h3>
          <p>${record.summary}</p>
          <div class="tag-row">
            ${record.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}
          </div>
        </div>
        <div class="record-actions">
          <button class="button" type="button" data-record="${record.number}">Chi tiết</button>
          <a class="button button-primary" href="${record.pdf}" target="_blank" rel="noopener">PDF</a>
        </div>
      </article>
    `)
    .join("");

  target.querySelectorAll("[data-record]").forEach((button) => {
    button.addEventListener("click", () => openRecord(button.dataset.record));
  });
}

function renderCapabilities() {
  document.getElementById("capability-grid").innerHTML = capabilities
    .map((item, index) => `
      <article class="capability-card">
        <span class="capability-score">${String(index + 1).padStart(2, "0")}</span>
        <h3>${item.title}</h3>
        <p>${item.text}</p>
      </article>
    `)
    .join("");
}

function openRecord(number) {
  const record = records.find((item) => item.number === number);
  const dialog = document.getElementById("record-dialog");
  if (!record) return;

  document.getElementById("dialog-label").textContent = `Hồ sơ ${record.number}`;
  document.getElementById("dialog-title").textContent = record.title;
  document.getElementById("dialog-pdf").href = record.pdf;
  document.getElementById("dialog-status").innerHTML = `
    <span class="status-pill">${record.riskTag}</span>
    ${record.tags.map((tag) => `<span class="status-pill">${tag}</span>`).join("")}
  `;
  document.getElementById("briefing-notes").innerHTML = Object.entries(record.details)
    .map(([title, text]) => `
      <section class="note">
        <h3>${title}</h3>
        <p>${text}</p>
      </section>
    `)
    .join("");

  if (typeof dialog.showModal === "function") {
    dialog.showModal();
  } else {
    window.open(record.pdf, "_blank", "noopener");
  }
}

function setupDialog() {
  const dialog = document.getElementById("record-dialog");
  const close = dialog.querySelector(".dialog-close");
  close.addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) {
      dialog.close();
    }
  });
}

function setupNavState() {
  const links = Array.from(document.querySelectorAll(".site-nav a"));
  const sections = links
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      links.forEach((link) => {
        link.classList.toggle("is-active", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-45% 0px -45% 0px" });

  sections.forEach((section) => observer.observe(section));
}

applyTheme(themeConfig);
renderIndex();
renderProfile();
renderRecords();
renderCapabilities();
setupDialog();
setupNavState();
